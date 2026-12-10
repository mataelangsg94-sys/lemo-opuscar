# Tugas: video TikTok 9:16 "Fitur Projects di Claude" (30 detik)

## Memori antar-sesi
- Folder kerja: `video-claude-projects/`. Simpan prompt ini di sana sebagai `BRIEF.md`.
- Di awal sesi: kalau `PROGRESS.md` sudah ada, baca file itu dan `BRIEF.md`, lalu lanjutkan dari status terakhir. Jangan mulai dari nol.
- Setiap tahap selesai: perbarui `PROGRESS.md` (maks 15 baris: status, keputusan, perintah render, masalah yang belum selesai), lalu commit & push.

## Aturan kerja
- Jangan bertanya balik. Untuk hal yang tidak disebut, pakai default yang wajar. Jangan menjelajahi folder atau repo lain.
- Tanpa audio (voiceover dan musik ditambahkan sendiri saat edit).

## Output
1. `index.html` mandiri (HTML/CSS/SVG/JS, tanpa CDN), kanvas 1080×1920.
2. Semua gerakan dihitung dari satu fungsi `window.render(t)` (t = 0–30 detik), tanpa CSS animation atau setTimeout. Saat dibuka biasa, berjalan otomatis lewat requestAnimationFrame.
3. `render.mjs`: Playwright memanggil `render(i/60)` untuk 1800 frame, mengambil screenshot tiap frame, lalu ffmpeg menyatukannya jadi `out.mp4` (H.264, yuv420p, 60fps).
4. Cek: screenshot di t = 2, 6, 10, 16, 22, 26, 29. Pastikan teks tidak terpotong dan tetap di dalam safe-zone.

## Gaya
- Warna: latar #FAF9F5, teks/gelap #141413, aksen #D97757, kartu putih (radius 24, bayangan halus), centang hijau #2E9E5B.
- Font: Inter 700–800. Tunggu `document.fonts.ready` sebelum render.
- Gerakan: ease-out/spring dengan sedikit overshoot, kursor dengan ripple saat klik, efek mengetik, elemen UI muncul bertahap.
- Mockup UI disederhanakan untuk layar HP: teks UI ≥32px, panel disusun atas-bawah. Visual utama di y 140–1120.
- Caption kinetik (muncul kata demi kata, kata kunci berwarna aksen), maks 2 baris, ≥64px, di y 1150–1500. Kosongkan 160px di kanan dan 420px di bawah (tempat UI TikTok).
- Emoji boleh dipakai. Kalau tidak tampil, ganti dengan ikon SVG.

## Adegan
| Detik | Visual | Caption |
|---|---|---|
| 0–4 | Ikon PDF, DOC, TXT diseret berulang ke 3 jendela chat dengan efek getar "capek", lalu semuanya menyatu jadi 1 folder bercahaya. | Masih upload file yang sama di setiap chat Claude? |
| 4–8 | Kartu besar masuk dengan pantulan halus: ikon folder + **Pakai Fitur: Projects**. | Sering upload file & ngetik instruksi yang sama terus-terusan? Pakai Projects. |
| 8–13 | Mockup sidebar Claude. Kursor klik **Projects**, lalu **+ New project**. Muncul dialog, nama `Konten TikTok` terketik otomatis. | Bikin project baru, misalnya 'Konten TikTok'. |
| 13–19 | Halaman project "Konten TikTok". Panel *Project knowledge*: 3 kartu file meluncur masuk. Panel *Project instructions*: terketik cepat, tiap baris dapat centang hijau: Gaya bahasa, Target pembaca, Format jawaban. | Masukin file yang sering dipakai, lalu tulis instruksinya sekali aja. |
| 19–24 | 3 tab *New chat* terbuka berurutan. Garis bercahaya menyambung *Project knowledge* ke tiap chat, dengan lencana ✓ "Konteks Aktif". | Setiap chat baru otomatis tahu semua itu. Gak perlu upload & jelasin ulang! |
| 24–27 | 3 kartu folder beda warna: 💼 Kerjaan, 🎓 Kuliah, 🛒 Jualan. | Satu project untuk satu urusan. Pisahin! |
| 27–30 | Layar penutup: kursor mengklik tombol **Follow +**, lalu muncul kartu pratinjau "Besok: Versi Lengkap Semua Tips Claude". | Follow. Besok aku tunjukin versi lengkapnya. |

Gunakan Referensi(fount,gaya, gerakan kamera dan lainnya)dari video yang ku kirim
