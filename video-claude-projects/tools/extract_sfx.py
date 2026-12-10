"""Ambil SFX dari video referensi (audio campuran: musik + SFX) → sfx/*.wav

    python3 tools/extract_sfx.py <video-referensi.mp4>

Audio referensi berisi musik latar sepanjang video, jadi tiap SFX dibersihkan:
  1. potong kejadian + konteks (sebelum & sesudah),
  2. spectral subtraction: profil musik = persentil magnitudo di konteks, dikurangkan dari kejadian,
  3. high-pass (musik paling keras di bass), gerbang envelope untuk sisa ekor,
  4. fade, normalisasi puncak -1 dBFS, simpan 48 kHz stereo 16-bit.
Waktu kejadian dipilih dari deteksi onset + pencocokan dengan gambar referensi (lihat SFX.md).
Hentakan judul di 1,25 dtk sengaja tidak diambil: jatuh tepat di ketukan pertama musik, bass-nya tak bisa dipisah.
Butuh: numpy, scipy, soundfile, ffmpeg.
"""
import json, os, subprocess, sys, tempfile
import numpy as np
import soundfile as sf
from scipy.ndimage import median_filter
from scipy.signal import butter, istft, sosfiltfilt, stft

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'sfx')

# nama, mulai, selesai (dtk di referensi), high-pass Hz, alpha (kekuatan pengurangan), catatan
PLAN = [
    ('blip',        0.000, 0.300, 150, 1.6, 'bunyi "mata" muncul di detik awal (musik belum masuk)'),
    ('tap1',        4.099, 4.170, 1200, 2.0, 'ketukan keyboard, mengetik "Labs Studio"'),
    ('tap2',        4.192, 4.262, 1200, 2.0, 'ketukan keyboard'),
    ('tap3',        4.275, 4.345, 1200, 2.0, 'ketukan keyboard'),
    ('tap4',        4.589, 4.659, 1200, 2.0, 'ketukan keyboard'),
    ('tap5',        4.773, 4.843, 1200, 2.0, 'ketukan keyboard'),
    ('click1',     18.465, 18.570, 800, 2.0, 'klik mouse di menu ekspor'),
    ('click2',     12.835, 12.940, 800, 2.0, 'klik mouse pada pil "Konten Kreator"'),
    ('click3',     12.065, 12.170, 800, 2.0, 'klik mouse pada pil "Motion Designer"'),
    ('pop_bubble', 25.350, 25.640, 250, 1.8, 'balon chat "Yuk, bikin video bareng!" muncul'),
    ('pop_plus',   21.985, 22.260, 250, 1.8, 'angka "+40" muncul'),
    ('chime_chip',  6.160, 6.950, 700, 1.8, 'chip Motion/Audio/3D/Ekspor muncul + denting'),
    ('ding_ok',    21.100, 21.950, 600, 1.8, 'centang hijau "Berhasil"'),
    ('sparkle',    26.820, 27.600, 1500, 1.8, 'logo muncul berkilau'),
    ('whoosh_a',    2.450, 3.050, 300, 1.7, 'transisi kilat putih'),
    ('whoosh_b',    5.200, 5.750, 300, 1.7, 'zoom menembus search bar'),
    ('whoosh_c',   10.000, 10.650, 300, 1.7, 'sapuan pita ungu'),
    ('whoosh_d',   22.600, 23.250, 300, 1.7, 'awan menyapu "+40"'),
    ('whoosh_e',   15.100, 15.900, 300, 1.7, 'terowongan kotak berputar'),
    ('impact_a',   17.820, 18.300, 120, 1.7, 'judul "Ekspor" menghantam'),
]

def load(video):
    tmp = tempfile.mktemp(suffix='.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-vn', '-ac', '2', '-ar', str(SR), tmp], check=True)
    x, sr = sf.read(tmp); os.remove(tmp)
    return x

def refine_onset(x, t0):
    """Geser awal ke puncak flux frekuensi tinggi terdekat (±40 ms) supaya transien tidak terpotong."""
    a = max(0, int((t0 - 0.04) * SR)); b = int((t0 + 0.04) * SR)
    m = x[a:b].mean(1)
    f, t, Z = stft(m, SR, nperseg=256, noverlap=192)
    S = np.log1p(np.abs(Z[f > 2000]) * 80)
    d = np.diff(S, axis=1); d[d < 0] = 0
    fl = d.sum(0)
    return a / SR + t[1 + int(np.argmax(fl))] - 0.006

def clean(x, t0, t1, hp, alpha, ctx=0.5):
    a = max(0, int((t0 - ctx) * SR)); b = min(len(x), int((t1 + ctx) * SR))
    seg = x[a:b].T                                     # (2, N)
    e0, e1 = t0 - a / SR, t1 - a / SR                  # posisi kejadian di dalam potongan
    f, t, Z = stft(seg, SR, nperseg=1024, noverlap=768)
    mag = np.abs(Z) + 1e-12
    ev = (t >= e0 - 0.03) & (t <= e1 + 0.03)
    ctxf = ~ev
    if ctxf.sum() < 8: ctxf = np.ones_like(ev)
    noise = np.percentile(mag[:, :, ctxf], 60, axis=2)[:, :, None]
    G = np.clip(1 - alpha * noise / mag, 0.03, 1.0)
    G = median_filter(G, size=(1, 3, 3))
    _, y = istft(Z * G, SR, nperseg=1024, noverlap=768)
    y = y[:, :seg.shape[1]]
    y = sosfiltfilt(butter(4, hp, 'high', fs=SR, output='sos'), y, axis=1)
    i0 = int((e0 - 0.004) * SR); i1 = int(e1 * SR)
    y = y[:, max(0, i0):i1]
    # gerbang envelope: sisa musik di ekor ditekan
    env = np.sqrt(median_filter((y ** 2).mean(0), size=int(0.006 * SR)) + 1e-12)
    env_db = 20 * np.log10(env / env.max())
    g = np.clip((env_db + 42) / 12, 0, 1)              # < -42 dB → 0, > -30 dB → 1
    k = int(0.012 * SR); g = np.convolve(g, np.ones(k) / k, mode='same')
    y = y * g
    n = y.shape[1]
    fi = int(0.002 * SR); y[:, :fi] *= np.linspace(0, 1, fi)
    fo = int(n * 0.25); y[:, n - fo:] *= np.cos(np.linspace(0, np.pi / 2, fo)) ** 2
    pk = np.abs(y).max()
    return (y / pk * 10 ** (-1 / 20)).T, 20 * np.log10(pk + 1e-12)

def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    x = load(sys.argv[1])
    os.makedirs(OUT, exist_ok=True)
    meta = []
    for name, t0, t1, hp, alpha, note in PLAN:
        if name.startswith(('tap', 'click')):
            d = t1 - t0; t0 = refine_onset(x, t0); t1 = t0 + d
        y, pk = clean(x, t0, t1, hp, alpha)
        sf.write(os.path.join(OUT, name + '.wav'), y, SR, subtype='PCM_16')
        meta.append({'name': name, 'src_start': round(t0, 3), 'src_end': round(t1, 3), 'dur': round(len(y) / SR, 3),
                     'peak_before_norm_db': round(pk, 1), 'note': note})
        print(f'{name:11s} {t0:7.3f}–{t1:7.3f}  {len(y) / SR:5.3f}s  puncak asli {pk:6.1f} dB  {note}')
    with open(os.path.join(OUT, 'sources.json'), 'w') as fh:
        json.dump(meta, fh, indent=1, ensure_ascii=False)

if __name__ == '__main__':
    main()
