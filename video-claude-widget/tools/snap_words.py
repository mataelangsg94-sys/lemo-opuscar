# Rapikan waktu kata dari Whisper: awal/akhir kata yang jatuh di dalam jeda digeser ke tepi suara.
#   python tools/snap_words.py [vo/vo.wav] [vo/words.json]
import json, subprocess, sys
import numpy as np
wav = sys.argv[1] if len(sys.argv) > 1 else 'vo/vo.wav'
js = sys.argv[2] if len(sys.argv) > 2 else 'vo/words.json'
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
x = np.frombuffer(pcm, np.float32); sr = 16000; hop = 160
rms = np.sqrt(np.convolve(x * x, np.ones(400) / 400, 'same'))[::hop]
on = 20 * np.log10(rms + 1e-9) > -38            # bersuara per 10 ms
gaps, i = [], 0                                  # jeda >= 120 ms
while i < len(on):
    if not on[i]:
        j = i
        while j < len(on) and not on[j]: j += 1
        if (j - i) * hop / sr >= 0.12: gaps.append((i * hop / sr, j * hop / sr))
        i = j
    else: i += 1
d = json.load(open(js))
W = d.get('words_whisper') or d['words']
d['words_whisper'] = W
out = []
for w, a, b, p in W:
    for g0, g1 in gaps:
        if g0 <= a < g1: a = g1
        if g0 < b <= g1: b = g0
    out.append([w, round(a, 3), round(max(b, a + 0.05), 3), p])
d['words'] = out; d['gaps'] = [[round(a, 3), round(b, 3)] for a, b in gaps]
first = np.argmax(on) * hop / sr
if out[0][1] > first + 0.05: out[0][1] = round(first, 3)
json.dump(d, open(js, 'w'), ensure_ascii=False, indent=0)
for k, (w, a, b, p) in enumerate(out): print(f'{k}:{w}@{a:.2f}-{b:.2f}', end='  ' if (k + 1) % 6 else '\n')
print(f'\n{len(gaps)} jeda, suara mulai {first:.2f}')
