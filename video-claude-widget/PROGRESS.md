# PROGRESS

- Status: SELESAI. out_vo.mp4 = hasil akhir (video + VO + SFX, −14 LUFS). out.mp4 = tanpa suara (H.264, yuv420p, 1080×1920, 60 fps, 1992 frame, 33,2 dtk). Stem: voice.wav, sfx.wav, mix.wav. Ke pengguna hanya dikirim out_vo.mp4.
- Brief: BRIEF.md (hari 6 dari rencana konten 7 hari). Naskah + suara: NASKAH.md. SFX + mix: SFX.md.
- Edit sumber di `src/index.src.html`, lalu `node build.mjs`. Jangan edit index.html langsung.
- Render penuh: `node build.mjs && node render.mjs --workers 4 && node sfx.mjs && node mix.mjs` (±3 menit). Durasi dibaca dari `window.__dur`.
- Cek: `node check.mjs [t...]` → audit safe-zone di 15 titik, semua lolos. check/sheet.png = 12 frame dari out_vo.mp4.
- VO: Qwen3-TTS 0.6B Indonesia (offline, Apache-2.0), karena kredit ElevenLabs habis dan edge-tts butuh WebSocket. `tools/vo_qwen.py` + `vo/script.json` → vo/vo.wav, `tools/snap_words.py` → vo/words.json → array WD. Semua caption dan aksi dihitung dari ws(i).
- Adegan: A hook gelap, HP 3D + widget, "Nggak ada di Play Store" (0–5,75) · B aplikasi Claude, ketik prompt, Allow → ukuran → Add (5,25–20,3) · D home screen, widget meluncur + menempel, kamera dorong, ganti hijau (19,8–24,4) · E Beta + paket Pro + panduan + Link di bio (24,0–33,2).
- Keputusan: lapisan kamera A/B/D memudar di y 1092–1138 supaya HP tidak pernah di belakang caption. Bilah atas aplikasi tanpa teks saat kamera dorong.
- Keputusan: 60 fps (PDF menyebut 30) agar sama dengan seri. Tidak menjanjikan alarm/notifikasi. "Android 12+" tidak ditampilkan.
- Masalah terbuka: SFX dari video kreator lain. Isi PDF panduan placeholder.
