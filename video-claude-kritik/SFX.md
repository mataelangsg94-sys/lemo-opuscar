# SFX dan mix

Bunyinya sama dengan video pertama: 20 bunyi yang diekstrak dari video referensi. Detik asal, durasi, dan cara ekstraknya ada di [`../video-claude-projects/SFX.md`](../video-claude-projects/SFX.md). Bunyi dicampur sesuai waktu animasi: `sfx.mjs` membaca `window.__cues` di halaman.

| File | Isi |
|---|---|
| `out_vo.mp4` | **Hasil akhir**: video + VO + SFX (AAC 192 kbps, −14 LUFS, true peak −1,3 dBFS) |
| `out_sfx.mp4` | video + SFX saja |
| `out.mp4` | video tanpa suara |
| `mix.wav` | VO + SFX, 28,5 dtk, 48 kHz stereo, −14 LUFS |
| `voice.wav` | stem VO saja (mulai 0,1 dtk, durasi 28,5 dtk) |
| `sfx.wav` | stem SFX saja, puncak −3 dBFS |
| `sfx/cues.json` | 139 cue: waktu, bunyi, gain dB, laju putar, pan |

`mix.mjs`: VO di depan; SFX −6 dB lalu diredam otomatis saat VO bicara (sidechain: threshold 0,05, rasio 4, attack 10 ms, release 350 ms); loudnorm dua lintasan ke −14 LUFS, true peak −1,5 dBFS. Hasil ukur: SFX ±10–20 dB di bawah VO di tiap bagian. Opsi: `node mix.mjs --sfx-db -8 --lufs -14`. Tambah musik di editor ±18 dB di bawah VO.

| Bunyi | Dipakai di video ini |
|---|---|
| `blip` | 1× : 0.00 (pembuka) |
| `tap1`–`tap5` | 75× : ketikan prompt 10.1–24.4 (termasuk lingkaran 1–7) |
| `click1` | 3× : 9.56 (kolom ketik), 19.37 (kirim), 26.95 (Link di bio) |
| `click2` | 1× : 2.91 (segitiga peringatan) |
| `pop_bubble` | 10× : balasan Claude di hook, chip, kartu jawaban, nomor 2, kartu PDF, tombol |
| `pop_plus` | 28× : hati/jempol, chip, kata kunci prompt, baris alasan, lingkaran 3–7 terbang |
| `chime_chip` | 1× : 23.46 (nomor 2 menyala) |
| `ding_ok` | 3× : 8.30 (jarum di "Kritik jujur"), 21.86 ("Aman"), 27.00 (hadiah terbuka) |
| `sparkle` | 6× : 0.37, 8.35, 9.40, 19.79, 27.02, 27.45 |
| `whoosh_a` | 2× : 8.15 (jarum berayun), 22.67 (whip-pan) |
| `whoosh_b` | 2× : 2.78 (peringatan), 9.20 (iris) |
| `whoosh_c` | 1× : 3.87 (pita sapu) |
| `whoosh_d` | 3× : 3.95 (meteran), 21.44 (lencana), 25.21 (kartu PDF) |
| `whoosh_e` | 1× : 19.69 (zoom tembus) |
| `impact_a` | 2× : 2.90 (peringatan), 26.00 (GRATIS) |

Catatan: bunyi ini milik kreator video referensi. Untuk unggahan publik, pertimbangkan menggantinya dengan SFX bebas lisensi bernama sama di `sfx/` (48 kHz, 16-bit), lalu `node sfx.mjs && node mix.mjs`.
