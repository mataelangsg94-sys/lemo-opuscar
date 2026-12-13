# PROGRESS
Status: Tahap 1 (setup) ✓ · Tahap 2 (VO + SFX drain) BERIKUTNYA.
- Aset dipakai ulang dari `video-formula-prompt/`: whoosh, pop, keyboard, ding, musik (35,0 dtk), font Poppins, .gitignore; latar/widget/caption/render.mjs akan disalin dari sana.
- Maskot Bimo dari maskot-bimo.zip → `bimo/` (16 pose + 4 mulut + kedip, SVG berlapis). Rencana: Bimo jadi pembawa acara di semua adegan, pose ikut mood VO, mulut ikut kata, kedip, antena bergoyang.
- ref.mp4 = referensi gaya yang sama (tidak ada lampiran video baru). caption.txt ditulis.

Langkah berikut:
2. VO ElevenLabs (Ezan, eleven_v4, id, 1 take) → transcribe → words.json; SFX "drain" baru.
3. index.html: 6 adegan + meteran KUOTA CLAUDE + Bimo.
4. render.mjs → out.mp4 (−14 LUFS). 5. Cek frame/caption, kirim out.mp4.
