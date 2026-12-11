# Tugas: video TikTok 9:16 "Kalkulator jualan dalam 1 menit" (Artifacts, trik 5 dari 7)

Permintaan (verbatim):

> Hook: "Aku bikin aplikasi kalkulator jualan dalam 1 menit. Tanpa coding."
>
> • [Layar: ketik prompt] "Caranya, minta ini ke Claude:" "Buatkan aplikasi kalkulator harga jual. Input: modal, ongkos kemas, potongan marketplace, target untung. Output: harga jual yang disarankan."
> • [Layar: aplikasinya muncul, isi angka, hasil keluar] "Jadi. Langsung bisa dipakai, bukan cuma teks."
> • "Ini namanya Artifacts. Bisa juga buat pencatat tabungan, kuis hafalan, apa aja."
>
> Ajakan: "Ini trik nomor 5 dari 7. Enam lainnya ada di PDF gratis. Link di bio 🎁"
>
> Sekarang versi yang ini, masih dengan referensi yang di atas.

## Yang dibawa dari video pertama (`../video-claude-projects/`)
- Aturan kerja, output, gaya, safe-zone: sama dengan `../video-claude-projects/BRIEF.md`. Ringkasnya: 30 dtk, 1080×1920, `index.html` mandiri, semua gerak dari `window.render(t)`, `render.mjs` → `out.mp4` (H.264, yuv420p, 60 fps), cek di t = 2, 6, 10, 16, 22, 26, 29.
- Referensi gaya: `../video-claude-projects/REFERENSI.md` (font membulat + pil, adegan terang/gelap bergantian, kursor "Kamu", zoom-through, iris, pita sapu, whip-pan).
- Seperti tahap 2 video pertama: SFX dari video referensi (`sfx/`, `sfx.mjs`) dan naskah VO siap salin (`NASKAH.md`).
- Memori antar-sesi: baca `PROGRESS.md` dulu; perbarui (maks 15 baris) dan commit & push tiap tahap.
