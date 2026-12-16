// Mix SFX → sfx.wav (stem sepanjang video, 48 kHz stereo) lalu gabungkan ke video → out_sfx.mp4.
// Daftar cue dibaca dari halaman (window.__cues), jadi waktunya sama persis dengan animasi.
//
//   node build.mjs && node sfx.mjs                     # sfx.wav + sfx/cues.json + out_sfx.mp4
//   node sfx.mjs --video out.mp4 --out out_sfx.mp4      # (default)
//   node sfx.mjs --no-mux                               # hanya sfx.wav
//   node sfx.mjs --peak -3                              # puncak stem dalam dBFS (default -3)
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const D = path.dirname(fileURLToPath(import.meta.url));
const arg = (name, def) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : def; };
const SR = 48000;
const video = path.resolve(D, arg('video', 'out.mp4'));
const outMp4 = path.resolve(D, arg('out', 'out_sfx.mp4'));
const outWav = path.resolve(D, arg('wav', 'sfx.wav'));
const peakDb = parseFloat(arg('peak', '-3'));
const mux = !process.argv.includes('--no-mux');

// ---------- cue dari halaman ----------
const html = path.join(D, 'index.html');
if (!fs.existsSync(html)) throw new Error('index.html belum ada: jalankan "node build.mjs" dulu');
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(html).href + '?render=1');
await page.evaluate(() => window.__ready);
const cues = await page.evaluate(() => window.__cues());
const DUR = await page.evaluate(() => window.__dur || 30);
await browser.close();

// ---------- WAV 16-bit ----------
function readWav(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WAVE') throw new Error(file + ': bukan WAV');
  let p = 12, ch = 0, sr = 0, bits = 0, data = null;
  while (p + 8 <= b.length) {
    const id = b.toString('ascii', p, p + 4), n = b.readUInt32LE(p + 4);
    if (id === 'fmt ') { ch = b.readUInt16LE(p + 10); sr = b.readUInt32LE(p + 12); bits = b.readUInt16LE(p + 22); }
    if (id === 'data') data = b.subarray(p + 8, p + 8 + n);
    p += 8 + n + (n & 1);
  }
  if (bits !== 16 || sr !== SR || !data) throw new Error(`${file}: harus PCM 16-bit ${SR} Hz`);
  const frames = data.length / (2 * ch), L = new Float32Array(frames), R = new Float32Array(frames);
  for (let i = 0; i < frames; i++) {
    L[i] = data.readInt16LE(i * ch * 2) / 32768;
    R[i] = ch > 1 ? data.readInt16LE(i * ch * 2 + 2) / 32768 : L[i];
  }
  return { L, R, n: frames };
}
function writeWav(file, L, R) {
  const n = L.length, b = Buffer.alloc(44 + n * 4);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 4, 4); b.write('WAVE', 8);
  b.write('fmt ', 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34);
  b.write('data', 36); b.writeUInt32LE(n * 4, 40);
  const q = v => Math.max(-32768, Math.min(32767, Math.round(v * 32767)));
  for (let i = 0; i < n; i++) { b.writeInt16LE(q(L[i]), 44 + i * 4); b.writeInt16LE(q(R[i]), 46 + i * 4); }
  fs.writeFileSync(file, b);
}
// posisi puncak (envelope 5 ms) — dipakai cue dengan pk: true
function peakAt(s) {
  const w = Math.round(0.005 * SR); let acc = 0, best = 0, at = 0;
  for (let i = 0; i < s.n; i++) {
    acc += s.L[i] * s.L[i] + s.R[i] * s.R[i];
    if (i >= w) acc -= s.L[i - w] * s.L[i - w] + s.R[i - w] * s.R[i - w];
    if (acc > best) { best = acc; at = i - w / 2; }
  }
  return Math.max(0, at);
}

// ---------- mix ----------
const N = Math.round(DUR * SR), ML = new Float32Array(N), MR = new Float32Array(N), bank = {};
for (const c of cues) {
  const s = bank[c.s] ??= (() => { const w = readWav(path.join(D, 'sfx', c.s + '.wav')); w.pk = peakAt(w); return w; })();
  const g = 10 ** (c.g / 20), a = (c.p + 1) * Math.PI / 4, gl = g * Math.cos(a) * Math.SQRT2, gr = g * Math.sin(a) * Math.SQRT2;
  const len = Math.floor((s.n - 1) / c.r), start = Math.round(c.t * SR) - (c.pk ? Math.round(s.pk / c.r) : 0);
  for (let i = 0; i < len; i++) {
    const o = start + i; if (o < 0) continue; if (o >= N) break;
    const x = i * c.r, i0 = Math.floor(x), f = x - i0;          // laju ≠ 1 → interpolasi linear
    ML[o] += gl * (s.L[i0] + (s.L[i0 + 1] - s.L[i0]) * f);
    MR[o] += gr * (s.R[i0] + (s.R[i0 + 1] - s.R[i0]) * f);
  }
}
let pk = 0, ss = 0;
for (let i = 0; i < N; i++) { pk = Math.max(pk, Math.abs(ML[i]), Math.abs(MR[i])); ss += ML[i] ** 2 + MR[i] ** 2; }
const k = 10 ** (peakDb / 20) / pk;
for (let i = 0; i < N; i++) { ML[i] *= k; MR[i] *= k; }
// fade-out 40 ms di ujung supaya tidak ada klik saat video berhenti
const fo = Math.round(0.04 * SR);
for (let i = 0; i < fo; i++) { const v = i / fo; ML[N - 1 - i] *= v; MR[N - 1 - i] *= v; }
writeWav(outWav, ML, MR);
fs.writeFileSync(path.join(D, 'sfx', 'cues.json'), '[\n' + cues.map(c => ' ' + JSON.stringify(c)).join(',\n') + '\n]\n');
const rms = 10 * Math.log10(ss * k * k / (2 * N));
console.log(`${cues.length} cue, ${Object.keys(bank).length} bunyi → ${path.relative(D, outWav)} (puncak ${peakDb} dBFS, rms ${rms.toFixed(1)} dBFS)`);

// ---------- gabung ke video ----------
if (mux) {
  if (!fs.existsSync(video)) throw new Error(path.relative(D, video) + ' belum ada: jalankan "node render.mjs" dulu');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', video, '-i', outWav, '-map', '0:v:0', '-map', '1:a:0',
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', String(SR), '-shortest', '-movflags', '+faststart', outMp4], { stdio: 'inherit' });
  console.log('→ ' + path.relative(D, outMp4));
}
