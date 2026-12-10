# PROGRESS

- Status: SELESAI (tahap 2: SFX + naskah). out.mp4 = video tanpa suara (H.264 High, yuv420p, 1080×1920, 60 fps, 1800 frame, 30,0 dtk). out_sfx.mp4 = video sama + SFX (AAC 48 kHz, sinkron, lag 0). sfx.wav = stem SFX. check.mjs lolos semua.
- Edit sumber di `src/index.src.html`, lalu `node build.mjs` (index.html mandiri, font base64). Jangan edit index.html langsung.
- Render: `node build.mjs && node render.mjs` (±2 menit), lalu `node sfx.mjs` (mix cue → sfx.wav + out_sfx.mp4, ±3 dtk). Pratinjau: `node render.mjs --from 8 --to 13 --out cek.mp4`.
- Cek: `node check.mjs` → check/sheet.png + audit safe-zone. `index.html?guides=1`, `?t=12.5`, Spasi = jeda.
- SFX: 20 bunyi diekstrak dari video referensi (`tools/extract_sfx.py`, detail di SFX.md). 148 cue di `window.__cues` dihitung dari konstanta animasi yang sama, jadi tetap sinkron saat timing digeser.
- Naskah VO: NASKAH.md (siap salin + versi berwaktu + catatan rekam). Teks = caption di layar.
- Keputusan: folder di repo lemo-opuscar, branch `ccr-f6ffc745-6zgzav`. Video referensi tidak disimpan (milik kreator lain).
- Keputusan: Inter 700–800 untuk caption & UI; Nunito Black hanya untuk pil "Projects" dan tombol "Follow +". Emoji diganti ikon SVG; adegan 19–24 gelap.
- Keputusan: transisi meniru referensi: zoom-through + kilat (4 & 8), dialog mekar (13), iris (19), pita sapu (24), whip-pan (27). Kursor oranye "Kamu".
- Keputusan: hentakan referensi di 1,25 dtk dibuang (bass musik ikut). out.mp4 tetap bisu sebagai master.
- Masalah terbuka: timing caption masih tebakan sampai VO direkam (ubah array CAPS). SFX berasal dari video kreator lain; ganti file di `sfx/` dengan SFX bebas lisensi bila perlu, lalu `node sfx.mjs`. "Tips Claude · Bagian 1" placeholder.
