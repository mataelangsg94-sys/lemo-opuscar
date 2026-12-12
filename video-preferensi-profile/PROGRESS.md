# PROGRESS
Status: Tahap 1 (setup) ✓ · Tahap 2 (audio) ✓ · Tahap 3 (index.html) BERIKUTNYA.
- Pengguna minta pakai ulang aset video pertama (`video-formula-prompt/`): SFX + musik + font disalin ke audio/ dan fonts/; latar, widget, caption, render.mjs diadaptasi dari sana. ref.mp4 = referensi yang sama (frame sudah dicek di video pertama).
- VO baru (ElevenLabs, flow ICFOUQhLKqVPqI7oc1HY, node 7GBJKyNZ2VZmP9cZM0r7): Ezan, eleven_v4, id, 1 take, 29,65 dtk (−20,0 LUFS).
- words.json: 77 kata dari creative_transcribe_audio (tag mood dibuang). caption.txt ditulis.
- Durasi video = 29,65 + 0,8 = 30,45 dtk.

Langkah berikut:
3. index.html: 8 adegan sesuai BRIEF (kerangka dari video-formula-prompt/index.html).
4. render.mjs → out.mp4 (−14 LUFS, musik −20 dB di bawah VO).
5. Cek 1 frame/adegan + sinkron caption; kirim out.mp4.
