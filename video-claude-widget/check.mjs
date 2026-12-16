// Cek safe-zone: screenshot di t = 1.2, 3.0, 4.2, 6.0, 9.5, 12.5, 14.0, 15.0, 16.1, 18.3, 19.95, 21.8, 23.2, 24.7, 26.5, 28.0, 28.9 (+ versi dengan garis panduan),
// lalu audit semua teks yang tampil: di dalam safe-zone, tidak terpotong, caption ≤ 2 baris & ≥ 64px.
//   node check.mjs                 # waktu bawaan
//   node check.mjs 3.9 12.7        # waktu lain
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Playwright dicari dari node_modules lokal atau global (NODE_PATH)
const { chromium } = createRequire(import.meta.url)('playwright');
const D = path.dirname(fileURLToPath(import.meta.url));
const times = process.argv.slice(2).map(Number).filter(n => !isNaN(n));
const T = times.length ? times : [1.2, 3.0, 4.2, 6.0, 9.5, 12.5, 14.0, 15.0, 16.1, 18.3, 19.95, 21.8, 23.2, 24.7, 26.5, 28.0, 28.9];
const outDir = path.join(D, 'check');
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const mk = async guides => {
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => { console.error('error di halaman:', e.message); process.exitCode = 1; });
  await p.goto(pathToFileURL(path.join(D, 'index.html')).href + '?render=1' + (guides ? '&guides=1' : ''));
  await p.evaluate(() => window.__ready);
  return p;
};
const clean = await mk(false), guide = await mk(true);
let fails = 0;
for (const t of T) {
  const name = `t${String(t).replace('.', '_')}`;
  await clean.evaluate(x => window.render(x), t);
  await clean.screenshot({ path: path.join(outDir, `${name}.png`) });
  const rep = await clean.evaluate(() => window.__audit());
  await guide.evaluate(x => window.render(x), t);
  await guide.screenshot({ path: path.join(outDir, `${name}_guides.png`) });
  const pg = rep.pages.map(p => `${p.lines} baris @${p.fs}px`).join(', ') || '-';
  if (rep.bad.length) {
    fails += rep.bad.length;
    console.log(`✗ t=${t}: ${rep.count} teks, caption ${pg}`);
    rep.bad.forEach(b => console.log(`    "${b.txt}" → ${b.why} ${b.r ? JSON.stringify(b.r) : ''}`));
  } else console.log(`✓ t=${t}: ${rep.count} teks di dalam safe-zone, caption ${pg}`);
}
await browser.close();
// lembar kontak
const ins = T.flatMap(t => ['-i', path.join(outDir, `t${String(t).replace('.', '_')}_guides.png`)]);
const n = T.length;
spawnSync('ffmpeg', ['-y', '-v', 'error', ...ins, '-filter_complex',
  `${T.map((_, i) => `[${i}]scale=360:-1[v${i}]`).join(';')};${T.map((_, i) => `[v${i}]`).join('')}hstack=inputs=${n}`,
  path.join(outDir, 'sheet.png')], { stdio: 'inherit' });
console.log(fails ? `\n${fails} masalah ditemukan` : '\nSemua cek lolos');
process.exitCode = fails ? 1 : process.exitCode;
