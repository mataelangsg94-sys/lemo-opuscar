"""audio.py events.json out.wav — synthesises a soft electronic bed + UI sound effects (all original, no samples)."""
import json, sys
import numpy as np
try:
    from scipy.signal import butter, lfilter
except ImportError:  # pragma: no cover
    import subprocess; subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'scipy'], check=True)
    from scipy.signal import butter, lfilter

SR = 44100
cfg = json.load(open(sys.argv[1])); DUR = cfg['dur'] + 0.3
rng = np.random.default_rng(int(cfg.get('seed', 1)))
N = int(DUR * SR); L = np.zeros(N); R = np.zeros(N)
bpm = float(cfg.get('bpm', 100)); beat = 60 / bpm
def f(n): return 440 * 2 ** ((n - 69) / 12)
def filt(x, kind, fc, order=2):
    fc = np.atleast_1d(fc) / (SR / 2); b, a = butter(order, fc if len(fc) > 1 else fc[0], btype=kind); return lfilter(b, a, x)
def add(buf, x, t, g=1.0):
    i = int(t * SR);
    if i >= N: return
    x = x[:N - i]; buf[i:i + len(x)] += x * g
def addst(x, t, g=1.0, pan=0.0):
    add(L, x, t, g * (1 - max(0, pan))); add(R, x, t, g * (1 + min(0, pan)))
def env(n, a, d):
    t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)

# ---- harmony: i - VI - III - VII in a minor key, transposed by cfg.key ----
root = 57 + int(cfg.get('key', 0)) % 12  # A3
prog = [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]]
bar = beat * 4; nbars = int(np.ceil(DUR / bar)) + 1
tt = np.arange(int(bar * SR)) / SR
pad = np.zeros((nbars + 1) * len(tt) + SR); bass = np.zeros_like(pad); arp = np.zeros_like(pad)
for b in range(nbars):
    ch = prog[b % 4]; t0 = b * bar; i0 = int(t0 * SR)
    seg = np.zeros_like(tt)
    for n in ch:
        for det in (-0.08, 0.08):
            fr = f(root + n + 12) * 2 ** (det / 12)
            seg += 2 * ((tt * fr + rng.random()) % 1) - 1
    a = np.minimum(1, tt / 0.6) * np.minimum(1, (bar - tt) / 0.3)
    pad[i0:i0 + len(tt)] += seg * a * 0.05
    # bass: root on 8ths with pluck envelope
    for k in range(8):
        if k in (1, 5): continue
        n8 = int(beat / 2 * SR); x = np.sin(2 * np.pi * f(root + ch[0] - 12) * np.arange(n8) / SR)
        x = np.tanh(2.2 * x) * env(n8, 0.005, 0.16); s = i0 + k * n8; bass[s:s + n8] += x * 0.22
    # arp 16ths
    notes = [ch[0] + 24, ch[1] + 24, ch[2] + 24, ch[1] + 24 + 12 * (b % 2)]
    for k in range(16):
        n16 = int(beat / 4 * SR); fr = f(root + notes[k % 4]); ts = np.arange(n16 * 2) / SR
        x = (np.sin(2 * np.pi * fr * ts) + 0.3 * np.sin(4 * np.pi * fr * ts)) * env(len(ts), 0.002, 0.09)
        s = i0 + k * n16; arp[s:s + len(x)] += x * (0.05 if k % 2 == 0 else 0.035)
pad = filt(pad, 'low', 1800)[:N]; bass = filt(bass, 'low', 600)[:N]; arp = filt(arp, 'high', 300)[:N]

# ---- drums (enter after first bar) ----
drums = np.zeros(N); duck = np.ones(N)
nk = int(0.35 * SR); tk = np.arange(nk) / SR
kick = np.sin(2 * np.pi * np.cumsum(45 + 90 * np.exp(-tk / 0.04)) / SR) * np.exp(-tk / 0.12)
nh = int(0.06 * SR); hat = filt(rng.standard_normal(nh), 'high', 7000) * env(nh, 0.001, 0.015)
nc = int(0.2 * SR); clap = filt(rng.standard_normal(nc), 'band', [900, 3500]) * env(nc, 0.002, 0.05)
start = bar; t = start; i = 0
while t < DUR - 1.0:
    if i % 4 in (0, 2) or (i % 16 == 14):
        add(drums, kick, t, 0.55); s = int(t * SR); d = 1 - 0.55 * np.exp(-np.arange(int(0.25 * SR)) / SR / 0.08)
        duck[s:s + len(d)] = np.minimum(duck[s:s + len(d)], d[:max(0, N - s)])
    if i % 4 in (1, 3): add(drums, clap, t, 0.18)
    add(drums, hat, t + beat / 2, 0.10); add(drums, hat, t, 0.05)
    t += beat; i += 1
music_L = (pad * duck + bass * duck + arp * 0.9) + drums
music_R = (pad * duck + bass * duck + np.roll(arp, int(0.012 * SR))) + drums

# ---- sfx ----
def whoosh(d=0.45, up=True):
    n = int(d * SR); x = rng.standard_normal(n); out = np.zeros(n); k = 8
    for j in range(k):
        a, b = j * n // k, (j + 1) * n // k; fc = (600 + 3500 * (j / k if up else 1 - j / k))
        out[a:b] = filt(x, 'band', [fc * 0.7, fc * 1.3])[a:b]
    ts = np.arange(n) / n; return out * np.sin(np.pi * ts) ** 2 * 0.9
def pop():
    n = int(0.12 * SR); ts = np.arange(n) / SR; fr = 520 + 500 * np.exp(-ts / 0.02)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.001, 0.035)
def click():
    n = int(0.05 * SR); ts = np.arange(n) / SR
    return (np.sin(2 * np.pi * 2200 * ts) * 0.6 + filt(rng.standard_normal(n), 'high', 3000) * 0.5) * env(n, 0.0005, 0.008)
def tick():
    n = int(0.03 * SR); return filt(rng.standard_normal(n), 'band', [2000, 6000]) * env(n, 0.0005, 0.004)
def ding():
    n = int(0.9 * SR); ts = np.arange(n) / SR
    return (np.sin(2 * np.pi * 1318.5 * ts) + 0.6 * np.sin(2 * np.pi * 1975.5 * ts) * (ts > 0.08)) * env(n, 0.002, 0.25)
def buzz():
    n = int(0.28 * SR); ts = np.arange(n) / SR
    return filt(np.sign(np.sin(2 * np.pi * 140 * ts)) + np.sign(np.sin(2 * np.pi * 147 * ts)), 'low', 900) * env(n, 0.005, 0.12) * 0.5
def rise():
    n = int(0.8 * SR); ts = np.arange(n) / n; return whoosh(0.8, True) * ts * 1.2
SFX = {'whoosh': (lambda: whoosh(), 0.20), 'whoosh2': (lambda: whoosh(0.5, False), 0.22), 'pop': (pop, 0.28), 'click': (click, 0.5),
       'tick': (tick, 0.10), 'ding': (ding, 0.20), 'buzz': (buzz, 0.30), 'rise': (rise, 0.25)}
sfxL = np.zeros(N); sfxR = np.zeros(N)
for e in cfg['ev']:
    fn, g = SFX.get(e['type'], (None, 0))
    if not fn: continue
    x = fn(); pan = rng.uniform(-0.25, 0.25); add(sfxL, x, e['t'], g * (1 - max(0, pan))); add(sfxR, x, e['t'], g * (1 + min(0, pan)))

# master: music fades in/out
fade = np.ones(N); fi = int(0.4 * SR); fo = int(1.4 * SR)
fade[:fi] = np.linspace(0, 1, fi); fade[N - fo:] = np.linspace(1, 0, fo)
Lm = music_L * fade * 0.8 + sfxL; Rm = music_R * fade * 0.8 + sfxR
st = np.stack([Lm, Rm], 1); st /= max(1e-9, np.abs(st).max()) / 0.89
import wave
with wave.open(sys.argv[2], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print(f'audio ok {DUR:.1f}s')
