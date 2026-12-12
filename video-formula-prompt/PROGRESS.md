# PROGRESS
Status: Tahap 1 (setup) selesai · Tahap 2 (VO) TERTUNDA, menunggu akun ElevenLabs baru.
- BRIEF.md + ref.mp4 tersimpan. 6 frame referensi sudah dicek: cocok dengan spesifikasi gaya di BRIEF, jangan analisis ulang.
- VO gagal di akun ElevenLabs lama: kuota habis (sisa 8 kredit, VO butuh ±604). Pengguna memilih menyambungkan ulang konektor ElevenLabs dengan akun baru, BUKAN TTS cadangan.
- Flow lama ada di akun lama: buat flow baru. Node VO: creative_add_flow_node (tts, eleven_v4, voice_id HMNyu7lRACFo8FL3ukjz, model_parameters {"language_code":"id"}; output_format default sudah mp3_44100_128), lalu creative_run_flow_nodes generations_count 1. (creative_generate_speech tidak punya language_code.)
- Font: Poppins lewat `npm pack @fontsource/poppins` (registry npm bisa diakses); simpan woff2 di `fonts/`.
- Folder ini ada di repo lemo-opuscar, branch claude/fervent-johnson-01egyc.

Langkah berikut:
1. VO → `vo.mp3`; creative_transcribe_audio dari node VO → `words.json`.
2. SFX (whoosh, pop, klik keyboard, ding) + musik elektronik upbeat via ElevenLabs.
3. `index.html` (window.render(t), timeline dari words.json) + `render.mjs` (Playwright 30fps + ffmpeg).
4. Mix (musik 18–22 dB di bawah VO, −14 LUFS) → `out.mp4`; cek 1 frame per adegan; `caption.txt`.
