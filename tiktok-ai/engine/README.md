# Mesin video TikTok "Tips AI" (BloxPrompt)

Video vertikal 1080x1920, 30 fps, motion grafik UI (chat AI, kartu, kursor klik), musik + efek suara disintesis sendiri (tanpa sampel, aman hak cipta). Tanpa suara narasi.

## Pakai
    pip install scipy            # sekali per mesin (playwright + chromium + ffmpeg sudah ada)
    node engine/render.mjs naskah.json out/01-judul.mp4            # ~3 menit per video
    node engine/render.mjs naskah.json /tmp/x.mp4 --stills 2,8,15  # cek gambar diam dulu

Keluaran: `<nama>.mp4` dan `<nama>_cover.jpg`.

## Format naskah (JSON)
`{"id","topic","bpm":90-110,"key":0-11,"seed":angka,"scenes":[...]}`. Durasi tiap adegan dihitung otomatis dari panjang teks (target total 30-40 detik). `**kata**` = sorotan kuning-oranye.

| type | field |
|---|---|
| hook | `tag` ("Tips AI #N"), `lines` (2 baris pendek), `sub` |
| chat | `label`, `verdict` ("good"/"bad"), `prompt` (diketik), `reply` (1-3 baris), `result` (lencana) |
| steps | `title`, `items:[{k,v}]` (maks 4) |
| compare | `title`, `badLabel`, `bad`, `goodLabel`, `good` |
| big | `pre`, `big` (pendek!), `size` (px, default 140), `post` |
| cta | `line`, `button` (default "Panduan PDF di bio"), `handle` (default @blooxprompt) |

Pola yang bagus: hook → masalah (chat bad / big) → solusi (steps / chat good) → bukti (compare) → cta.
