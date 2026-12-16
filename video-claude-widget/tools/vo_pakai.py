# VO dari pengguna: ambil audionya, potong sunyi di akhir, sisipkan jeda di batas kalimat, lalu cari waktu tiap kata.
#   python tools/vo_pakai.py vo/sumber.m4a [--akhir 26.9] [--jeda 12.66:0.5,16.06:0.45]
# --jeda  detik_di_file_sumber:tambahan_detik, dipotong di tengah jeda yang sudah sunyi (nilai nol) sehingga tidak terdengar.
# Hasil: vo/vo.wav (48 kHz stereo, suara tidak diubah), vo/words.json (kata di layar dari vo/naskah.txt + waktu Whisper medium).
# Sesudahnya: python tools/snap_words.py, lalu salin waktu ke array WD di src/index.src.html.
import argparse, json, os, re, subprocess
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('--akhir', type=float, default=None)
ap.add_argument('--jeda', default=''); ap.add_argument('--out', default='vo')
a = ap.parse_args()
SR = 48000
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.src, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
x = np.frombuffer(pcm, np.float32).copy()
if a.akhir: x = x[:int(a.akhir * SR)]
cuts = sorted((float(p.split(':')[0]), float(p.split(':')[1])) for p in a.jeda.split(',') if p)
parts, prev, shift = [], 0, []
for at, add in cuts:
    i = int(at * SR)
    parts += [x[prev:i], np.zeros(int(add * SR), np.float32)]; prev = i; shift.append((at, add))
parts.append(x[prev:])
y = np.concatenate(parts)
fade = int(0.01 * SR); y[-fade:] *= np.linspace(1, 0, fade)
sf.write(f'{a.out}/vo.wav', np.stack([y, y], 1), SR, subtype='PCM_16')
dur = len(y) / SR

# kata di layar, per frasa (satu baris = satu frasa)
disp = [(w, pi) for pi, line in enumerate(open(f'{a.out}/naskah.txt', encoding='utf-8').read().strip().split('\n')) for w in line.split()]
asr = WhisperModel('medium', device='cpu', compute_type='int8', download_root=os.environ.get('WHISPER_DIR'))
y16 = np.interp(np.arange(0, len(y), SR / 16000), np.arange(len(y)), y).astype(np.float32)
segs, _ = asr.transcribe(y16, language='id', word_timestamps=True, beam_size=5, condition_on_previous_text=False, vad_filter=False)
hw = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words if s.start < dur - 0.2]
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
# cocokkan: "HP-ku" bisa jadi 2 token, "home screen" bisa jadi 1 token "homescreen"
words, j, k = [], 0, 0
while k < len(disp):
    d, pi = disp[k]
    t, s0, s1 = hw[j]
    nd = norm(d)
    if nd == 'home' and k + 1 < len(disp) and norm(disp[k + 1][0]) == 'screen' and norm(t) == 'homescreen':
        m = s0 + (s1 - s0) * 4 / 10
        words += [[d, s0, m, pi], [disp[k + 1][0], m, s1, disp[k + 1][1]]]; k += 2; j += 1; continue
    if nd == 'hpku' and norm(t) in ('hp', 'hape') and j + 1 < len(hw) and norm(hw[j + 1][0]) == 'ku':
        words.append([d, s0, hw[j + 1][2], pi]); k += 1; j += 2; continue
    words.append([d, s0, s1, pi]); k += 1; j += 1
assert j == len(hw), f'sisa token Whisper: {hw[j:]}'
for w, h in zip(words, [x for x in hw]):
    pass
print(' '.join(f'{w[0]}@{w[1]:.2f}' for w in words))
json.dump({'voice': f'VO pengguna ({os.path.basename(a.src)}), jeda disisipkan: ' + ', '.join(f'+{d}s di {t}s' for t, d in shift),
           'tempo': 1, 'duration': round(dur, 3), 'words': [[w[0], round(w[1], 3), round(w[2], 3), w[3]] for w in words]},
          open(f'{a.out}/words.json', 'w'), ensure_ascii=False, indent=0)
print(f'→ {a.out}/vo.wav {dur:.2f} dtk, {len(words)} kata (Whisper {len(hw)} token)')
