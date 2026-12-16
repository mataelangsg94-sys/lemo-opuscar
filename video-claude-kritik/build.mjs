// node build.mjs  →  index.html (mandiri: font woff2 dibenamkan sebagai base64)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const D = path.dirname(fileURLToPath(import.meta.url));
const FONTS = [
  ['Inter', 700, 'Inter-Bold.woff2'],
  ['Inter', 800, 'Inter-ExtraBold.woff2'],
  ['Nunito', 900, 'Nunito-Black.woff2'],
];
const css = FONTS.map(([fam, w, file]) => {
  const b64 = fs.readFileSync(path.join(D, 'fonts', file)).toString('base64');
  return `@font-face{font-family:"${fam}";font-weight:${w};font-style:normal;font-display:block;src:url(data:font/woff2;base64,${b64}) format("woff2")}`;
}).join('\n');

const src = fs.readFileSync(path.join(D, 'src', 'index.src.html'), 'utf8');
if (!src.includes('/*FONTS*/')) throw new Error('penanda /*FONTS*/ tidak ada di src/index.src.html');
if (/https?:\/\/(?!www\.w3\.org)/.test(src.replace(/<!--[\s\S]*?-->/g, ''))) console.warn('peringatan: ada URL eksternal di sumber');
const out = src.replace('/*FONTS*/', css);
fs.writeFileSync(path.join(D, 'index.html'), out);
console.log(`index.html ditulis (${(out.length / 1024).toFixed(0)} KB)`);
