// Membuat bimo.js dari bimo/svg/*.svg (window.BIMO = { nama: '<svg…>' }) supaya index.html bisa memuatnya lewat <script> (jalan juga dari file://).
import fs from 'fs';
const dir = new URL('./bimo/svg/', import.meta.url);
const out = {};
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.svg')).sort()) {
  out[f.replace(/^bimo-|\.svg$/g, '')] = fs.readFileSync(new URL(f, dir), 'utf8').replace(/<title>[\s\S]*?<\/title>|<desc>[\s\S]*?<\/desc>/g, '').trim();
}
fs.writeFileSync(new URL('./bimo.js', import.meta.url), `// dibuat oleh build-bimo.mjs dari bimo/svg — jangan edit manual\nwindow.BIMO=${JSON.stringify(out)};\n`);
console.log(Object.keys(out).join(' '), (fs.statSync(new URL('./bimo.js', import.meta.url)).size / 1024).toFixed(0) + ' KB');
