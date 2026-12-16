# PROGRESS

- Status: SELESAI. out_vo.mp4 = hasil akhir (video + VO Ezan + SFX, −14 LUFS). out.mp4 = tanpa suara (H.264 High, yuv420p, 1080×1920, 60 fps, 1710 frame, 28,5 dtk). out_sfx.mp4 = + SFX saja. Stem: voice.wav, sfx.wav, mix.wav.
- Brief: BRIEF.md (aturan dan gaya dibawa dari `../video-claude-projects/`). Naskah + prompt TTS: NASKAH.md. SFX + mix: SFX.md.
- Edit sumber di `src/index.src.html`, lalu `node build.mjs`. Jangan edit index.html langsung.
- Render penuh: `node build.mjs && node render.mjs && node sfx.mjs && node mix.mjs` (±2 menit). Durasi dibaca dari `window.__dur`.
- Cek: `node check.mjs [t...]` → check/sheet.png + audit safe-zone. 7 titik wajib (2, 6, 10, 16, 22, 26, 28) + 19 titik tambahan lolos.
- VO: ElevenLabs "Ezan - Natural" (`HMNyu7lRACFo8FL3ukjz`), eleven_v4, take 2 dari 2 → vo/vo.wav, mulai di 0,10 dtk (VO_AT). Waktu kata: vo/words.json → array WD. Semua caption dan aksi dihitung dari ws(i).
- Adegan: A hook gelap, chat memuji + peringatan (0–4,1) · B meteran setuju → kritik jujur (3,6–9,5) · C ketik prompt (9–19,7) · D jawaban 5 alasan + "Aman" (19,7–22,9) · E trik 2/7 + PDF + Link di bio (22,5–28,5).
- Keputusan: contoh ide "jualan kue kering online, modal Rp 10 juta"; "[ide jualanmu]" jadi chip placeholder bergaris putus; 5 alasan generik + cara cegah.
- Keputusan: transisi pita sapu (3,6), iris (9), zoom tembus + kilat (19,4), whip-pan (22,5). 🎁 digambar sebagai ikon hadiah SVG.
- Diterima: 19,55–19,7 dtk (zoom tembus 5× yang blur, di bawah kilat putih) teks prompt yang membesar keluar safe-zone. Sama dengan transisi video 2.
- Masalah terbuka: SFX dari video kreator lain. "7 Trik Claude" dan isi PDF placeholder.
