# BIMO: maskot pemandu video

Bimo adalah makhluk kecil berbentuk permen jeli yang ramah dan bersemangat. Ia memandu penonton: menyapa, menunjuk hal penting, ikut kaget, berpikir, dan merayakan bersama mereka.

## Kirim file yang mana ke AI?

| Mau dipakai di… | Kirim file ini |
|---|---|
| AI pembuat gambar/video (ChatGPT, Gemini, Kling, Runway, Pika, dan sejenisnya) | `bimo-lembar-karakter.png` sebagai gambar referensi, ditambah PNG pose yang diinginkan dari folder `png/`, lalu salin **prompt** di bawah |
| AI yang menulis kode atau animasi (Claude, ChatGPT dengan kode, Lottie, After Effects lewat skrip) | File dari folder `svg/` (berupa teks, jadi AI bisa langsung membaca dan menggerakkan setiap bagiannya) dan file ini |
| Editor video (CapCut, Canva, Premiere, After Effects, Alight Motion) | PNG dari folder `png/`: latarnya sudah transparan, tinggal tempel |
| Semua sekaligus | `maskot-bimo.zip` |

## Ciri yang tidak boleh berubah

- **Bentuk:** satu badan bulat-lonjong seperti permen jeli atau kacang. Kepala dan badan menyatu, tanpa leher. Kaki berupa dua sepatu kecil bulat, tangan berupa sarung tangan bulat tanpa garis jari yang rumit.
- **Antena:** satu batang tipis berwarna ungu tua dengan bola kuning di ujungnya, tumbuh dari puncak kepala dan sedikit melengkung ke kanan.
- **Syal:** pita toska melingkar tepat di bawah wajah, dengan simpul dan dua ujung kain di **sisi kanan gambar**.
- **Wajah:** dua mata besar putih berpupil ungu tua dengan dua titik kilau, alis tebal pendek, pipi merah muda, mulut sederhana.
- **Perut:** oval krem di bagian bawah badan.
- **Gaya:** vektor datar, garis luar ungu tua yang tebal dan rata, bayangan bulan sabit oranye tua di sisi kanan dan bawah, kilau putih kecil di kiri atas kepala. Tanpa tekstur, gradien realistis, atau gaya 3D.

| Bagian | Warna |
|---|---|
| Badan | `#FF8C42` |
| Bayangan badan | `#EE6A2C` |
| Perut | `#FFE2C4` |
| Syal & sepatu | `#1FB5A8` (ujung syal `#16958B`) |
| Bola antena | `#FFD23F` (merah `#E63946` saat marah) |
| Pipi | `#FF5E78` |
| Garis luar & pupil | `#2B2148` |

## Daftar pose

| No | File | Pose | Kapan dipakai |
|---|---|---|---|
| 01 | `bimo-01-senyum` | Senyum (diam) | Pose diam utama, pembuka atau penutup video |
| 02 | `bimo-02-melambai` | Melambai | "Halo!" atau "Sampai jumpa!" |
| 03 | `bimo-03-berpikir` | Berpikir, tangan di dagu | Mengajukan pertanyaan, jeda sebelum penjelasan |
| 04 | `bimo-04-terkejut` | Terkejut, kedua tangan terangkat | Fakta mengejutkan, angka besar |
| 05 | `bimo-05-marah` | Marah, tangan mengepal | Kesalahan umum, hal yang harus dihindari |
| 06 | `bimo-06-sedih` | Sedih, menangis | Masalah, kegagalan, kabar buruk |
| 07 | `bimo-07-menunjuk-kanan` | Menunjuk ke kanan | Mengarahkan penonton ke teks/gambar di kanan |
| 08 | `bimo-08-menunjuk-kiri` | Menunjuk ke kiri | Mengarahkan penonton ke teks/gambar di kiri |
| 09 | `bimo-09-menunjuk-atas` | Menunjuk ke atas | Menunjuk judul atau angka di atas |
| 10 | `bimo-10-jempol` | Jempol + kedip | Setuju, tips bagus, langkah berhasil |
| 11 | `bimo-11-presentasi` | Mempersilakan (telapak terbuka) | "Ini dia!": memperkenalkan produk, grafik, topik |
| 12 | `bimo-12-pinggang` | Tangan di pinggang | Percaya diri, kesimpulan |
| 13 | `bimo-13-bingung` | Bingung, mengangkat bahu | Mitos, pertanyaan umum, "Lho, kok bisa?" |
| 14 | `bimo-14-ide` | Dapat ide, antena menyala | Solusi, tips, "Nah, ini caranya!" |
| 15 | `bimo-15-gembira` | Gembira, kedua tangan ke atas | Berhasil, kabar baik, penutup yang meriah |
| 16 | `bimo-16-menjelaskan` | Menjelaskan sambil bicara | Narasi panjang |

Semua pose memakai kanvas yang sama (SVG 1000×1000, PNG 1024×1024) dengan kaki di posisi yang sama, jadi pose bisa diganti di tengah adegan tanpa Bimo "melompat". Untuk arah sebaliknya, cermin saja secara horizontal (flip).

## Animasi bicara & kedip

Lima bingkai ini badannya sama persis dengan pose 01. Hanya mulut atau matanya yang berganti:

| File | Dipakai saat suara… |
|---|---|
| `bimo-bicara-1-tutup` | diam, M, B, P |
| `bimo-bicara-2-a` | A |
| `bimo-bicara-3-e` | E, I, S, T |
| `bimo-bicara-4-o` | O, U, W |
| `bimo-kedip` | kedip singkat setiap 2 sampai 4 detik (tahan 2 sampai 3 frame) |

Cara gampangnya: selama narasi, ganti-ganti antara `bicara-2-a`, `bicara-3-e`, dan `bicara-1-tutup` kira-kira tiap 3 sampai 4 frame (pada 30 fps).

## Lapisan di dalam SVG (untuk animasi lewat kode)

Setiap SVG punya grup dengan `id` berikut, dari belakang ke depan:

`kaki` → `tubuh` (berisi `lengan-belakang`, `antena`, `badan`, `syal`, `wajah`, `lengan-depan`) → `efek`

Di dalam `wajah` ada `pipi`, `mata` (`mata-kiri`, `mata-kanan`), `alis`, dan `mulut`. Jadi AI bisa, misalnya, menggoyangkan `antena`, mengayunkan `lengan-belakang`, atau menukar isi `mulut` dari file lain. Titik tumpu untuk memiringkan badan ada di (500, 900), di antara kedua kaki. Grup `efek` (tanda tanya, kilau, air mata, dan sejenisnya) boleh dihapus kalau tidak diperlukan.

## Prompt untuk AI pembuat gambar/video

Lampirkan `bimo-lembar-karakter.png`, lalu tulis:

**Bahasa Indonesia**
> Gunakan karakter dari gambar referensi ini: Bimo, maskot kartun vektor datar. Badan bulat-lonjong seperti permen jeli berwarna oranye (#FF8C42) tanpa leher, perut oval krem, garis luar ungu tua tebal, satu antena tipis dengan bola kuning di ujung, syal toska dengan simpul di sisi kanan gambar, sepatu kecil toska, tangan bulat seperti sarung tangan, mata besar putih berpupil ungu tua, pipi merah muda. Pertahankan bentuk, warna, dan proporsi persis seperti referensi. Adegan: [tulis adegannya, misalnya "Bimo menunjuk ke grafik di sebelah kanan sambil tersenyum"].

**English** (biasanya lebih akurat untuk AI video)
> Use the character from the reference image: Bimo, a flat vector cartoon mascot. Rounded jelly-bean shaped orange body (#FF8C42) with no neck, cream oval belly, thick dark-purple outline, one thin antenna with a yellow ball on top, teal scarf with a knot on the right side of the image, small teal shoes, round mitten hands, big white eyes with dark-purple pupils, pink cheeks. Keep the exact shape, colors and proportions of the reference. Scene: [describe the scene, e.g. "Bimo points at a chart on the right and smiles"].

## Menambah pose baru

Folder `sumber/` berisi skrip yang menggambar Bimo (`buat_maskot.py`). Kirim folder itu ke AI yang bisa menjalankan kode, lalu minta misalnya: "tambahkan pose Bimo memegang kaca pembesar". Pose baru akan otomatis cocok gaya, ukuran, dan posisinya dengan pose yang sudah ada.

```
python3 sumber/buat_maskot.py svg daftar-pose.json   # SVG + daftar pose
node sumber/render_png.js svg png 1024               # PNG transparan (butuh Playwright)
node sumber/buat_lembar.js .                         # lembar karakter
```
