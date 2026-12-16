# Naskah voiceover · "Widget HP bikinan sendiri pakai Claude" (hari 6) · 29,3 detik

VO sudah ada di video: `out_vo.mp4`. Teks di bawah sama dengan caption di layar.

## Siap salin

```
Widget di layar HP-ku ini nggak aku download. Aku minta Claude bikinin.
Caranya, di aplikasi Claude, ketik:
"Bikinin widget home screen hitung mundur ke tanggal gajian tanggal 25, warna gelap, angka besar."
Terus ketuk Allow, pilih ukuran, lalu Add to home screen.
Mau ganti warna? Tinggal minta lagi di chat yang sama.
Widget ini cuma bisa dibuat di paket Pro ke atas. Kalau mau mulai pakai Claude Pro tanpa bingung, ambil panduannya di link bio.
```

Teks layar tambahan: kartu "Nggak ada di Play Store" (hook), pil "Dibuat Claude", "Beta", "Fitur Pro", kartu "Panduan Claude Pro", tombol "Link di bio". Video tidak menjanjikan alarm atau notifikasi.

## Suara

**Dipakai sekarang: VO dari pengguna** (`vo/sumber.m4a`, audio dari file `lv_0_20261217073858.mp4` yang dikirim). Suaranya tidak diubah: tidak ada EQ, tempo, atau nada. Yang dilakukan `tools/vo_pakai.py`:

- Sunyi di akhir file dipotong. Suara selesai di 26,8 dtk, file asli 36,8 dtk.
- Dua jeda ditambahkan di titik yang sudah sunyi (nilai nol), jadi tidak terdengar ada potongan:
  - **+0,5 dtk** sesudah "angka besar,". Pesan terkirim dan kartu widget muncul sebelum "Terus ketuk Allow".
  - **+0,45 dtk** sesudah "home screen.". Widget meluncur dan menempel sebelum "Mau ganti warna?".
- Hasilnya `vo/vo.wav`, 27,85 dtk (48 kHz). Diputar mulai 0:00.35, suara mulai 0:00.49.
- Waktu tiap kata dari Whisper medium, dicocokkan ke kata di layar (`vo/naskah.txt`), lalu dirapikan `tools/snap_words.py`. Hasilnya `vo/words.json`, disalin ke array WD.
- Perintah: `python tools/vo_pakai.py vo/sumber.m4a --akhir 26.9 --jeda 12.66:0.5,16.06:0.45`.
- Cek akhir pada `out_vo.mp4` (Whisper medium): semua kalimat terbaca, "Claude" terbaca *cloud*.

Versi sebelumnya (Qwen3-TTS 0.6B Indonesia, offline) ada di `vo/qwen/` dengan `tools/vo_qwen.py`.

## Dengan waktu

| Waktu | Di layar | Ucapan |
|---|---|---|
| 0:00.0 | HP 3D, home screen, widget gelap "Gajian · 25 Des · 9 hari lagi". Jari mengetuk widget (0:00.3) | |
| 0:00.5 | Kamera dorong ke widget | Widget di layar HP-ku ini |
| 0:02.0 | Kartu "Nggak ada di Play Store" dicap, dicoret merah | nggak aku download. |
| 0:03.4 | Percikan Claude terbang ke widget, pil "Dibuat Claude" (0:03.8) | Aku minta Claude bikinin. |
| 0:04.4 | Pita sapu → aplikasi Claude di HP, "Mau bikin apa hari ini?" | |
| 0:05.0 | Kursor "Kamu" mengetuk kolom ketik (0:06.6), kamera dorong ke kolom | Caranya, di aplikasi Claude, ketik: |
| 0:07.2 | Prompt diketik kata demi kata, kata kunci disorot oranye/hijau | "Bikinin widget home screen hitung mundur ke tanggal gajian tanggal 25, warna gelap, angka besar." |
| 0:13.2 | Kirim, gelembung pesan, "Siap! Ini widgetnya:" + kartu widget (Beta) | |
| 0:13.7 | Kotak izin, Allow diketuk (0:14.3) → "Diizinkan" | Terus ketuk Allow, |
| 0:14.7 | Pilihan ukuran 2×2 / 4×2, 4×2 diketuk (0:15.4) | pilih ukuran, |
| 0:15.6 | Tombol "Add to home screen" menyala, diketuk (0:16.45) | lalu Add to home screen. |
| 0:16.6 | Iris → home screen gelap, slot putus-putus berdenyut. Widget meluncur dari luar frame, menempel (0:17.2), cincin + guncang | |
| 0:17.7 | Kamera dorong masuk ke close-up widget. Gelembung "Ganti jadi hijau, ya" | Mau ganti warna? |
| 0:18.9 | Balasan "Siap, sudah hijau!" (0:19.4), widget berubah hijau + centang | Tinggal minta lagi di chat yang sama. |
| 0:20.5 | Whip-pan → widget hijau + "Beta", pil paket Free / Pro / Max / Ultra | Widget ini cuma bisa dibuat |
| 0:22.9 | Free dicoret, Pro/Max/Ultra menyala, cap "Fitur Pro" | di paket Pro ke atas. |
| 0:23.9 | Kartu PDF "Panduan Claude Pro · dari nol, tanpa bingung", baris centang | Kalau mau mulai pakai Claude Pro |
| 0:25.4 | Tanda tanya → centang hijau | tanpa bingung, |
| 0:26.6 | Tombol "Link di bio" (0:27.4), diketuk (0:28.25), kilau + percikan. Selesai 0:29.3 | ambil panduannya di link bio. |
