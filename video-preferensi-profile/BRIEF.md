# Tugas: video TikTok 9:16 "Setting Preferensi Claude" (±32 detik)

> Instruksi pengguna saat brief ini diberikan: "gunakan aset yang kamu gunakan tadi untuk video ini" — pakai ulang aset video `video-formula-prompt/` (SFX, musik, font, latar, widget, render.mjs). VO tetap dibuat baru karena naskahnya baru. Video referensi sama dengan video pertama (disalin dari `video-formula-prompt/ref.mp4`).

## Memori antar-sesi
- Folder kerja: `video-preferensi-profile/`. Simpan prompt ini di sana sebagai `BRIEF.md`; salin video referensi terlampir ke `ref.mp4`.
- Di awal sesi: kalau `PROGRESS.md` ada, baca file itu dan `BRIEF.md`, lalu lanjutkan dari status terakhir.
- Setiap tahap selesai: perbarui `PROGRESS.md` (maks 15 baris), lalu commit & push.

## Aturan kerja
- Jangan bertanya balik; yang tidak disebut, isi dengan default yang wajar. Jangan menjelajahi repo lain.
- `ref.mp4` hanya acuan GAYA. Jangan tiru cerita, teks, judul, atau layar UI-nya. Spesifikasi gaya di bawah sudah diambil dari referensi: cukup lihat ≤6 frame untuk cek rasa, jangan analisis ulang.
- Referensi juga punya adegan Profile Preferences: jangan salin layar dan teksnya. Bangun mockup sendiri sesuai naskah ini.

## Gaya (dari referensi)
- Latar: gradien navy #0C2254 (atas) → #031435 (tengah) → #030B21 (bawah) + vignette. Lapisan samar: awan biru blur yang bergeser pelan, siluet pohon pinus di garis horizon (y≈83%, #445483 transparan), lantai grid perspektif di bawah horizon, garis hujan diagonal tipis, angka outline raksasa samar (01, 02, …) di belakang tiap bagian.
- Kartu UI: kaca navy #152E78 yang menggelap ke bawah, radius 28, border putih 15%, bayangan lembut. Baris di dalam kartu: bulatan nomor, ikon garis, chevron.
- Aksen: oranye #FC670E (baris judul ke-2, nomor, pill, toggle aktif, kata kunci); biru terang #3B6BFF (progress bar, kartu aktif); teks putih.
- Font Poppins (embed lokal). Judul: Black/ExtraBold, KAPITAL, 2 baris (baris 1 putih, baris 2 oranye), stroke gelap tipis + bayangan. Di atas judul ada pill outline oranye dengan huruf renggang (mis. "LANGKAH #1").
- Caption: SATU kata per tampilan, sinkron dengan VO, Poppins ExtraBold ±110px, putih; kata kunci oranye; stroke gelap + drop shadow; posisi tengah di y≈1440. Kosongkan 140px di kanan.
- Gerak: huruf judul jatuh satu per satu (stagger 30ms, rotasi kecil, motion blur) lalu memantul; kartu masuk dengan scale 0.9→1 dan sedikit naik (spring); transisi antar-bagian pakai whip/zoom blur 6–10 frame; kamera push-in pelan terus-menerus + parallax latar.
- Interaksi UI: typewriter dengan kursor berkedip, counter angka naik, toggle oranye dengan ring ripple, centang muncul satu per satu, garis cahaya bercabang antar-kartu, tangan kursor putih gaya kartun yang mengetuk tombol dengan cincin oranye berdenyut.

## Voiceover (konektor ElevenLabs)
- Suara: Ezan - Natural, voice_id `HMNyu7lRACFo8FL3ukjz`, model `eleven_v4`, language_code `id`, mp3_44100_128.
- Pembawaan HARUS bersemangat: energik, tempo cepat, senyum terdengar, penekanan kuat di kata kunci (capek, sekali, semua chat, Settings, Profile, preferensi, simpan, satu menit, Follow). Mood diatur lewat tag di teks; jangan set voice_settings.
- Generate SEKALI untuk seluruh teks di bawah (satu node), generations_count 1. Kalau hasilnya masih datar, ulangi sekali dengan stability 0.35.
- Teks TTS (pakai persis; "Klod" = Claude, caption tetap "Claude"):
  [excited] Capek ngetik "jawabnya singkat aja" di setiap chat?
  [playful] Bilang sekali aja ke Klod, [excited] dan dia ikutin di semua chat!
  [excited] Buka Settings, masuk ke Profile, cari kolom preferensi.
  [excited] Jawab singkat dan langsung ke inti. Pakai poin-poin. Aku pemula, jelaskan istilah teknis dengan bahasa sederhana.
  [excited] Simpan. Semua chat ngikutin itu!
  [curious] Tanya "API itu apa?" di chat baru, [excited] jawabannya langsung singkat, berpoin, dan gampang dipahami!
  [warmly] Satu menit setting, [excited] hemat ngetik seterusnya!
  [excited] Follow buat setting lain yang sering kelewat!
- Timestamp per kata: jalankan creative_transcribe_audio dari node VO → `words.json`. Caption dan pergantian adegan mengikuti timestamp ini; durasi video = durasi VO + 0,8 dtk.
- SFX (ElevenLabs Sound Effects): whoosh di transisi, pop saat elemen muncul, klik keyboard saat mengetik, ding saat centang. Musik latar elektronik upbeat, 18–22 dB di bawah VO.

## Naskah & adegan
Detik hanya perkiraan; yang dipakai timestamp VO.

| # | VO | Visual |
|---|---|---|
| 1 Hook (0–3) | "Capek ngetik 'jawabnya singkat aja' di setiap chat?" | Judul CAPEK NGETIK / INI TERUS?. Tiga kartu chat bertumpuk; di tiap kartu "jawabnya singkat aja ya" terketik cepat berulang-ulang. Badge counter "diketik 1× → 47×" naik cepat, kartu bergetar, ikon tetes keringat. |
| 2 Solusi (3–7) | "Bilang sekali aja ke Claude, dan dia ikutin di semua chat." | Pill SOLUSI, judul BILANG / SEKALI AJA. Tiga bubble yang berulang menyatu jadi satu bubble besar "1×" oranye, lalu garis cahaya bercabang ke 3 kartu chat. |
| 3 Langkah (7–11) | "Buka Settings, masuk ke Profile, cari kolom preferensi." | Pill LANGKAH. Mockup aplikasi Claude: tangan kursor mengetuk "Settings", lalu tab "Profile", lalu kolom "Preferensi" (petunjuk: "Apa yang perlu Claude perhatikan saat menjawab?") disorot ring oranye. Tiap ketukan tepat di kata yang diucapkan; breadcrumb "Settings › Profile" terbentuk bertahap. |
| 4 Isi (11–18) | "Jawab singkat dan langsung ke inti. Pakai poin-poin. Aku pemula, jelaskan istilah teknis dengan bahasa sederhana." | Teks terketik di kolom preferensi, sinkron dengan VO. Tiap kalimat selesai dapat centang dan chip oranye: SINGKAT, POIN-POIN, BAHASA SEDERHANA. Counter kata naik. |
| 5 Simpan (18–20) | "Simpan. Semua chat ngikutin itu." | Tangan mengetuk tombol "Simpan", muncul toast "✓ Tersimpan". Garis cahaya bercabang dari kartu preferensi ke 3 kartu chat baru, masing-masing berlencana "✓ Preferensi aktif". |
| 6 Bukti (20–25) | "Tanya 'API itu apa?' di chat baru, jawabannya langsung singkat, berpoin, dan gampang dipahami." | Chat baru: bubble "API itu apa?", lalu jawaban Claude 3 poin (di bawah). Chip SINGKAT ✓, POIN ✓, SEDERHANA ✓ menyala satu per satu. |
| 7 Payoff (25–28) | "Satu menit setting, hemat ngetik seterusnya." | Judul 1 MENIT SETTING / HEMAT SETERUSNYA. Stopwatch berhenti di 1:00. Counter dari hook "diketik 47×" bergulir turun ke "0×". |
| 8 CTA (28–akhir) | "Follow buat setting lain yang sering kelewat." | Kartu profil dengan tombol "Follow +"; tangan mengetuk, tombol berubah jadi "Following ✓" dengan cincin oranye berdenyut. Di belakangnya 3 kartu terkunci dan buram: "Setting #2 ?", "#3 ?", "#4 ?". |

Jawaban Claude (adegan 6):
- API itu "pelayan" yang mengantar pesan antar-aplikasi.
- Contoh: aplikasi ojol pakai API peta buat nunjukin lokasi.
- Intinya: aplikasi bisa saling ngobrol tanpa kamu repot.

Caption postingan (tulis ke `caption.txt`, jangan tampil di video): Sekali setting, Claude langsung ikut gayamu ✍️ Save biar nggak lupa

## Output
1. `index.html` mandiri 1080×1920 (tanpa CDN). Semua gerak dihitung dari satu fungsi `window.render(t)` (detik), tanpa CSS animation/setTimeout; berjalan otomatis saat dibuka biasa.
2. `render.mjs`: Playwright memanggil `render(i/30)` per frame (30fps) dan mengambil screenshot, lalu ffmpeg menyatukannya jadi video. Gabungkan VO + SFX + musik → `out.mp4` (H.264 yuv420p, AAC, loudness −14 LUFS).
3. Cek: screenshot satu frame di tengah tiap adegan. Pastikan caption sinkron, tidak terpotong, dan tidak tertutup UI TikTok. Kirim `out.mp4`.
