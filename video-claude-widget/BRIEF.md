# Tugas: video TikTok 9:16 "Widget HP bikinan sendiri pakai Claude" (hari 6 dari rencana konten 7 hari)

Permintaan (verbatim):

> Buat versi naskah yang ke 6 dengan style seperti yang saya kirim.
> Catatan: hanya kirimkan out vidionya saja ketika sudah jadi, jangan kirim file seperti sfx,voice,mix,naskah

> Limit eleven labs ku sudah habis jadi pakai voice over lain yang mirip

Lalu (dengan file `lv_0_20261217073858.mp4` berisi voice over):

> Render ulang voice over nya ganti dengan yang ini

Lampiran: PDF rencana konten TikTok 7 hari dan video referensi yang sama dengan video pertama (md5 sama).

## Hari 6 dari PDF (yang dipakai)
- Fitur: widget artifact (beta), paket Pro/Max/Ultra.
- Hook 0–3 dtk. Teks layar "WIDGET INI NGGAK ADA DI PLAY STORE". VO "Widget di layar HP-ku ini nggak aku download. Aku minta Claude bikinin." Visual: home screen dengan widget hitung mundur gajian, jari mengetuk.
- Edukasi:
  1. Ketik di aplikasi Claude: "Bikinin widget home screen hitung mundur ke tanggal gajian tanggal 25, warna gelap, angka besar."
  2. Di kartu widget, ketuk Allow kalau diminta, pilih ukuran, lalu Add to home screen.
  3. Mau ganti warna/isi: minta lagi di chat yang sama, widget biasanya ter-update sendiri.
- Cek sumber: beta; Android 12+; widget tidak membunyikan alarm atau mengirim notifikasi (jangan dijanjikan).
- CTA. Teks layar "Fitur Pro. Panduan mulainya di link bio". VO "Widget ini cuma bisa dibuat di paket Pro ke atas. Kalau mau mulai pakai Claude Pro tanpa bingung, ambil panduannya di link bio."
- Visual: satu mockup HP 3D di tengah. Widget meluncur dari luar frame dan menempel ke home screen (efek magnet). Kamera dorong masuk dari HP utuh ke close-up widget. SFX "whoosh" saat widget terbang, "click lock" saat menempel.
- Umum: detik 0 menampilkan hasil jadi sebelum ada teks; latar gelap modern dengan satu aksen; UI chat; ikon vektor 2D; satu objek 3D.

## Yang dibawa dari video sebelumnya
- Aturan kerja, output, gaya, safe-zone: `../video-claude-projects/BRIEF.md` (1080×1920, `index.html` mandiri, semua gerak dari `window.render(t)`, H.264 yuv420p 60 fps). PDF menyebut 30 fps; dipakai 60 fps supaya sama dengan seri ini.
- Referensi gaya: `../video-claude-projects/REFERENSI.md`. SFX dari video referensi (`sfx/`, `sfx.mjs`), `mix.mjs` dari video 3.

## Yang baru di video ini
- Voice over dari pengguna (menggantikan versi Qwen3-TTS yang dibuat saat kredit ElevenLabs habis). Timing animasi dan caption mengikuti VO ini. Detail di NASKAH.md.
- Yang dikirim ke pengguna hanya `out_vo.mp4`.
