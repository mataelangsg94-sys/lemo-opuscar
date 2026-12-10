# PROGRESS

- Status: SELESAI. out.mp4 (H.264 High, yuv420p, 1080×1920, 60 fps, 1800 frame, 30,0 dtk, ±9,7 MB) sudah dirender & dicommit. check.mjs lolos di t=2,6,10,16,22,26,29; frame deterministik (render ulang identik); mode putar otomatis tanpa error.
- Edit sumber di `src/index.src.html`, lalu `node build.mjs` (menulis index.html mandiri, font base64). Jangan edit index.html langsung.
- Render: `node build.mjs && node render.mjs` (4 worker, ±2 menit; PNG dialirkan ke ffmpeg). Pratinjau potongan: `node render.mjs --from 8 --to 13 --out cek.mp4`. Simpan frame: `--frames frames/`.
- Cek: `node check.mjs` → check/*.png (+ _guides), audit teks safe-zone, check/sheet.png. Buka `index.html?guides=1` untuk garis safe-zone, `?t=12.5` untuk satu frame, Spasi = jeda.
- Keputusan: folder di repo lemo-opuscar, branch `ccr-f6ffc745-6zgzav`. Video referensi tidak disimpan (milik kreator lain); ringkasannya di REFERENSI.md.
- Keputusan: Inter 700–800 untuk caption & UI; Nunito Black (bulat, seperti referensi) hanya untuk pil "Projects" dan tombol "Follow +".
- Keputusan: emoji diganti ikon SVG; adegan 19–24 gelap (#141413) agar garis bercahaya terlihat, seperti adegan glow di referensi.
- Keputusan: transisi dari referensi: zoom-through + kilat (4 & 8 dtk), dialog mekar jadi halaman (13), iris gelap (19), pita sapu aksen (24), whip-pan blur (27). Kursor oranye berlabel "Kamu" seperti referensi.
- Tambahan kecil: penghitung "2×…15×" di chip adegan 2 yang berubah jadi centang saat "Pakai Projects"; chat di adegan 5 mengetik prompt contoh. Nama kanal "Tips Claude · Bagian 1" di penutup adalah placeholder.
- Masalah terbuka: timing caption ditebak (belum ada voiceover); geser angka di array CAPS bila VO sudah jadi.
