# Voice over offline: Qwen3-TTS 0.6B fine-tune Indonesia (alkhrzmy/qwen3-tts-0.6b-indonesian, Apache-2.0), per frasa.
#   python tools/vo_qwen.py [vo/qwen/script.json] [vo/qwen]   (VO versi lama; video sekarang memakai VO pengguna, lihat tools/vo_pakai.py)
# Perlu: pip install qwen-tts faster-whisper (torch/torchaudio CPU), ffmpeg dengan filter rubberband.
# Hasil: vo/qwen/raw.wav (24 kHz mentah), vo/qwen/vo.wav (48 kHz stereo, tempo + EQ), vo/qwen/words.json (waktu tiap kata di layar, sudah ikut tempo).
import json, os, subprocess, sys
import numpy as np, soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
from faster_whisper import WhisperModel

SCRIPT = sys.argv[1] if len(sys.argv) > 1 else 'vo/qwen/script.json'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'vo/qwen'
cfg = json.load(open(SCRIPT))
ONLY = set(int(x) for x in os.environ.get('ONLY', '').split(',') if x)   # render ulang frasa tertentu saja
model = Qwen3TTSModel.from_pretrained(os.environ.get('QWEN_DIR', 'alkhrzmy/qwen3-tts-0.6b-indonesian'), device_map='cpu', dtype=torch.float32)
asr = WhisperModel('small', device='cpu', compute_type='int8', download_root=os.environ.get('WHISPER_DIR'))
TEMPO = cfg.get('tempo', 1.0)          # < 1 = lebih lambat (rubberband, nada tetap)
os.makedirs(f'{OUT}/frasa', exist_ok=True)

def trim(y, sr, thr=0.01, pad=0.04):
    env = np.convolve(np.abs(y), np.ones(240) / 240, 'same')
    idx = np.where(env > thr)[0]
    if not len(idx): return y
    return y[max(0, idx[0] - int(pad * sr)): min(len(y), idx[-1] + int(pad * sr))]

import difflib, re
# ejaan yang boleh dianggap benar saat menilai hasil Whisper
VAR = {'klaud': ['claude', 'cloud', 'klot', 'clod', 'klod', 'klaut', 'klode'], 'wijet': ['widget', 'wijit', 'wijed'], 'hape-ku': ['hapeku', 'hpku', 'hp-ku', 'hp ku'],
       'nggak': ['ngak', 'gak', 'enggak', 'nggak'], 'dua puluh lima': ['25'], 'allow': ['alau', 'alow'], 'chat': ['cet', 'chet'], 'pakai': ['pake']}
def norm(s): return re.sub(r'[^a-z0-9 ]', ' ', s.lower().replace('-', '')).split()
def canon(s):
    h = ' '.join(norm(s))
    for k, vs in VAR.items():
        for v in vs: h = re.sub(rf'\b{re.escape(v.replace("-", ""))}\b', k.replace('-', ''), h)
    return h
def score(heard, say):   # 1 = sama persis (ejaan pengganti di VAR dianggap sama)
    return difflib.SequenceMatcher(None, canon(heard), canon(say)).ratio()
def hear(y, sr):
    segs, _ = asr.transcribe(np.interp(np.arange(0, len(y), sr / 16000), np.arange(len(y)), y).astype(np.float32),
                             language='id', word_timestamps=True, beam_size=5, condition_on_previous_text=False)
    return [x for s in segs for x in s.words]

TAKES = int(os.environ.get('TAKES', cfg.get('takes', 4)))
parts, words, t, SR = [], [], 0.0, None
for pi, ph in enumerate(cfg['phrases']):
    say = ph.get('say') or ' '.join(s for _, s in ph['w'])
    fn = f'{OUT}/frasa/{pi:02d}.wav'
    if ONLY and pi not in ONLY and os.path.exists(fn):
        y, SR = sf.read(fn, dtype='float32')
    else:
        best = None
        for k in range(TAKES):   # beberapa take, ambil yang paling cocok dengan teks
            sd = ph.get('seed', 7) + 100 * pi + 1000 * k
            torch.manual_seed(sd)
            w, SR = model.generate_custom_voice(text=say, language='auto', speaker='indonesian_speaker')
            yk = trim(np.asarray(w[0], np.float32), SR)
            sc = score(' '.join(x.word for x in hear(yk, SR)), say)
            print(f'    take {k} seed {sd}: {sc:.3f}', flush=True)
            if not best or sc > best[0]: best = (sc, yk, sd)
        y = best[1]
        sf.write(fn, y, SR)
        json.dump({'say': say, 'seed': best[2], 'score': round(best[0], 3)}, open(fn[:-4] + '.json', 'w'), ensure_ascii=False)
    hw = hear(y, SR)
    n = len(ph['w'])
    grp = [len(s.split()) for _, s in ph['w']]          # kata diucapkan per kata di layar ("25" = "dua puluh lima")
    if len(hw) == n:
        spans = [(x.start, x.end) for x in hw]; how = 'whisper'
    elif len(hw) == sum(grp):
        ix = np.concatenate([[0], np.cumsum(grp)]).astype(int)
        spans = [(hw[ix[i]].start, hw[ix[i + 1] - 1].end) for i in range(n)]; how = 'whisper (dikelompokkan)'
    else:
        a, b = (hw[0].start, hw[-1].end) if hw else (0, len(y) / SR)
        L = np.array([len(s.replace(' ', '')) + 1.5 for _, s in ph['w']], float)
        c = np.concatenate([[0], np.cumsum(L)]) / L.sum()
        spans = [(a + (b - a) * c[i], a + (b - a) * c[i + 1] - 0.02) for i in range(n)]; how = f'bagi rata (whisper {len(hw)})'
    print(f'{pi:2d} {t:6.2f}s {len(y)/SR:5.2f}s  "{say}"  →  "{" ".join(x.word.strip() for x in hw)}"  [{how}]', flush=True)
    for (disp, _), (s0, s1) in zip(ph['w'], spans):
        words.append([disp, round((t + max(0, s0)) / TEMPO, 3), round((t + min(len(y) / SR, s1)) / TEMPO, 3), pi])
    parts.append(y); t += len(y) / SR
    gap = ph.get('pause', 0.3) * TEMPO      # jeda ditulis dalam detik akhir (sesudah tempo)
    parts.append(np.zeros(int(gap * SR), np.float32)); t += gap

raw = np.concatenate(parts); raw = raw / max(1e-6, np.abs(raw).max()) * 0.9
sf.write(f'{OUT}/raw.wav', raw, SR)
k = 2 ** (cfg.get('semitones', 0) / 12)
af = (f'aresample=48000,rubberband=tempo={TEMPO:.4f}:pitch={k:.5f}:formant=preserved:pitchq=quality,highpass=f=70,'
      'equalizer=f=160:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=1.5,deesser=i=0.3,'
      'acompressor=threshold=0.12:ratio=2.5:attack=5:release=150:makeup=1.4,alimiter=limit=0.89,pan=stereo|c0=c0|c1=c0')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{OUT}/raw.wav', '-af', af, '-c:a', 'pcm_s16le', f'{OUT}/vo.wav'], check=True)
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{OUT}/vo.wav'], capture_output=True, text=True).stdout)
json.dump({'voice': 'Qwen3-TTS 0.6B Indonesia (alkhrzmy/qwen3-tts-0.6b-indonesian), speaker indonesian_speaker',
           'tempo': TEMPO, 'duration': round(dur, 3), 'words': words}, open(f'{OUT}/words.json', 'w'), ensure_ascii=False, indent=0)
print(f'→ {OUT}/vo.wav  {dur:.2f} dtk, {len(words)} kata')
