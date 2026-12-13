# PROGRESS
Status: Tahap 1 (setup) ✓ · Tahap 2 (audio) ✓ · Tahap 3 (index.html + Bimo) ✓ · Tahap 4 (render + cek) ✓ — out.mp4 SELESAI.
- Aset dipakai ulang dari `video-formula-prompt/`: whoosh, pop, keyboard, ding, stamp, musik, font Poppins; latar/widget/caption/render.mjs dari sana.
- Musik diregangkan 1,5% (atempo 0,985 → 35,54 dtk). render.mjs kini memuat semua SFX yang dipakai halaman (perlu untuk drain).
- VO (flow YWd2PDM5h8snLLAmyA8i, node KiZRaQBsRA8emnrNC2pi): Ezan, eleven_v4, id, 1 take, 34,77 dtk, 657 kredit; tidak diulang.
- SFX drain.mp3 (17 kredit). words.json: 79 kata (creative_transcribe_audio). Durasi = VO + 0,8 = 35,57 dtk.
- Bimo: `node build-bimo.mjs` → bimo.js. 16 pose dijadwal ikut mood VO (BPOSE), lip-sync 4 bentuk mulut, kedip, napas,
  gestur lengan/antena per pose, lompat antar posisi L/R/C tiap ganti adegan, bayangan lantai.
- Meteran KUOTA CLAUDE di layer HUD: bocor/turun tiap kebiasaan, berhenti saat solusi, terisi penuh di payoff (badge AWET).
- Cek: stills tiap adegan + 27 momen kunci (scan, gabung, kipas halaman, tempel, toggle "pas butuh", tap Follow, BESOK).
- Perbaikan: tombol Follow menimpa nama → tombol 176px; badge AWET dipindah ke bawah meteran.
- Render: `node render.mjs` (30 fps, H.264 yuv420p + AAC, −14 LUFS). `--stills`, `--at t1,t2` untuk cek cepat.
