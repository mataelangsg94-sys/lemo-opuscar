// Render index.html → out.mp4 (H.264, yuv420p, 60 fps, 1080×1920).
// Playwright memanggil window.render(i/60) untuk tiap frame, mengambil screenshot,
// lalu ffmpeg menyatukannya. Frame dialirkan langsung ke ffmpeg (tanpa ribuan file di disk).
//
//   node build.mjs && node render.mjs                 # seluruh durasi (window.__dur) → out.mp4
//   node render.mjs --workers 4                        # jumlah browser paralel (default: jumlah CPU, maks 6)
//   node render.mjs --from 8 --to 13 --out cek.mp4     # potongan untuk pratinjau cepat
//   node render.mjs --frames frames/                   # juga simpan PNG tiap frame ke folder
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Playwright dicari dari node_modules lokal atau global (NODE_PATH)
const { chromium } = createRequire(import.meta.url)('playwright');
const D = path.dirname(fileURLToPath(import.meta.url));
const arg = (name, def) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : def; };
const FPS = 60;
const out = path.resolve(D, arg('out', 'out.mp4'));
const crf = arg('crf', '16');
const preset = arg('preset', 'slow');
const framesDir = arg('frames', null);
const workers = Math.max(1, Math.min(parseInt(arg('workers', String(Math.min(os.cpus().length, 6))), 10), 8));

const html = path.join(D, 'index.html');
if (!fs.existsSync(html)) throw new Error('index.html belum ada: jalankan "node build.mjs" dulu');
const url = pathToFileURL(html).href + '?render=1';
if (framesDir) fs.mkdirSync(path.resolve(D, framesDir), { recursive: true });

const browser = await chromium.launch();
// durasi dibaca dari halaman (window.__dur)
const DUR = await (async () => { const p = await browser.newPage(); await p.goto(url); await p.evaluate(() => window.__ready); const d = await p.evaluate(() => window.__dur || 30); await p.close(); return d; })();
const from = parseFloat(arg('from', '0'));
const to = parseFloat(arg('to', String(DUR)));
const F0 = Math.round(from * FPS), F1 = Math.round(to * FPS);   // [F0, F1)
const total = F1 - F0;
if (total <= 0) throw new Error('rentang frame kosong');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'render-'));
let done = 0;
const t0 = Date.now();
const tick = () => {
  done++;
  if (done % 30 === 0 || done === total) {
    const el = (Date.now() - t0) / 1000, eta = el / done * (total - done);
    process.stdout.write(`\r  frame ${done}/${total}  ${(done / el).toFixed(1)} fps  sisa ~${eta.toFixed(0)} dtk   `);
  }
};

async function segment(k, a, b) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => { console.error('\nerror di halaman:', e.message); process.exitCode = 1; });
  await page.goto(url);
  await page.evaluate(() => window.__ready);
  const file = path.join(tmp, `seg${String(k).padStart(2, '0')}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
    '-c:v', 'libx264', '-preset', preset, '-crf', crf, '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level', '4.2',
    '-r', String(FPS), '-an', file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const exit = once(ff, 'exit');
  for (let f = a; f < b; f++) {
    await page.evaluate(t => window.render(t), f / FPS);
    const buf = await page.screenshot({ type: 'png', animations: 'disabled', caret: 'initial' });
    if (framesDir) fs.writeFileSync(path.resolve(D, framesDir, `f${String(f).padStart(4, '0')}.png`), buf);
    if (!ff.stdin.write(buf)) await once(ff.stdin, 'drain');
    tick();
  }
  ff.stdin.end();
  const [code] = await exit;
  if (code !== 0) throw new Error(`ffmpeg segmen ${k} gagal (kode ${code})`);
  await page.close();
  return file;
}

console.log(`Render ${total} frame (${from}–${to} dtk) dengan ${workers} worker → ${path.relative(D, out)}`);
const per = Math.ceil(total / workers);
const jobs = [];
for (let k = 0; k < workers; k++) {
  const a = F0 + k * per, b = Math.min(F1, a + per);
  if (a < b) jobs.push(segment(k, a, b));
}
const segs = await Promise.all(jobs);
await browser.close();

const list = path.join(tmp, 'list.txt');
fs.writeFileSync(list, segs.map(s => `file '${s}'`).join('\n'));
const cat = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', out], { stdio: 'inherit' });
const [code] = await once(cat, 'exit');
fs.rmSync(tmp, { recursive: true, force: true });
if (code !== 0) throw new Error('ffmpeg concat gagal');
console.log(`\nSelesai dalam ${((Date.now() - t0) / 1000).toFixed(0)} dtk: ${out}`);
