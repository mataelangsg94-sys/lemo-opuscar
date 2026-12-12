# Tugas: video TikTok 9:16 "Formula Prompt 4 Bagian" (±35 detik)

## Memori antar-sesi
- Folder kerja: `video-formula-prompt/`. Simpan prompt ini di sana sebagai `BRIEF.md`; salin video referensi terlampir ke `ref.mp4`.
- Di awal sesi: kalau `PROGRESS.md` ada, baca file itu dan `BRIEF.md`, lalu lanjutkan dari status terakhir.
- Setiap tahap selesai: perbarui `PROGRESS.md` (maks 15 baris), lalu commit & push.

## Aturan kerja
- Jangan bertanya balik; yang tidak disebut, isi dengan default yang wajar. Jangan menjelajahi repo lain.
- `ref.mp4` hanya acuan GAYA. Jangan tiru cerita, teks, judul, atau layar UI-nya. Spesifikasi gaya di bawah sudah diambil dari referensi: cukup lihat ≤6 frame untuk cek rasa, jangan analisis ulang.

## Gaya (dari referensi)
- Latar: gradien navy #0C2254 (atas) → #031435 (tengah) → #030B21 (bawah) + vignette. Lapisan samar: awan biru blur yang bergeser pelan, siluet pohon pinus di garis horizon (y≈83%, #445483 transparan), lantai grid perspektif di bawah horizon, garis hujan diagonal tipis, angka outline raksasa samar (01, 02, …) di belakang tiap bagian.
- Kartu UI: kaca navy #152E78 yang menggelap ke bawah, radius 28, border putih 15%, bayangan lembut. Baris di dalam kartu: bulatan nomor, ikon garis, chevron.
- Aksen: oranye #FC670E (baris judul ke-2, nomor, pill, toggle aktif, kata kunci); biru terang #3B6BFF (progress bar, kartu aktif); teks putih.
- Font Poppins (embed lokal). Judul: Black/ExtraBold, KAPITAL, 2 baris (baris 1 putih, baris 2 oranye), stroke gelap tipis + bayangan. Di atas judul ada pill outline oranye dengan huruf renggang (mis. "BAGIAN #1").
- Caption: SATU kata per tampilan, sinkron dengan VO, Poppins ExtraBold ±110px, putih; kata kunci oranye; stroke gelap + drop shadow; posisi tengah di y≈1440. Kosongkan 140px di kanan.
- Gerak: huruf judul jatuh satu per satu (stagger 30ms, rotasi kecil, motion blur) lalu memantul; kartu masuk dengan scale 0.9→1 dan sedikit naik (spring); transisi antar-bagian pakai whip/zoom blur 6–10 frame; kamera push-in pelan terus-menerus + parallax latar.
- Interaksi UI: typewriter dengan kursor berkedip, counter angka naik, toggle oranye dengan ring ripple, centang muncul satu per satu, garis cahaya bercabang antar-kartu, tangan kursor putih gaya kartun yang mengetuk tombol dengan cincin oranye berdenyut.

## Voiceover (konektor ElevenLabs)
- Suara: Ezan - Natural, voice_id `HMNyu7lRACFo8FL3ukjz`, model `eleven_v4`, language_code `id`, mp3_44100_128.
- Pembawaan HARUS bersemangat: energik, tempo cepat, senyum terdengar, penekanan kuat di kata kunci (kaku, kependekan, generik, peran, tugas, konteks, format, PANDUAN). Mood diatur lewat tag di teks; jangan set voice_settings.
- Generate SEKALI untuk seluruh teks di bawah (satu node), generations_count 1. Kalau hasilnya masih datar, ulangi sekali dengan stability 0.35.
- Teks TTS (pakai persis; "Klod" = Claude, caption tetap "Claude"):
  [excited] Jawaban Klod kaku? Prompt-mu kependekan!
  [playful] Kebanyakan orang nulis prompt kayak gini. Hasilnya? Generik!
  [curious] Soalnya Klod nggak tahu kamu siapa, mau apa, buat siapa, dan hasilnya mau kayak gimana.
  [excited] Pakai formula 4 bagian: peran, tugas, konteks, format!
  [excited] Kamu copywriter jualan online. Buatkan 3 caption TikTok untuk e-book resep sehat. Pembacanya ibu muda, bahasanya santai. Tiap caption maksimal 2 kalimat dan ada ajakan komen.
  [excited] Bedanya kelihatan, kan?
  [excited] Save formulanya! [warmly] Template lainnya ada di panduan PDF-ku. [excited] Komen PANDUAN!
- Timestamp per kata: jalankan creative_transcribe_audio dari node VO → `words.json`. Caption dan pergantian adegan mengikuti timestamp ini; durasi video = durasi VO + 0,8 dtk.
- SFX (ElevenLabs Sound Effects): whoosh di transisi, pop saat elemen muncul, klik keyboard saat mengetik, ding saat centang. Musik latar elektronik upbeat, 18–22 dB di bawah VO.

## Naskah & adegan
Detik hanya perkiraan; yang dipakai timestamp VO.

| # | VO | Visual |
|---|---|---|
| 1 Hook (0–3) | "Jawaban Claude kaku? Prompt-mu kependekan." | Judul JAWABAN CLAUDE / KAKU?. Kartu chat kecil berisi prompt "Buatin caption jualan". Meteran panjang prompt: 3 kata, bar merah pendek, label KEPENDEKAN. |
| 2 Masalah (3–7) | "Kebanyakan orang nulis prompt kayak gini. Hasilnya generik." | Prompt terketik di kartu chat, lalu dikirim. Jawaban Claude muncul: "Temukan produk terbaik kami! Kualitas premium, harga terjangkau. Order sekarang!" Stempel abu GENERIK menghantam. Di bawahnya mini post TikTok "E-book Resep Sehat": 0 komentar · krik krik. |
| 3 Penyebab (7–11) | "Soalnya Claude nggak tahu kamu siapa, mau apa, buat siapa, dan hasilnya mau kayak gimana." | 4 slot "?" muncul mengelilingi prompt pendek, satu per frasa. |
| 4 Formula (11–15) | "Pakai formula 4 bagian: peran, tugas, konteks, format." | Pill FORMULA. Keempat "?" berputar jadi kartu bernomor 2×2 dengan ikon: PERAN + TUGAS + KONTEKS + FORMAT. Tiap kartu menyala tepat saat katanya diucapkan. |
| 5 Contoh (15–27) | "Kamu copywriter jualan online. Buatkan 3 caption TikTok untuk e-book resep sehat. Pembacanya ibu muda, bahasanya santai. Tiap caption maksimal 2 kalimat dan ada ajakan komen." | Kartu input prompt. Tiap kalimat terketik sinkron dengan VO, lalu diberi garis oranye dan badge "1 PERAN", "2 TUGAS", "3 KONTEKS", "4 FORMAT"; kartu formula kecil di atas ikut tercentang. Meteran dari adegan 1 terisi: 3 → 31 kata, merah → biru, label PAS ✓. |
| 6 Hasil (27–31) | "Bedanya kelihatan, kan?" | Layar terbagi: SEBELUM (kartu abu kecil, GENERIK) vs SESUDAH (kartu terang + badge TAJAM) berisi 3 caption di bawah. Post TikTok tadi kini dibanjiri bubble komentar. |
| 7 CTA (31–akhir) | "Save formulanya. Template lainnya ada di panduan PDF-ku. Komen PANDUAN." | Tangan kursor mengetuk kartu formula → ikon bookmark → TERSIMPAN ✓. Mockup PDF "Panduan Prompt Claude.pdf", halaman "Template Prompt" mengipas keluar. Kolom komentar: tangan mengetuk, "PANDUAN" terketik, terkirim. Tombol pill KOMEN "PANDUAN" berdenyut. |

3 caption hasil (adegan 6):
1. Sarapan sehat nggak harus ribet, Bun. Komen "MAU" kalau pengin resep 10 menitnya!
2. Anak susah makan sayur? Komen "RESEP", nanti aku kasih triknya dari e-book ini.
3. Menu sehat seminggu tinggal ikutin e-book ini, Bun. Kamu tim masak pagi atau malam, tulis di komen ya!

Caption postingan (tulis ke `caption.txt`, jangan tampil di video): Formula prompt 4 bagian, tinggal copas ✍️ Save dulu

## Output
1. `index.html` mandiri 1080×1920 (tanpa CDN). Semua gerak dihitung dari satu fungsi `window.render(t)` (detik), tanpa CSS animation/setTimeout; berjalan otomatis saat dibuka biasa.
2. `render.mjs`: Playwright memanggil `render(i/30)` per frame (30fps) dan mengambil screenshot, lalu ffmpeg menyatukannya jadi video. Gabungkan VO + SFX + musik → `out.mp4` (H.264 yuv420p, AAC, loudness −14 LUFS).
3. Cek: screenshot satu frame di tengah tiap adegan. Pastikan caption sinkron, tidak terpotong, dan tidak tertutup UI TikTok. Kirim `out.mp4`.
