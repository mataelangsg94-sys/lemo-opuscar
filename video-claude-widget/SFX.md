# SFX dan mix

Bunyinya sama dengan video pertama: 20 bunyi yang diekstrak dari video referensi. Detik asal, durasi, dan cara ekstraknya ada di [`../video-claude-projects/SFX.md`](../video-claude-projects/SFX.md). Bunyi dicampur sesuai waktu animasi: `sfx.mjs` membaca `window.__cues` di halaman.

| File | Isi |
|---|---|
| `out_vo.mp4` | **Hasil akhir**: video + VO + SFX (AAC, −14 LUFS, true peak −2,2 dBFS) |
| `out_sfx.mp4` | video + SFX saja |
| `out.mp4` | video tanpa suara |
| `mix.wav` | VO + SFX, 29,3 dtk, 48 kHz stereo, −14 LUFS |
| `voice.wav` | stem VO saja (VO pengguna, diputar mulai 0,35 dtk) |
| `sfx.wav` | stem SFX saja, puncak −3 dBFS |
| `sfx/cues.json` | 104 cue: waktu, bunyi, gain dB, laju putar, pan |

`mix.mjs`: VO di depan; SFX −6 dB lalu diredam otomatis saat VO bicara (sidechain); loudnorm dua lintasan ke −14 LUFS, true peak −1,5 dBFS. Opsi: `node mix.mjs --sfx-db -8 --lufs -14`. Tambah musik di editor ±18 dB di bawah VO.

| Bunyi | Dipakai di video ini |
|---|---|
| `blip` | 1× : 0.00 (pembuka) |
| `tap1`–`tap5` | 45× : ketikan prompt 7.2–12.9, pil paket 20.8–21.0 |
| `click1` | 5× : 0.34 (jari di widget), 6.63 (kolom ketik), 13.19 (kirim), 16.45 (Add to home screen), 28.25 (Link di bio) |
| `click2` | 3× : 2.18 (cap toko), 15.39 (ukuran 4×2), 17.21 (menempel) |
| `click3` | 2× : 14.31 (Allow), 17.19 ("click lock" widget menempel) |
| `impact_a` | 3× : 1.97 (cap "Nggak ada di Play Store"), 17.20 (menempel), 22.89 (cap "Fitur Pro") |
| `pop_bubble` | 10× : jari di widget, "Dibuat Claude", jawaban Claude, kotak izin, gelembung chat, kartu PDF, tanda tanya |
| `pop_plus` | 17× : kata kunci prompt, kartu widget, ukuran, tombol Add, centang, Beta, Max/Ultra, baris panduan, tombol |
| `chime_chip` | 2× : 22.90 (Pro menyala), 28.35 (Link di bio) |
| `ding_ok` | 3× : 14.61 (Diizinkan), 19.85 (widget jadi hijau), 26.05 (centang "tanpa bingung") |
| `sparkle` | 4× : 3.91, 13.70, 19.49, 28.30 |
| `whoosh_a` | 2× : 17.07 (widget terbang masuk), 20.66 (whip-pan) |
| `whoosh_b` | 2× : 1.87 (kartu toko), 16.75 (iris) |
| `whoosh_c` | 1× : 4.56 (pita sapu) |
| `whoosh_d` | 3× : 3.51 (percikan Claude), 13.25 (pesan terkirim), 23.99 (kartu panduan) |
| `whoosh_e` | 1× : 17.51 (kamera dorong ke widget) |
