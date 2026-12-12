# PROGRESS
Status: SELESAI · semua tahap ✓ · out.mp4 terkirim ke pengguna.
- Audio (ElevenLabs akun baru, flow ICFOUQhLKqVPqI7oc1HY): audio/vo.mp3 (Ezan, eleven_v4, id, 1 take, 33,07 dtk), words.json (75 kata), SFX whoosh/pop/keyboard/ding/stamp, music.mp3.
- index.html: 7 adegan, semua gerak dari window.render(t); timeline dari words.js (dibuat render.mjs dari words.json). Buka biasa = autoplay, klik = dengan suara.
- render.mjs: words.js → mix audio (musik −20 dB di bawah VO, −14 LUFS, limiter) → 3 worker Playwright 30fps → out.mp4.
- out.mp4: 1080×1920, H.264 High yuv420p, AAC 48k, 33,87 dtk (VO+0,8), −14,0 LUFS, puncak −1,4 dBFS.
- Cek: check/scene1–7.jpg (frame tengah tiap adegan dari out.mp4); 75/75 kata caption sinkron, x 158–922 (zona kanan 140px kosong), y 1384–1501.
- Catatan: meteran adegan 5 berakhir di 26 kata (jumlah kata sebenarnya di prompt contoh), bukan 31 seperti di brief.
- Render ulang: `node render.mjs` (±1,5 menit). Frame tertentu: `node render.mjs --at 5.5,12`.
