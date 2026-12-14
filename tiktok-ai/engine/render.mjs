// node render.mjs <content.json> <out.mp4> [--fps 30] [--workers 4] [--stills t1,t2,...]
// Renders engine/index.html with the given content into a 1080x1920 video with music + sfx.
import fs from 'fs'; import path from 'path'; import { spawn, execFileSync } from 'child_process';
import { fileURLToPath } from 'url'; import { createRequire } from 'module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = await import('playwright')); }
const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2); const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const [contentPath, outPath] = args; if (!contentPath || !outPath) { console.error('usage: node render.mjs content.json out.mp4'); process.exit(2); }
const FPS = +opt('--fps', 30), WK = +opt('--workers', 4), STILLS = opt('--stills', '');
const content = JSON.parse(fs.readFileSync(contentPath, 'utf8'));
const url = 'file://' + path.join(HERE, 'index.html');
const W = 1080, H = 1920;
async function open(browser) {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  page.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exit(1); });
  await page.addInitScript(c => { window.CONTENT = c; }, content);
  await page.goto(url); await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  return page;
}
const browser = await chromium.launch();
const probe = await open(browser);
const DUR = await probe.evaluate(() => window.DUR), EV = await probe.evaluate(() => window.EV);
const out = path.resolve(outPath), base = out.replace(/\.mp4$/, ''); fs.mkdirSync(path.dirname(out), { recursive: true });
if (STILLS) {
  for (const t of STILLS.split(',').map(Number)) { await probe.evaluate(t => window.render(t), t); await probe.screenshot({ path: `${base}_t${t}.jpg`, type: 'jpeg', quality: 85 }); }
  console.log(`stills done (dur ${DUR.toFixed(2)}s)`); await browser.close(); process.exit(0);
}
await probe.close();
const tmp = fs.mkdtempSync(path.join(path.dirname(out), '.render-'));
const TOTAL = Math.round(DUR * FPS), per = Math.ceil(TOTAL / WK), t0 = Date.now();
await Promise.all([...Array(WK)].map(async (_, w) => {
  const a = w * per, b = Math.min(TOTAL, a + per); if (a >= b) return;
  const page = await open(browser);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', path.join(tmp, `seg_${w}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = a; f < b; f++) {
    await page.evaluate(t => window.render(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await page.close();
}));
await browser.close();
const list = path.join(tmp, 'list.txt');
fs.writeFileSync(list, [...Array(WK)].map((_, w) => `file 'seg_${w}.mp4'`).filter((_, w) => fs.existsSync(path.join(tmp, `seg_${w}.mp4`))).join('\n'));
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', path.join(tmp, 'video.mp4')]);
fs.writeFileSync(path.join(tmp, 'events.json'), JSON.stringify({ dur: DUR, ev: EV, bpm: content.bpm || 100, seed: content.seed || 1, key: content.key || 0 }));
execFileSync('python3', [path.join(HERE, 'audio.py'), path.join(tmp, 'events.json'), path.join(tmp, 'mix.wav')], { stdio: 'inherit' });
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(tmp, 'video.mp4'), '-i', path.join(tmp, 'mix.wav'),
  '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9', '-ar', '44100', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out]);
// cover image at the end of the hook
const first = await (async () => 2.2)();
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(Math.min(first, DUR - .1)), '-i', out, '-frames:v', '1', '-q:v', '3', `${base}_cover.jpg`]);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`done ${out} (${DUR.toFixed(1)}s, ${TOTAL} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s)`);
