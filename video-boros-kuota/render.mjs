// render.mjs — index.html → out.mp4 (1080×1920, 30 fps, H.264 yuv420p, AAC, −14 LUFS)
//   node render.mjs                 render penuh → out.mp4
//   node render.mjs --stills        satu frame di tengah tiap adegan → stills/
//   node render.mjs --at 1.2,5.5    frame pada detik tertentu → stills/
//   node render.mjs --audio-only    hanya mix audio (mix.wav)
import { createRequire } from 'node:module';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const DIR = path.dirname(fileURLToPath(import.meta.url));
const P = (...a) => path.join(DIR, ...a);
const FPS = 30, SR = 48000;
const args = process.argv.slice(2);
const has = f => args.includes(f);
const argv = f => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : null; };

function run(cmd, a, opts = {}) {
  const r = spawnSync(cmd, a, { maxBuffer: 1 << 30, ...opts });
  if (r.status !== 0) throw new Error(`${cmd} gagal:\n${r.stderr?.toString().slice(-2000)}`);
  return r;
}
const probeDur = f => parseFloat(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).stdout.toString());

// 1 · words.json → words.js (timeline untuk index.html)
const words = JSON.parse(fs.readFileSync(P('words.json'), 'utf8'));
const voDur = probeDur(P('audio/vo.mp3'));
fs.writeFileSync(P('words.js'), `// dibuat oleh render.mjs dari words.json — jangan edit manual\nwindow.VO_DURATION=${voDur.toFixed(3)};\nwindow.WORDS=${JSON.stringify(words)};\n`);

// 2 · browser
async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => { console.error('pageerror:', e.message); process.exitCode = 1; });
  await page.goto(pathToFileURL(P('index.html')).href + '?render=1');
  await page.waitForFunction(() => window.READY === true, null, { timeout: 30000 });
  return page;
}
const shot = async (page, t) => { await page.evaluate(x => window.render(x), t); return page.screenshot({ type: 'jpeg', quality: 94 }); };

async function stills(times, names) {
  const browser = await chromium.launch();
  const page = await openPage(browser);
  fs.mkdirSync(P('stills'), { recursive: true });
  const meta = await page.evaluate(() => ({ mids: window.SCENE_MIDS, dur: window.DURATION }));
  times = times || meta.mids; names = names || times.map((_, i) => `scene${i + 1}.jpg`);
  for (let i = 0; i < times.length; i++) { fs.writeFileSync(P('stills', names[i]), await shot(page, times[i])); console.log(`still ${names[i]} @ ${times[i].toFixed(2)}s`); }
  await browser.close();
  return times;
}

async function renderVideo(dur, file) {
  const N = Math.round(dur * FPS);
  const workers = Math.max(1, Math.min(3, os.cpus().length - 1));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fp-'));
  const browser = await chromium.launch();
  const chunk = Math.ceil(N / workers), t0 = Date.now(); let done = 0;
  const segs = await Promise.all([...Array(workers)].map(async (_, k) => {
    const a = k * chunk, b = Math.min(N, a + chunk), seg = path.join(tmp, `seg${k}.mp4`);
    const page = await openPage(browser);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), seg], { stdio: ['pipe', 'inherit', 'inherit'] });
    const closed = new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg segmen ' + k))));
    for (let i = a; i < b; i++) {
      const buf = await shot(page, i / FPS);
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (++done % 60 === 0) console.log(`frame ${done}/${N} · ${((Date.now() - t0) / 1000).toFixed(0)} dtk`);
    }
    ff.stdin.end(); await closed; await page.close();
    return seg;
  }));
  await browser.close();
  fs.writeFileSync(path.join(tmp, 'list.txt'), segs.map(s => `file '${s}'`).join('\n'));
  run('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'), '-c', 'copy', file]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`video: ${N} frame (${(N / FPS).toFixed(2)} dtk) dalam ${((Date.now() - t0) / 1000).toFixed(0)} dtk`);
}

// 3 · audio
function decode(f) {
  const out = run('ffmpeg', ['-v', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', String(SR), '-']).stdout;
  const b = Buffer.from(out); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
}
function loud(input, pre = []) {
  const r = spawnSync('ffmpeg', ['-hide_banner', ...pre, '-i', input, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], { maxBuffer: 1 << 28 });
  const s = r.stderr.toString(); const j = JSON.parse(s.slice(s.lastIndexOf('{'), s.lastIndexOf('}') + 1));
  return { I: parseFloat(j.input_i), TP: parseFloat(j.input_tp) };
}
const peak = a => { let m = 0; for (let i = 0; i < a.length; i++) { const v = Math.abs(a[i]); if (v > m) m = v; } return m; };
const db = x => 10 ** (x / 20);

function mixAudio(dur, events) {
  const N = Math.round(dur * SR), out = new Float32Array(N * 2);
  const vo = decode(P('audio/vo.mp3')), mus = decode(P('audio/music.mp3'));
  const voL = loud(P('audio/vo.mp3')).I, muL = loud(P('audio/music.mp3')).I;
  const MUSIC_UNDER = 20;                         // musik 20 dB di bawah VO (brief: 18–22 dB)
  const gM = db(voL - MUSIC_UNDER - muL), voPk = peak(vo);
  for (let i = 0; i < Math.min(vo.length, out.length); i++) out[i] += vo[i];
  const fin = .15 * SR, fout = 1.2 * SR;
  for (let f = 0; f < N && f * 2 < mus.length; f++) {
    const g = gM * Math.min(1, f / fin) * Math.min(1, (N - f) / fout);
    out[f * 2] += mus[f * 2] * g; out[f * 2 + 1] += mus[f * 2 + 1] * g;
  }
  const lib = {}; for (const n of [...new Set(events.map(e => e.name))].filter(n => fs.existsSync(P(`audio/${n}.mp3`)))) { const a = decode(P(`audio/${n}.mp3`)); lib[n] = { a, pk: peak(a) || 1 }; }
  const SFX_LEVEL = .42;                           // puncak SFX relatif terhadap puncak VO, dikali gain per-event
  let kbOff = 0;
  for (const e of events) {
    const s = lib[e.name]; if (!s) continue;
    const g = SFX_LEVEL * voPk / s.pk * e.gain, start = Math.round(e.t * SR);
    if (e.name === 'keyboard') {
      const len = Math.round(e.dur * SR), src = s.a.length / 2, fade = .02 * SR;
      for (let f = 0; f < len; f++) { const o = start + f; if (o < 0 || o >= N) continue;
        const sf = (kbOff + f) % src, env = Math.min(1, f / fade, (len - f) / fade);
        out[o * 2] += s.a[sf * 2] * g * env; out[o * 2 + 1] += s.a[sf * 2 + 1] * g * env; }
      kbOff = (kbOff + len + Math.round(.37 * SR)) % (s.a.length / 2);
    } else {
      for (let f = 0; f < s.a.length / 2; f++) { const o = start + f; if (o < 0 || o >= N) continue;
        out[o * 2] += s.a[f * 2] * g; out[o * 2 + 1] += s.a[f * 2 + 1] * g; }
    }
  }
  const raw = P('mix.f32');
  fs.writeFileSync(raw, Buffer.from(out.buffer));
  const RAW = ['-f', 'f32le', '-ar', String(SR), '-ac', '2'];
  // gain → limiter → ukur ulang; dua iterasi supaya integrated tepat −14 LUFS
  let gain = -14 - loud(raw, RAW).I;
  const chain = g => `volume=${g.toFixed(2)}dB,alimiter=limit=0.84:attack=2:release=50:level=false`;
  for (let k = 0; k < 2; k++) {
    run('ffmpeg', ['-v', 'error', '-y', ...RAW, '-i', raw, '-af', chain(gain), '-c:a', 'pcm_s16le', P('mix.wav')]);
    const m = loud(P('mix.wav')); console.log(`mix iterasi ${k + 1}: ${m.I.toFixed(2)} LUFS, TP ${m.TP.toFixed(2)} dBTP`);
    gain += -14 - m.I;
  }
  run('ffmpeg', ['-v', 'error', '-y', ...RAW, '-i', raw, '-af', chain(gain), '-c:a', 'pcm_s16le', P('mix.wav')]);
  fs.rmSync(raw);
  const m = loud(P('mix.wav')); console.log(`mix akhir: ${m.I.toFixed(2)} LUFS, TP ${m.TP.toFixed(2)} dBTP (VO ${voL.toFixed(1)} LUFS, musik −${MUSIC_UNDER} dB di bawah VO)`);
}

// main
(async () => {
  if (has('--stills') || argv('--at')) {
    const at = argv('--at');
    const times = at ? at.split(',').map(Number) : null;
    await stills(times, times ? times.map(t => `t${t.toFixed(2)}.jpg`) : null);
    return;
  }
  const browser = await chromium.launch(); const page = await openPage(browser);
  const meta = await page.evaluate(() => ({ dur: window.DURATION, sfx: window.SFX_EVENTS, mids: window.SCENE_MIDS, bnd: window.SCENE_BOUNDS }));
  await browser.close();
  fs.writeFileSync(P('sfx.json'), JSON.stringify(meta.sfx, null, 1));
  console.log(`durasi ${meta.dur.toFixed(3)} dtk (VO ${voDur.toFixed(3)} + 0,8) · ${meta.sfx.length} SFX · batas adegan ${meta.bnd.map(b => b.toFixed(2)).join(' | ')}`);
  mixAudio(meta.dur, meta.sfx);
  if (has('--audio-only')) return;
  const vid = P('video.mp4');
  await renderVideo(meta.dur, vid);
  run('ffmpeg', ['-v', 'error', '-y', '-i', vid, '-i', P('mix.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', String(SR),
    '-shortest', '-movflags', '+faststart', P('out.mp4')]);
  fs.rmSync(vid);
  console.log(`selesai: out.mp4 (${probeDur(P('out.mp4')).toFixed(2)} dtk)`);
})().catch(e => { console.error(e); process.exit(1); });
