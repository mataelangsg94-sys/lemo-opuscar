# PROGRESS

- Status: SELESAI (video + SFX + naskah). out.mp4 = video tanpa suara (H.264 High, yuv420p, 1080×1920, 60 fps, 1800 frame, 30,0 dtk). out_sfx.mp4 = video sama + SFX (AAC). sfx.wav = stem SFX. check.mjs lolos semua (7 titik wajib + 15 titik tambahan).
- Brief: BRIEF.md (aturan, gaya, dan cek dibawa dari `../video-claude-projects/`). Referensi gaya sama dengan video pertama.
- Edit sumber di `src/index.src.html`, lalu `node build.mjs` (index.html mandiri, font base64). Jangan edit index.html langsung.
- Render: `node build.mjs && node render.mjs` (±2,5 menit), lalu `node sfx.mjs` (203 cue → sfx.wav + out_sfx.mp4). Pratinjau: `node render.mjs --from 12 --to 18 --out cek.mp4`.
- Cek: `node check.mjs [t...]` → check/sheet.png + audit safe-zone. `index.html?guides=1`, `?t=16`, Spasi = jeda.
- Adegan: A hook gelap (0–4,3) · B ketik prompt (3,8–12,6) · C aplikasi jalan (12,4–19) · D Artifacts gelap (18,5–24) · E trik 5/7 + PDF + Link di bio (23,6–30).
- Keputusan: angka contoh modal 30.000, ongkos 2.000, potongan 10%, untung 13.000 → Rp 50.000; geser untung ke 22.000 → Rp 60.000. Rumus: harga = (modal+ongkos+untung) / (1 − potongan), dibulatkan ke atas per Rp 100.
- Keputusan: transisi: pita sapu (4), zoom tembus + kilat (12), iris (18,5), whip-pan (23,6). Kursor "Kamu" dengan label di kiri/atas agar tak keluar safe-zone.
- Keputusan: 🎁 digambar sebagai ikon hadiah SVG (font subset tak memuat emoji). Naskah VO di NASKAH.md, rincian SFX di SFX.md.
- Masalah terbuka: timing caption masih tebakan sampai VO direkam (ubah array CAPS). SFX berasal dari video kreator lain. "7 Trik Claude" dan isi PDF placeholder.
- Catatan kecil: 12,9–13,4 dtk pil caption "Jadi." sempat menimpa tepi bawah kartu yang masuk (diterima).
