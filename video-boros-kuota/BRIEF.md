# Catatan pengguna (pesan yang menyertai brief)
- "Gunakan aset yang kamu gunakan tadi untuk video ini": pakai ulang SFX, musik, font, latar, widget dan render.mjs dari `video-formula-prompt/` dan `video-preferensi-profile/`.
- "Tambahkan maskot bimo di dalam video menjadi pengantar topik, gunakan setiap ekspresi dan gerak gerika Bimo, contohnya jika voice over nya gembira gunakan maskot bimo yang sedang gembira." Aset maskot: `bimo/` (dari maskot-bimo.zip; panduan di `bimo/KARAKTER-BIMO.md`).
- Tidak ada video referensi baru yang dilampirkan; `ref.mp4` = referensi gaya yang sama dengan dua video sebelumnya.

---

# Tugas: video TikTok 9:16 "3 Kebiasaan Boros Kuota Claude" (±35 detik)

## Memori antar-sesi
- Folder kerja: `video-boros-kuota/`. Simpan prompt ini di sana sebagai `BRIEF.md`; salin video referensi terlampir ke `ref.mp4`.
- Di awal sesi: kalau `PROGRESS.md` ada, baca file itu dan `BRIEF.md`, lalu lanjutkan dari status terakhir.
- Setiap tahap selesai: perbarui `PROGRESS.md` (maks 15 baris), lalu commit & push.

## Aturan kerja
- Jangan bertanya balik; yang tidak disebut, isi dengan default yang wajar. Jangan menjelajahi repo lain.
- `ref.mp4` hanya acuan GAYA. Jangan tiru cerita, teks, judul, atau layar UI-nya. Spesifikasi gaya di bawah sudah diambil dari referensi: cukup lihat ≤6 frame untuk cek rasa, jangan analisis ulang.

## Gaya (dari referensi)
- Latar: gradien navy #0C2254 (atas) → #031435 (tengah) → #030B21 (bawah) + vignette. Lapisan samar: awan biru blur yang bergeser pelan, siluet pohon pinus di garis horizon (y≈83%, #445483 transparan), lantai grid perspektif di bawah horizon, garis hujan diagonal tipis, angka outline raksasa samar (01, 02, 03) di belakang tiap bagian.
- Kartu UI: kaca navy #152E78 yang menggelap ke bawah, radius 28, border putih 15%, bayangan lembut. Baris di dalam kartu: bulatan nomor, ikon garis, chevron.
- Aksen: oranye #FC670E (baris judul ke-2, nomor, pill, toggle aktif, kata kunci); biru terang #3B6BFF (progress bar, kartu aktif); teks putih.
- Font Poppins (embed lokal). Judul: Black/ExtraBold, KAPITAL, 2 baris (baris 1 putih, baris 2 oranye), stroke gelap tipis + bayangan. Di atas judul ada pill outline oranye dengan huruf renggang (mis. "KEBIASAAN #1").
- Caption: SATU kata per tampilan, sinkron dengan VO, Poppins ExtraBold ±110px, putih; kata kunci oranye; stroke gelap + drop shadow; posisi tengah di y≈1440. Kosongkan 140px di kanan.
- Gerak: huruf judul jatuh satu per satu (stagger 30ms, rotasi kecil, motion blur) lalu memantul; kartu masuk dengan scale 0.9→1 dan sedikit naik (spring); transisi antar-bagian pakai whip/zoom blur 6–10 frame; kamera push-in pelan terus-menerus + parallax latar.
- Interaksi UI: typewriter dengan kursor berkedip, counter angka naik, toggle oranye dengan ring ripple, centang muncul satu per satu, garis cahaya bercabang antar-kartu, tangan kursor putih gaya kartun yang mengetuk tombol dengan cincin oranye berdenyut.

## Voiceover (konektor ElevenLabs)
- Suara: Ezan - Natural, voice_id `HMNyu7lRACFo8FL3ukjz`, model `eleven_v4`, language_code `id`, mp3_44100_128.
- Pembawaan HARUS bersemangat: energik, tempo cepat, senyum terdengar, penekanan kuat di kata kunci (diam-diam, kuota, nomor tiga, satu pesan, utuh, bagian, nyala terus, butuh, komentar, checklist). Mood diatur lewat tag di teks; jangan set voice_settings.
- Generate SEKALI untuk seluruh teks di bawah (satu node), generations_count 1. Kalau hasilnya masih datar, ulangi sekali dengan stability 0.35.
- Teks TTS (pakai persis):
  [excited] Tiga kebiasaan yang diam-diam ngabisin kuota Klod-mu. [curious] Nomor tiga paling sering gak disadari!
  [excited] Nanya satu-satu. Lima pertanyaan, lima pesan. [curious] Tiap pesan, Klod baca ulang seluruh obrolan. [excited] Padahal bisa digabung jadi satu pesan!
  [excited] Upload dokumen utuh, padahal cuma butuh satu bagian. Tempel bagian yang perlu aja!
  [excited] Fitur berat nyala terus: extended thinking, web search, connector. Semuanya nambah pemakaian. [warmly] Nyalain pas memang butuh.
  [excited] Benerin tiga ini, kuotamu lebih awet!
  [curious] Kamu paling sering nomor berapa? [excited] Tulis di komentar. Follow, besok ada checklist-nya!
- Caption pakai ejaan naskah ("Claude", angka "3"); timing-nya dari timestamp per kata: jalankan creative_transcribe_audio dari node VO → `words.json`. Pergantian adegan juga mengikuti timestamp ini; durasi video = durasi VO + 0,8 dtk.
- SFX (ElevenLabs Sound Effects): whoosh di transisi, pop saat elemen muncul, klik keyboard saat mengetik, ding saat centang, bunyi "drain" pendek saat meteran kuota turun. Musik latar elektronik upbeat, 18–22 dB di bawah VO.

## Naskah & adegan
Detik hanya perkiraan; yang dipakai timestamp VO.
Benang merah: meteran baterai "KUOTA CLAUDE" kecil di atas (y≈200) tampil di adegan 1–5. Meteran turun tiap kebiasaan buruk muncul dan berhenti turun saat solusinya muncul.

| # | VO | Visual |
|---|---|---|
| 1 Hook (0–4) | "3 kebiasaan yang diam-diam ngabisin kuota Claude-mu. Nomor 3 paling sering gak disadari." | Angka "3" oranye raksasa + judul KEBIASAAN / BOROS KUOTA. Meteran kuota penuh lalu mulai bocor. Tiga kartu bernomor masih buram ("#1 ???", "#2 ???", "#3 ???"); saat "Nomor 3", kartu #3 bergetar dan dapat badge oranye "PALING SERING GAK DISADARI". |
| 2 Kebiasaan #1 (4–11) | "Nanya satu-satu. Lima pertanyaan, lima pesan. Tiap pesan, Claude baca ulang seluruh obrolan. Padahal bisa digabung jadi satu pesan." | Pill KEBIASAAN #1, judul NANYA / SATU-SATU. Lima bubble pesan muncul satu per satu; meteran turun 5 langkah. Saat "baca ulang", berkas cahaya memindai seluruh tumpukan chat dari atas tiap kali pesan baru masuk. Solusi: kelima bubble menyatu jadi satu pesan berisi daftar 1–5, badge "5 pesan → 1 pesan", centang GABUNG. |
| 3 Kebiasaan #2 (11–17) | "Upload dokumen utuh padahal cuma butuh satu bagian. Tempel bagian yang perlu aja." | Pill KEBIASAAN #2, judul UPLOAD / DOKUMEN UTUH. Kartu file "Laporan_Tahunan.pdf · 84 halaman" diunggah, halaman mengipas, meteran turun banyak. Solusi: stabilo oranye menandai satu bagian "Bab 3 · Penjualan Q2", bagian itu dipotong lalu ditempel ke kolom chat sebagai teks pendek; badge "84 halaman → 1 bagian". |
| 4 Kebiasaan #3 (17–25) | "Fitur berat nyala terus: extended thinking, web search, connector. Semuanya nambah pemakaian. Nyalain pas memang butuh." | Pill KEBIASAAN #3 + badge PALING SERING GAK DISADARI, judul FITUR BERAT / NYALA TERUS. Panel toggle: Extended thinking, Web search, Connector (ikon Drive, Gmail, Calendar). Tiap toggle menyala oranye tepat saat namanya diucapkan; meteran bocor terus dengan tetesan partikel. Solusi: semua toggle mati dengan ripple; satu toggle menyala sebentar dengan label "pas butuh" lalu mati lagi; kebocoran berhenti. |
| 5 Payoff (25–28) | "Benerin tiga ini, kuotamu lebih awet!" | Tiga kartu dari hook muncul lagi, kini terbuka dan tercentang satu per satu. Meteran kuota terisi kembali dengan badge "AWET". |
| 6 CTA (28–akhir) | "Kamu paling sering nomor berapa? Tulis di komentar. Follow, besok ada checklist-nya." | Kolom komentar dengan chip 1 / 2 / 3; bubble komentar bermunculan: "nomor 3 banget 😅", "aku nomor 1", "2 sih". Lalu tangan mengetuk tombol "Follow +", tombol berubah jadi "Following ✓" dengan cincin oranye berdenyut. Di sebelahnya kartu buram "CHECKLIST HEMAT KUOTA" dengan tag BESOK. |

Caption postingan (tulis ke `caption.txt`, jangan tampil di video): Nomor 3 paling sering kejadian 😅 Kamu yang mana? Save biar kuota awet

## Output
1. `index.html` mandiri 1080×1920 (tanpa CDN). Semua gerak dihitung dari satu fungsi `window.render(t)` (detik), tanpa CSS animation/setTimeout; berjalan otomatis saat dibuka biasa.
2. `render.mjs`: Playwright memanggil `render(i/30)` per frame (30fps) dan mengambil screenshot, lalu ffmpeg menyatukannya jadi video. Gabungkan VO + SFX + musik → `out.mp4` (H.264 yuv420p, AAC, loudness −14 LUFS).
3. Cek: screenshot satu frame di tengah tiap adegan. Pastikan caption sinkron, tidak terpotong, dan tidak tertutup UI TikTok. Kirim `out.mp4`.
