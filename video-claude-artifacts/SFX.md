# SFX

Bunyinya sama dengan video pertama: 20 bunyi yang diekstrak dari video referensi. Detik asal, durasi, dan cara ekstraknya ada di [`../video-claude-projects/SFX.md`](../video-claude-projects/SFX.md) dan `../video-claude-projects/tools/extract_sfx.py`. Bunyi dicampur sesuai waktu animasi: `sfx.mjs` membaca `window.__cues` di halaman.

- `sfx.wav`: stem SFX saja, 30,0 dtk, 48 kHz stereo, puncak −3 dBFS. Taruh di bawah VO dan musik saat edit.
- `out_sfx.mp4`: video + SFX (AAC 192 kbps) untuk pratinjau atau unggah langsung. `out.mp4` tetap versi tanpa suara.
- `sfx/cues.json`: daftar 203 cue hasil mix: waktu, bunyi, gain dB, laju putar, pan.

Ulang mix setelah timing diubah: `node build.mjs && node sfx.mjs`.

| Bunyi | Dipakai di video ini |
|---|---|
| `blip` | 1× : 0.00 (pembuka) |
| `tap1`–`tap5` | 135× : 21 di hook (angka hasil + stopwatch), 62 ketikan prompt, 44 ketikan angka + slider, 8 lingkaran 1–7 |
| `click1` | 5× : 5.08 (kolom ketik), 12.06 (kirim), 13.60, 14.88, 28.40 (Link di bio) |
| `click2` | 3× : 3.29 (cap), 15.34, 16.52 (pegang slider) |
| `click3` | 1× : 14.25 |
| `pop_bubble` | 7× : 1.85, 12.42, 12.84, 18.68, 24.56, 25.34, 27.47 |
| `pop_plus` | 27× : baris kartu hook, kata kunci prompt, badge "Siap jual", isi kartu Artifacts, label nomor 5, baris PDF, tombol |
| `chime_chip` | 2× : 17.31 (Rp 60.000), 24.55 (nomor 5 menyala) |
| `ding_ok` | 4× : 2.78 (stopwatch), 15.99 (hasil keluar), 22.32 (Tokyo benar), 28.45 (hadiah terbuka) |
| `sparkle` | 5× : 4.22, 12.90, 19.32, 28.47, 28.95 |
| `whoosh_a` | 1× : 23.78 (whip-pan) |
| `whoosh_b` | 1× : 18.80 (iris) |
| `whoosh_c` | 1× : 4.07 (pita sapu) |
| `whoosh_d` | 6× : 3.08 (kartu kode), 13.28 (gulir), 20.20, 21.95, 22.80 (kartu), 25.40 (kartu PDF) |
| `whoosh_e` | 1× : 12.45 (zoom tembus) |
| `impact_a` | 3× : 3.28 (cap "tanpa coding"), 18.66 (pil Artifacts), 26.72 (GRATIS) |

Catatan:
- Audio referensi adalah musik dan SFX yang sudah tercampur. Bunyi panjang (`chime_chip`, `ding_ok`, `sparkle`) mungkin masih menyisakan sedikit musik.
- Bunyi ini milik kreator video referensi. Untuk unggahan publik, pertimbangkan menggantinya dengan SFX bebas lisensi bernama sama di `sfx/` (48 kHz, 16-bit), lalu jalankan `node sfx.mjs`.
