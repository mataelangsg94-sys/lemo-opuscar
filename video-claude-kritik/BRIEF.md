# Tugas: video TikTok 9:16 "Claude terlalu baik sama kamu" (minta kritik jujur, trik 2 dari 7)

Permintaan (verbatim):

> Hook: "Claude terlalu baik sama kamu. Dan itu bahaya."
>
> • "AI cenderung setuju sama idemu. Padahal yang kamu butuhin kritik jujur."
> • [Layar: ketik] "Coba ini:" "Ini rencanaku: [ide jualanmu]. Bayangkan 6 bulan lagi rencana ini gagal total. Tulis 5 alasan paling mungkin kenapa gagal, dan cara mencegahnya."
> • [Layar: jawaban muncul] "Sekarang kamu tahu titik lemahnya, sebelum keluar duit."
>
> Ajakan: "Ini trik nomor 2. Masih ada 5 lagi, PDF-nya gratis di bio 🎁"
>
> Gunakan voice over ezan di eleven labs

## Yang dibawa dari video sebelumnya
- Aturan kerja, output, gaya, safe-zone: sama dengan `../video-claude-projects/BRIEF.md` (1080×1920, `index.html` mandiri, semua gerak dari `window.render(t)`, `render.mjs` → `out.mp4` H.264 yuv420p 60 fps).
- Referensi gaya: `../video-claude-projects/REFERENSI.md` (font membulat + pil, adegan terang/gelap bergantian, kursor "Kamu", zoom tembus, iris, pita sapu, whip-pan).
- SFX dari video referensi (`sfx/`, `sfx.mjs`), naskah siap salin (`NASKAH.md`).
- Memori antar-sesi: baca `PROGRESS.md` dulu; perbarui (maks 15 baris) dan commit & push tiap tahap.

## Yang baru di video ini
- Voice over sungguhan: suara ElevenLabs "Ezan - Natural" (`HMNyu7lRACFo8FL3ukjz`, model `eleven_v4`). Durasi video mengikuti VO: 28,5 dtk, bukan 30.
- Caption dan animasi diselaraskan ke waktu tiap kata VO (`vo/words.json`).
- `mix.mjs` mencampur VO + SFX jadi `out_vo.mp4` (hasil akhir bersuara).
