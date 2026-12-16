# PROGRESS

- Status: SELESAI (versi 2, VO pengguna). out_vo.mp4 = hasil akhir (video + VO + SFX, −14 LUFS). out.mp4 = tanpa suara (H.264, yuv420p, 1080×1920, 60 fps, 1758 frame, 29,3 dtk). Stem: voice.wav, sfx.wav, mix.wav. Ke pengguna hanya dikirim out_vo.mp4.
- Brief: BRIEF.md (hari 6 dari rencana konten 7 hari). Naskah + suara: NASKAH.md. SFX + mix: SFX.md.
- Edit sumber di `src/index.src.html`, lalu `node build.mjs`. Jangan edit index.html langsung.
- Render penuh: `node build.mjs && node render.mjs --workers 4 && node sfx.mjs && node mix.mjs` (±3 menit). Durasi dibaca dari `window.__dur`.
- Cek: `node check.mjs [t...]` → audit safe-zone di 17 titik, semua lolos. check/sheet.png = 12 frame dari out_vo.mp4.
- VO: file dari pengguna (`vo/sumber.m4a`), suara tidak diubah. `tools/vo_pakai.py` potong sunyi akhir + jeda +0,5 dtk sesudah "angka besar," dan +0,45 dtk sesudah "home screen." → vo/vo.wav. Whisper medium + `tools/snap_words.py` → vo/words.json → array WD. Semua caption dan aksi dihitung dari ws(i) (pita sapu TA = we(11) − 0,05, whip-pan sesudah "sama.").
- VO lama (Qwen3-TTS Indonesia) disimpan di `vo/qwen/`.
- Adegan: A hook gelap, HP 3D + widget, "Nggak ada di Play Store" (0–4,9) · B aplikasi Claude, ketik prompt, Allow → ukuran → Add (4,4–17,1) · D home screen, widget meluncur + menempel, kamera dorong, ganti hijau (16,6–20,9) · E Beta + paket Pro + panduan + Link di bio (20,5–29,3).
- Keputusan: lapisan kamera A/B/D memudar di y 1092–1138 supaya HP tidak pernah di belakang caption. Bilah atas aplikasi tanpa teks saat kamera dorong.
- Keputusan: 60 fps (PDF menyebut 30) agar sama dengan seri. Tidak menjanjikan alarm/notifikasi. "Android 12+" tidak ditampilkan.
- Diterima: ±0,3 dtk saat obrolan menggulir (13,5–13,8) gelembung pesan melewati area atas layar.
- Masalah terbuka: SFX dari video kreator lain. Isi PDF panduan placeholder.
