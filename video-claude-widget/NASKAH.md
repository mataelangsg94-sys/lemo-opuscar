# Naskah voiceover · "Widget HP bikinan sendiri pakai Claude" (hari 6) · 33,2 detik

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

ElevenLabs tidak dipakai (kredit habis). edge-tts (Microsoft Ardi) tidak bisa dipakai di sini karena butuh WebSocket. Dipakai **Qwen3-TTS 0.6B fine-tune Indonesia** (`alkhrzmy/qwen3-tts-0.6b-indonesian`, Apache-2.0, speaker `indonesian_speaker`), suara pria, offline di CPU.

- `vo/script.json`: 10 frasa. `say` = ejaan yang diucapkan, `w` = pasangan [kata di layar, ejaan ucapan], `pause` = jeda sesudah frasa.
- Ejaan khusus supaya dibaca benar: "Claude" → `Klaud` (terdengar *klaud*), "HP-ku" → `hape-ku`, "25" → `dua puluh lima`. "Bikinin" digabung ke frasa "ketik:" (kalau di awal frasa terbaca "begini").
- `tools/vo_qwen.py`: tiap frasa dibuat 4 take, dinilai Whisper (small, id) terhadap teks, take terbaik dipakai. Frasa 0 ("Widget di layar…", seed 337) dan 3 ("hitung mundur…", seed 1374, napas 0,45 dtk di depan dipotong) dipilih ulang dengan Whisper medium. Lalu tempo 0,86 dan nada +1 semitone (rubberband, formant dijaga), EQ ringan, de-esser, kompresor → `vo/vo.wav` (48 kHz stereo, 32,1 dtk). Render ulang frasa tertentu: `ONLY=2,9 python tools/vo_qwen.py`.
- `tools/snap_words.py`: merapikan waktu kata di `vo/words.json` ke tepi suara. Array WD di `src/index.src.html` disalin dari file itu.
- Cek akhir pada `out_vo.mp4` (Whisper medium): hook terbaca persis "Widget di layar hape ku ini nggak aku download". "Claude" terbaca *cloud*, sesuai ucapan Indonesia.

## Dengan waktu (VO mulai di 0:00.45)

| Waktu | Di layar | Ucapan |
|---|---|---|
| 0:00.0 | HP 3D, home screen, widget gelap "Gajian · 25 Des · 9 hari lagi". Jari mengetuk widget (0:00.3) | |
| 0:00.5 | Kamera dorong ke widget | Widget di layar HP-ku ini |
| 0:02.5 | Kartu "Nggak ada di Play Store" dicap, dicoret merah | nggak aku download. |
| 0:03.6 | Percikan Claude terbang ke widget, pil "Dibuat Claude" (0:04.6) | Aku minta Claude bikinin. |
| 0:05.3 | Pita sapu → aplikasi Claude di HP, "Mau bikin apa hari ini?" | |
| 0:06.2 | Kursor "Kamu" mengetuk kolom ketik (0:07.7), kamera dorong ke kolom | Caranya, di aplikasi Claude, ketik: |
| 0:08.7 | Prompt diketik kata demi kata, kata kunci disorot oranye/hijau | "Bikinin widget home screen hitung mundur ke tanggal gajian tanggal 25, warna gelap, angka besar." |
| 0:15.9 | Kirim, gelembung pesan, "Siap! Ini widgetnya:" + kartu widget (Beta) | |
| 0:16.8 | Kotak izin, Allow diketuk (0:17.7) → "Diizinkan" | Terus ketuk Allow, |
| 0:18.0 | Pilihan ukuran 2×2 / 4×2, 4×2 diketuk (0:18.6) | pilih ukuran, |
| 0:19.0 | Tombol "Add to home screen" menyala, diketuk (0:19.7) | lalu Add to home screen. |
| 0:19.8 | Iris → home screen gelap, slot putus-putus berdenyut. Widget meluncur dari luar frame, menempel (0:20.4), cincin + guncang | |
| 0:20.5 | Kamera dorong masuk ke close-up widget. Gelembung "Ganti jadi hijau, ya" | Mau ganti warna? |
| 0:22.1 | Balasan "Siap, sudah hijau!" (0:22.6), widget berubah hijau + centang | Tinggal minta lagi di chat yang sama. |
| 0:24.0 | Whip-pan → widget hijau + "Beta", pil paket Free / Pro / Max / Ultra | Widget ini cuma bisa dibuat |
| 0:26.4 | Free dicoret, Pro/Max/Ultra menyala, cap "Fitur Pro" | di paket Pro ke atas. |
| 0:27.7 | Kartu PDF "Panduan Claude Pro · dari nol, tanpa bingung", baris centang | Kalau mau mulai pakai Claude Pro |
| 0:30.0 | Tanda tanya → centang hijau | tanpa bingung, |
| 0:30.7 | Tombol "Link di bio" (0:31.4), diketuk (0:32.2), kilau + percikan. Selesai 0:33.2 | ambil panduannya di link bio. |
