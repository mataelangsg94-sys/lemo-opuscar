# PROGRESS
Status: Tahap 1 (setup) ✓ · Tahap 2 (audio) ✓ · Tahap 3 (index.html + Bimo) BERIKUTNYA.
- Aset dipakai ulang dari `video-formula-prompt/`: whoosh, pop, keyboard, ding, musik, font Poppins; latar/widget/caption/render.mjs disalin dari sana.
- Musik diregangkan 1,5% (atempo 0,985 → 35,54 dtk) supaya menutup durasi video.
- VO (ElevenLabs flow YWd2PDM5h8snLLAmyA8i, node KiZRaQBsRA8emnrNC2pi): Ezan, eleven_v4, id, 1 take, 34,77 dtk, −19,2 LUFS, 657 kredit. Tidak diulang (pembawaan sudah bersemangat).
- SFX baru audio/drain.mp3 (0,52 dtk, 17 kredit). words.json: 79 kata dari creative_transcribe_audio (tag mood dibuang).
- Durasi video = 34,77 + 0,8 = 35,57 dtk.
- Maskot: `bimo/` (16 pose + 4 mulut + kedip); `node build-bimo.mjs` → bimo.js (dimuat index.html).
- Rencana: Bimo pembawa acara di semua adegan; pose ikut mood VO, mulut ikut kata, kedip, antena & lengan bergerak.

Langkah berikut:
3. index.html: 6 adegan + meteran KUOTA CLAUDE + Bimo. 4. render.mjs → out.mp4 (−14 LUFS). 5. Cek frame/caption, kirim out.mp4.
