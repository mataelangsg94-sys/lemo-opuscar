# Naskah voiceover · "Claude terlalu baik sama kamu" (kritik jujur, trik 2 dari 7) · 28,5 detik

VO sudah jadi dan sudah ada di video: `out_vo.mp4`. Suaranya ElevenLabs **Ezan - Natural**. Teks di bawah sama dengan caption di layar.

## Siap salin

```
Claude terlalu baik sama kamu. Dan itu bahaya.
AI cenderung setuju sama idemu. Padahal yang kamu butuhin kritik jujur.
Coba ini:
"Ini rencanaku: [ide jualanmu]. Bayangkan 6 bulan lagi rencana ini gagal total. Tulis 5 alasan paling mungkin kenapa gagal, dan cara mencegahnya."
Sekarang kamu tahu titik lemahnya, sebelum keluar duit.
Ini trik nomor 2. Masih ada 5 lagi, PDF-nya gratis di bio.
```

Emoji 🎁 tidak diucapkan. Di layar, emoji itu digambar sebagai ikon hadiah SVG yang tutupnya terbuka di 0:27.0.

## Prompt yang dikirim ke ElevenLabs

Voice `HMNyu7lRACFo8FL3ukjz` (Ezan - Natural, pria, Indonesia), model `eleven_v4`, flow https://elevenlabs.io/app/flows/48Jrlvi5fnaDdEcddHAR. Tag dalam kurung siku mengatur nada dan tidak diucapkan. `/klɔːd/` memaksa "Claude" dibaca *klod*, bukan *klau-de*. "[ide jualanmu]" ditulis tanpa kurung supaya dibaca biasa.

```
[serious] /klɔːd/ terlalu baik sama kamu. Dan itu BAHAYA.
[curious] AI cenderung setuju sama idemu. Padahal yang kamu butuhin… kritik jujur.
[excited] Coba ini:
[confidently] Ini rencanaku: ide jualanmu. Bayangkan 6 bulan lagi rencana ini gagal total. Tulis 5 alasan paling mungkin kenapa gagal, dan cara mencegahnya.
[warmly] Sekarang kamu tahu titik lemahnya, sebelum keluar duit.
[excited] Ini trik nomor 2. Masih ada 5 lagi, PDF-nya gratis di bio.
```

Dua take (451 kredit per take): take 1 26,56 dtk, take 2 26,72 dtk. **Dipakai take 2**: jeda setelah "kamu." dan sebelum "Ini trik nomor 2" lebih jelas, sehingga potongan adegan jatuh di jeda. Keduanya ada di `vo/take1.mp3` dan `vo/take2.mp3`. Dicek dengan Whisper lokal: semua kata terbaca benar, angka diucapkan dalam bahasa Indonesia ("enam bulan", "lima alasan", "nomor dua").

## Dengan waktu (VO mulai di 0:00.1)

| Waktu | Di layar | Ucapan |
|---|---|---|
| 0:00.0 | Layar gelap, chat Claude: "Rencanaku: jualan kue kering online, modal Rp 10 juta." Balasan "Ide yang luar biasa!", "Pasti laku keras!", "Setuju 100%!" + hati dan jempol | Claude terlalu baik sama kamu. |
| 0:02.0 | Segitiga peringatan menghantam, chat jadi abu-abu | Dan itu bahaya. |
| 0:03.9 | Pita sapu, meteran "Respons AI ke idemu", chip "Betul!", "Setuju!", "Ide bagus!" | AI cenderung setuju sama idemu. |
| 0:06.1 | Chip jadi abu-abu | Padahal yang kamu butuhin… |
| 0:08.0 | Jarum berayun ke "Kritik jujur" (hijau) | kritik jujur. |
| 0:09.1 | Iris, layar chat Claude "Apa rencanamu hari ini?", klik kolom ketik | Coba ini: |
| 0:10.1 | Prompt diketik mengikuti ucapan, chip "ide jualanmu" | "Ini rencanaku: ide jualanmu. |
| 0:12.1 | "6 bulan lagi" menyala oranye | Bayangkan 6 bulan lagi |
| 0:13.6 | "gagal total" | rencana ini gagal total. |
| 0:15.3 | "5 alasan" | Tulis 5 alasan paling mungkin |
| 0:16.9 | | kenapa gagal, |
| 0:17.9 | "cara mencegahnya" hijau, klik kirim (0:19.4) | dan cara mencegahnya." |
| 0:19.3 | Zoom tembus + kilat, kartu "5 alasan rencanamu bisa gagal", tiap alasan dengan "Cegah:" | Sekarang kamu tahu titik lemahnya, |
| 0:21.4 | Lencana "Modal Rp 10 juta" → "Aman" | sebelum keluar duit. |
| 0:22.6 | Whip-pan, layar gelap, lingkaran 1–7, nomor 2 menyala "Kritik jujur" | Ini trik nomor 2. |
| 0:23.9 | Nomor 3–7 memantul | Masih ada 5 lagi, |
| 0:25.1 | Kartu PDF "7 Trik Claude", cap GRATIS (0:26.0) | PDF-nya gratis |
| 0:26.2 | Tombol "Link di bio", klik, hadiah terbuka + konfeti (0:27.0) | di bio. |

## Kalau mau rekam ulang sendiri

- Pelafalan: "Claude" = *klod*, "AI" = *e-ai* atau *a-i*, "PDF" = *pe-de-ef*. Angka diucapkan: "enam bulan", "lima alasan", "nomor dua".
- Tekankan: **bahaya**, **setuju**, **kritik jujur**, **gagal total**, **titik lemahnya**, **keluar duit**, **gratis**.
- Bagian prompt dibaca seperti membacakan pesan: lebih rapi, sedikit lebih datar. Tempo ±2,4 kata/detik.
- Caption mengikuti waktu kata di `vo/words.json`. VO baru: ganti `vo/vo.wav`, perbarui array `WD` di `src/index.src.html` (atau geser klip di editor), lalu `node build.mjs && node render.mjs && node sfx.mjs && node mix.mjs`.

## Caption postingan (opsional)

```
AI suka setuju sama semua idemu. Minta Claude bayangin rencanamu gagal 6 bulan lagi, biar kelihatan titik lemahnya sebelum keluar duit. Ini trik 2 dari 7, sisanya ada di PDF gratis. Link di bio 🎁
#claude #claudeai #tipsai #jualanonline #bisnisonline
```
