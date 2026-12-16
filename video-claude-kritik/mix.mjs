// Mix akhir: voice over + SFX → mix.wav, lalu gabungkan ke video → out_vo.mp4.
// Jalankan setelah sfx.mjs (butuh sfx.wav). VO dan offset-nya dibaca dari halaman (window.__vo).
//
//   node mix.mjs                       # voice.wav + mix.wav + out_vo.mp4
//   node mix.mjs --sfx-db -6           # level SFX terhadap VO sebelum ducking (default -6 dB)
//   node mix.mjs --lufs -14            # loudness akhir (default -14 LUFS, true peak -1,5 dBTP)
import { createRequire } from 'node:module';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const D = path.dirname(fileURLToPath(import.meta.url));
const arg = (name, def) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : def; };
const sfxDb = parseFloat(arg('sfx-db', '-6'));
const lufs = parseFloat(arg('lufs', '-14'));
const f = n => path.join(D, n);

const html = f('index.html');
if (!fs.existsSync(html)) throw new Error('index.html belum ada: jalankan "node build.mjs" dulu');
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(html).href + '?render=1');
await page.evaluate(() => window.__ready);
const { DUR, vo } = await page.evaluate(() => ({ DUR: window.__dur, vo: window.__vo }));
await browser.close();
for (const n of [vo.file, 'sfx.wav', 'out.mp4']) if (!fs.existsSync(f(n))) throw new Error(n + ' belum ada');

const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: ['ignore', 'pipe', 'pipe'] }).toString();
const ms = Math.round(vo.at * 1000);

// 1) stem VO sepanjang video (mulai di detik vo.at)
ff('-i', f(vo.file), '-af', `aresample=48000,adelay=${ms}|${ms},apad`, '-t', String(DUR), '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', f('voice.wav'));

// 2) VO + SFX: SFX diturunkan, lalu di-duck (sidechain) saat VO bicara
const graph = `[0:a]asplit=2[v1][v2];[1:a]volume=${sfxDb}dB[s];[s][v1]sidechaincompress=threshold=0.05:ratio=4:attack=10:release=350[sd];` +
  `[v2][sd]amix=inputs=2:normalize=0:duration=first[m]`;
// loudnorm dua tahap: ukur dulu, lalu terapkan secara linear (tanpa "memompa")
const meas = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f('voice.wav'), '-i', f('sfx.wav'), '-filter_complex',
  graph + `;[m]loudnorm=I=${lufs}:TP=-1.5:LRA=11:print_format=json[o]`, '-map', '[o]', '-f', 'null', '-'], { encoding: 'utf8' });
const m = meas.stderr.match(/\{[^{}]*"input_i"[^{}]*\}/);
if (!m) throw new Error('loudnorm tidak terbaca:\n' + meas.stderr.slice(-800));
const js = JSON.parse(m[0]);
ff('-i', f('voice.wav'), '-i', f('sfx.wav'), '-filter_complex',
  graph + `;[m]loudnorm=I=${lufs}:TP=-1.5:LRA=11:measured_I=${js.input_i}:measured_TP=${js.input_tp}:measured_LRA=${js.input_lra}:measured_thresh=${js.input_thresh}:offset=${js.target_offset}:linear=true,aresample=48000[o]`,
  '-map', '[o]', '-t', String(DUR), '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', f('mix.wav'));

// 3) gabung ke video
ff('-i', f('out.mp4'), '-i', f('mix.wav'), '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
  '-shortest', '-movflags', '+faststart', f('out_vo.mp4'));
console.log(`VO ${vo.file} @${vo.at}s + SFX (${sfxDb} dB, di-duck) → voice.wav, mix.wav (${lufs} LUFS) → out_vo.mp4`);
