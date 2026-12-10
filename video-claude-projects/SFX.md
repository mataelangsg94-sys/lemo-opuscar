# SFX

Semua bunyi diambil dari video referensi (`tools/extract_sfx.py`). Lalu dicampur sesuai waktu animasi (`sfx.mjs` membaca `window.__cues` di halaman).

- `sfx.wav`: stem SFX saja, 30,0 dtk, 48 kHz stereo, puncak −3 dBFS. Taruh di bawah VO dan musik saat edit.
- `out_sfx.mp4`: video + SFX (AAC 192 kbps) untuk pratinjau atau unggah langsung. `out.mp4` tetap versi tanpa suara.
- `sfx/cues.json`: daftar 148 cue hasil mix: waktu, bunyi, gain dB, laju putar, pan.

Ulang mix setelah timing diubah: `node build.mjs && node sfx.mjs`. Ekstrak ulang bunyi: `python3 tools/extract_sfx.py <video-referensi.mp4>` (butuh numpy, scipy, soundfile).

| Bunyi | Detik di referensi | Durasi | Asal di referensi | Dipakai di video ini |
|---|---|---|---|---|
| `blip` | 0.00 | 0.30 | bunyi "mata" muncul di detik awal (musik belum masuk) | 1× : 0.00 |
| `tap1`–`tap5` | 4.09–4.77 | 0.07 | ketukan keyboard saat mengetik "Labs Studio" | 87× : jatuhnya chip, penghitung, semua ketikan |
| `click1` | 18.47 | 0.11 | klik mouse di menu ekspor | 3× : 8.98, 12.32, 27.85 |
| `click2` | 12.87 | 0.11 | klik mouse pada pil "Konten Kreator" | 6× : 0.95, 1.65, 2.35, 24.16, 24.28, 24.40 |
| `click3` | 12.08 | 0.11 | klik mouse pada pil "Motion Designer" | 1× : 10.00 |
| `pop_bubble` | 25.35 | 0.29 | balon chat muncul | 8× : 4.50, 4.70, 10.06, 20.26, 21.21, 22.16, 25.64, 27.07 |
| `pop_plus` | 21.98 | 0.28 | angka "+40" muncul | 10× : label seret, tag, baris file, tombol Follow |
| `chime_chip` | 6.16 | 0.79 | chip muncul + denting | 6× : 3.10, 4.72, 16.31, 17.29, 18.29, 22.45 |
| `ding_ok` | 21.10 | 0.85 | centang hijau "Berhasil" | 3× : 6.50, 12.42, 27.91 |
| `sparkle` | 26.82 | 0.78 | logo muncul berkilau | 6× : 6.55, 19.80, 20.75, 21.70, 27.93, 28.97 |
| `whoosh_a` | 2.45 | 0.60 | transisi kilat putih | 3× : 3.08, 12.72, 27.00 (whip-pan) |
| `whoosh_b` | 5.20 | 0.55 | zoom menembus search bar | 2× : 3.98, 19.05 (iris) |
| `whoosh_c` | 10.00 | 0.65 | sapuan pita | 3× : 9.42, 15.30, 23.97 (pita sapu) |
| `whoosh_d` | 22.60 | 0.65 | awan menyapu | 5× : 13.62, 19.62, 20.57, 21.52, 28.30 |
| `whoosh_e` | 15.10 | 0.80 | terowongan kotak berputar | 1× : 7.95 (zoom-through) |
| `impact_a` | 17.82 | 0.48 | judul menghantam | 3× : 4.03, 19.02, 25.62 ("Pisahin!") |

Catatan:
- Audio referensi adalah musik dan SFX yang sudah tercampur. Setiap bunyi dipisahkan dengan spectral subtraction, high-pass, dan gerbang envelope. Bisa saja masih tersisa sedikit musik, terutama pada bunyi panjang (`chime_chip`, `ding_ok`, `sparkle`).
- Hentakan judul di 1,25 dtk tidak dipakai, karena jatuh di ketukan pertama musik dan bass-nya tak bisa dipisah.
- Bunyi ini milik kreator video referensi. Untuk unggahan publik, pertimbangkan menggantinya dengan SFX bebas lisensi bernama sama di `sfx/` (48 kHz, 16-bit), lalu jalankan `node sfx.mjs`.
