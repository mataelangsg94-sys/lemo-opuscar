# PROGRESS

- Status: tahap 2 selesai: 7 adegan jalan di `src/index.src.html`, `check.mjs` lolos di t=2,6,10,16,22,26,29. Berikutnya: render penuh out.mp4 lalu review frame transisi.
- Edit sumber di `src/index.src.html`, lalu `node build.mjs` (menulis index.html mandiri, font base64). Jangan edit index.html langsung.
- Render: `node build.mjs && node render.mjs` (4 worker paralel, PNG dialirkan ke ffmpeg → out.mp4 H.264 yuv420p 60fps). Pratinjau: `node render.mjs --from 8 --to 13 --out cek.mp4`.
- Cek: `node check.mjs` → check/*.png (+ _guides), audit teks safe-zone, check/sheet.png.
- Keputusan: folder di repo lemo-opuscar, branch `ccr-f6ffc745-6zgzav`. Video referensi tidak disimpan (milik kreator lain); ringkasannya di REFERENSI.md.
- Keputusan: Inter 700–800 untuk caption & UI; Nunito Black (bulat, seperti referensi) hanya untuk pil "Projects" dan tombol "Follow +".
- Keputusan: emoji diganti ikon SVG; adegan 19–24 gelap (#141413) agar garis bercahaya terlihat, seperti adegan glow di referensi.
- Keputusan: transisi dari referensi: zoom-through + kilat (4 & 8 dtk), dialog mekar jadi halaman (13), iris gelap (19), pita sapu aksen (24), whip-pan blur (27).
- Masalah terbuka: belum ada.
