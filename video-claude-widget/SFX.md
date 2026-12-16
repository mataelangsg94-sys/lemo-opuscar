# SFX dan mix

Bunyinya sama dengan video pertama: 20 bunyi yang diekstrak dari video referensi. Detik asal, durasi, dan cara ekstraknya ada di [`../video-claude-projects/SFX.md`](../video-claude-projects/SFX.md). Bunyi dicampur sesuai waktu animasi: `sfx.mjs` membaca `window.__cues` di halaman.

| File | Isi |
|---|---|
| `out_vo.mp4` | **Hasil akhir**: video + VO + SFX (AAC, −14 LUFS, true peak −1,5 dBFS) |
| `out_sfx.mp4` | video + SFX saja |
| `out.mp4` | video tanpa suara |
| `mix.wav` | VO + SFX, 33,2 dtk, 48 kHz stereo, −14 LUFS |
| `voice.wav` | stem VO saja (mulai 0,45 dtk) |
| `sfx.wav` | stem SFX saja, puncak −3 dBFS |
| `sfx/cues.json` | 104 cue: waktu, bunyi, gain dB, laju putar, pan |

`mix.mjs`: VO di depan; SFX −6 dB lalu diredam otomatis saat VO bicara (sidechain); loudnorm dua lintasan ke −14 LUFS, true peak −1,5 dBFS. Opsi: `node mix.mjs --sfx-db -8 --lufs -14`. Tambah musik di editor ±18 dB di bawah VO.

| Bunyi | Dipakai di video ini |
|---|---|
| `blip` | 1× : 0.00 (pembuka) |
| `tap1`–`tap5` | 45× : ketikan prompt 8.6–15.6, pil paket 24.3–24.5 |
| `click1` | 5× : 0.34 (jari di widget), 7.68 (kolom ketik), 15.91 (kirim), 19.68 (Add to home screen), 32.21 (Link di bio) |
| `click2` | 3× : 2.69 (cap toko), 18.62 (ukuran 4×2), 20.44 (menempel) |
| `click3` | 2× : 17.73 (Allow), 20.42 ("click lock" widget menempel) |
| `impact_a` | 3× : 2.48 (cap "Nggak ada di Play Store"), 20.43 (menempel), 26.42 (cap "Fitur Pro") |
| `pop_bubble` | 10× : jari di widget, "Dibuat Claude", jawaban Claude, kotak izin, gelembung chat, kartu PDF, tanda tanya |
| `pop_plus` | 17× : kata kunci prompt, kartu widget, ukuran, tombol Add, centang, Beta, Max/Ultra, baris panduan, tombol |
| `chime_chip` | 2× : 26.43 (Pro menyala), 32.31 (Link di bio) |
| `ding_ok` | 3× : 18.03 (Diizinkan), 23.05 (widget jadi hijau), 30.42 (centang "tanpa bingung") |
| `sparkle` | 4× : 4.69, 16.57, 22.69, 32.26 |
| `whoosh_a` | 2× : 20.30 (widget terbang masuk), 24.18 (whip-pan) |
| `whoosh_b` | 2× : 2.38 (kartu toko), 19.98 (iris) |
| `whoosh_c` | 1× : 5.37 (pita sapu) |
| `whoosh_d` | 3× : 4.29 (percikan Claude), 15.97 (pesan terkirim), 27.77 (kartu panduan) |
| `whoosh_e` | 1× : 20.74 (kamera dorong ke widget) |
