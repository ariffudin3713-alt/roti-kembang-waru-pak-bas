# Roti Kembang Waru Pak Bas — Landing Page UMKM Pusaka Kotagede

> Karya Kompetisi **VibeIT 2026: Vibe Coding Landing Page UMKM** — Informatics Expo Universitas Islam Indonesia (UII) Yogyakarta.
>
> **Live Website**: [https://roti-kembang-waru-pak-bas.vercel.app](https://roti-kembang-waru-pak-bas.vercel.app)
> **Repositori GitHub**: [https://github.com/ariffudin3713-alt/roti-kembang-waru-pak-bas](https://github.com/ariffudin3713-alt/roti-kembang-waru-pak-bas)

Landing page interaktif untuk **Roti Kembang Waru Pak Bas** (dikelola oleh **Pak Basiran Basis Hargito** dan **Bu Gidah** sejak **1983**), salah satu UMKM kuliner tradisional legendaris warisan Kerajaan Mataram Islam di **Kampung Bumen KG III/452, RT 23 / RW 06, Kelurahan Purbayan, Kotagede, Yogyakarta**.

---

## 1. Latar Belakang & Masalah Nyata UMKM (Kesesuaian Tema & Ide)

Roti Kembang Waru Pak Bas memiliki kekayaan cerita budaya dan cita rasa autentik karena masih dipanggang menggunakan **oven plat besi buatan tangan dengan bara arang kayu di bagian bawah dan atas**. Namun, sebagai usaha rumahan tradisional di kawasan cagar budaya Kotagede, UMKM ini menghadapi tiga tantangan nyata:

1. **Lokasi di Dalam Lorong Kampung Sempit**: Rumah produksi berada di dalam gang Kampung Bumen yang hanya dapat diakses sepeda motor atau berjalan kaki, sehingga wisatawan beroda empat kerap kebingungan mencari kantong parkir dan arah masuk gang.
2. **Kapasitas Panggang Arang Terbatas**: Karena dipanggang bertahap secara tradisional, pembeli rombongan atau pemesan acara hajatan/kenduri berisiko kehabisan stok apabila datang tanpa pemesanan terjadwal (*pre-order*).
3. **Warisan Filosofi Lisan yang Belum Terdokumentasi Digital**: Bentuk roti berkelopak delapan menyimpan falsafah kepemimpinan Jawa ***Asta Brata*** yang selama ini hanya bisa didengar secara lisan saat berbincang langsung dengan Pak Bas di dapurnya.

Website ini dirancang bukan sekadar brosur profil statis, melainkan **jembatan transaksi dan pelestarian budaya** yang menjawab ketiga masalah tersebut secara langsung.

---

## 2. Fitur Unggulan & Inovasi Produk

### A. Eksplorasi Interaktif 8 Kelopak *Asta Brata* (`#filosofi`)
- Diagram kelopak bunga waru berbasis geometri SVG interaktif yang mengelilingi visual Roti Kembang Waru delapan sisi.
- Pengunjung disambut animasi delapan kelopak yang berputar otomatis secara halus sejak halaman dibuka (*Bumi, Air, Angin, Api, Matahari, Bulan, Bintang, Langit*), jeda otomatis saat kursor diarahkan untuk membaca, serta tetap dapat memilih kelopak mana saja secara langsung melalui roda roti, daftar unsur, atau panah navigasi.
- Mendukung navigasi penuh menggunakan papan ketik (`Tab`, `Enter`, `Space`) dan atribut aksesibilitas ARIA (`role="tablist"`, `aria-live="polite"`).

### B. Meja Pesan Langsung, Shortcut Melayang, & Hubungi Penjual (`#pesan`)
- **Tombol Shortcut Pesan Menggambang**: Mengikuti ke mana pun halaman digeser (*scroll*) lengkap dengan penghitung jumlah roti aktif secara *real-time*, otomatis merunduk saat pengunjung sudah tiba di formulir `#pesan` agar tidak menghalangi tombol kirim, serta otomatis membalik kontras warna di atas *footer* emas.
- **Navigasi Shortcut Melayang Tanpa Latar**: Tautan pintas bagian melayang bersih tanpa kotak latar di bagian atas layar, lengkap dengan penanda bagian aktif (*scrollspy*) dan panel lompat cepat 2 kolom di ponsel.
- **Daftar Paket Nyata**: Mulai dari *Satuan Hangat Tungku* (`Rp2.500`), *Kotak Oleh-Oleh Isi 10* (`Rp25.000`), *Besek Bambu Tradisi Isi 16* (`Rp45.000`), hingga *Paket Kenduri 50 Buah* dan *Paket Hajatan Adat 100 Buah*.
- **Kalkulator Pre-Order Otomatis**: Menghitung total jumlah buah roti, estimasi biaya dalam Rupiah, **rekomendasi waktu pemesanan** berdasarkan kapasitas tungku arang (pesan hari ini, H-1, atau H-2), serta **estimasi tanggal batas ketahanan alami di suhu ruang** (5–7 hari tanpa pengawet sejak tanggal ambil).
- **Integrasi Langsung ke Penjual**:
  - **Hubungi via WhatsApp**: Menghasilkan format pesan pemesanan berbahasa santun secara otomatis dan membuka tautan `wa.me` langsung ke nomor WhatsApp resmi penjual (`+62 896-3740-0650`).
  - **Salin & DM Instagram Resmi**: Menyalin rincian pesanan ke *clipboard* dalam satu klik lalu mengarahkan pembeli langsung ke akun resmi [`@rotikembangwaru_pakbas`](https://www.instagram.com/rotikembangwaru_pakbas/).

### C. Panduan Rute "Blusukan Gang Bumen" & Status Dapur WIB (`#cerita` & `#rute`)
- **Pemilih Moda Kedatangan Interaktif**: Panduan rute spesifik dari patokan **Pasar Legi Kotagede** berdasarkan kendaraan pengunjung (**Bawa Mobil**, **Naik Motor**, atau **Jalan Kaki**) lengkap dengan skema peta lorong menuju `KG III/452` dan tautan langsung Google Maps.
- **Indikator Jam Dapur Waktu Nyata (WIB)**: Membaca zona waktu `Asia/Jakarta` secara langsung untuk menampilkan apakah dapur sedang berada pada jam buka (`08.00–20.00 WIB`), jam panggang hangat aktif (`11.00–17.00 WIB`), atau jam istirahat.

---

## 3. Sistem Desain & UI/UX

- **Palet Warna**:
  - Cream (`#F7F3EA` dan `#EFE9DC`) sebagai dasar, merah marun (`#6E1511`) untuk judul dan tautan. Tombol tekan, bagian Tungku Arang, dan footer bertekstur kayu mahoni (serat dari SVG di CSS, tanpa file gambar). Emas (`#C8962E`) hanya dipakai di penghitung pesanan, titik status buka, dan percikan bara.
  - Rasio kontras teks utama terhadap latar cream **15,2 : 1** (melampaui WCAG AAA).
- **Bentuk**: Sudut siku dan garis tipis, sehingga satu-satunya bentuk lengkung yang menonjol adalah roda delapan kelopak.
- **Tipografi**: **Gambarino** untuk judul dan **General Sans** untuk teks, dalam skala 5 ukuran dengan angka sejajar (`tabular-nums`) pada harga, jam buka, dan ringkasan pesanan.
- **Responsif & Tampilan Khusus Mobile per Bagian**: Tata letak beradaptasi penuh pada layar desktop (`1440px`), tablet (`768px`), dan ponsel (`390px`) — di mana pada layar ponsel setiap topik dirancang khusus agar ringkas per layar (roda *Asta Brata* menyatu dengan kartu makna, *tab* interaktif *Adon / Bakar / Kemas* di bagian Dapur, serta daftar menu yang sekaligus menjadi pengatur jumlah pesanan), dilengkapi `skip-link`, fokus keyboard jelas, dan dukungan `prefers-reduced-motion`.

---

## 4. Implementasi Vibe Coding (Pemanfaatan AI dalam Pengembangan)

Proyek ini dikembangkan dengan pendekatan **Vibe Coding**, di mana AI dimanfaatkan secara terarah sebagai mitra riset, perancang sistem visual, pengembang kode interaktif, dan penguji kualitas:

1. **Riset Konteks & Validasi Fakta UMKM**: Mengumpulkan dan memverifikasi sejarah Roti Kembang Waru Pak Bas (berdiri 1983 di Kampung Bumen, teknik oven arang atas-bawah, daya tahan 5–7 hari, dan filosofi 8 kelopak *Asta Brata*) agar seluruh informasi akurat dan tidak menyesatkan.
2. **Eksplorasi Art Direction Anti-Template**: Menentukan komposisi halaman editorial berbasis fotografi penuh (*The place carries it*) tanpa elemen klise generator web, sehingga identitas budaya lokal Kotagede tampil menonjol.
3. **Pembuatan Visual Produk & Kurasi Arsip Terbuka**: Menghasilkan ilustrasi fotografi produk Roti Kembang Waru berkelopak delapan yang konsisten secara pencahayaan, dipadukan dengan foto-foto cagar budaya Kotagede berlisensi terbuka dari Wikimedia Commons.
4. **Rekayasa Geometri & Pemecahan Masalah Teknis**:
   - Menyusun fungsi trigonometri kurva Bézier pada `app.js` untuk menggambar 8 kelopak *Asta Brata* interaktif secara presisi di sekeliling foto roti.
   - Membangun logika kalkulator *pre-order* tanpa *backend* yang langsung menjembatani keterbatasan kanal digital UMKM tradisional melalui WhatsApp dan Instagram DM.
   - Menjalankan inspeksi otomatis pada browser nyata di resolusi `1440px`, `768px`, dan `390px` untuk mendeteksi serta memperbaiki tumpang-tindih teks, panjang baris bacaan, dan keterbacaan kontras.

---

## 5. Cara Menjalankan Proyek

Proyek dibangun menggunakan **HTML5, CSS3, dan Vanilla JavaScript** murni tanpa ketergantungan *build tool* eksternal sehingga sangat ringan, cepat, dan siap di-deploy langsung ke **GitHub Pages**, **Vercel**, atau **Netlify**.

1. Clone repositori ini:
   ```bash
   git clone https://github.com/ariffudin3713-alt/roti-kembang-waru-pak-bas.git
   cd roti-kembang-waru-pak-bas
   ```
2. Buka langsung file `index.html` di peramban modern, atau jalankan peladen statis lokal:
   ```bash
   npx serve .
   ```
3. **Mengubah Nomor WhatsApp Tujuan**:
   - Ubah konstanta `WA_NUMBER` pada `app.js` (format internasional tanpa `+`, saat ini `6289637400650`).
   - Perbarui pula tautan `wa.me/6289637400650` dan label nomor yang tampil di `index.html` serta `ftLinkWa` di `app.js`.

---

## 6. Struktur File

```text
.
├── index.html          # Struktur semantik halaman & seluruh konten UMKM
├── styles.css          # Token desain, tata letak responsif 12-kolom, & animasi hero
├── app.js              # Logika 8 kelopak Asta Brata, kalkulator WA/IG, rute, & jam WIB
├── README.md           # Dokumentasi proyek & implementasi Vibe Coding
└── assets/
    ├── favicon.svg     # Ikon delapan kelopak Kembang Waru
    ├── credits.json    # Catatan lisensi dan sumber foto arsip terbuka
    ├── roti-hero.jpg   # Visual produk Roti Kembang Waru & cetakan besi 8 kelopak
    ├── roti-octofoil.jpg
    ├── dapur-arang.jpg
    ├── besek-oleh-oleh.jpg
    └── *.jpg           # Foto kawasan pusaka Kotagede (Wikimedia Commons)
```

---

## 7. Hak Cipta, Lisensi, & Atribusi Materi Pihak Ketiga

Sesuai ketentuan E-Guidebook VibeIT 2026 terkait penggunaan materi pihak ketiga:

- **Tipografi**: [Gambarino](https://www.fontshare.com/fonts/gambarino) dan [General Sans](https://www.fontshare.com/fonts/general-sans) oleh Indian Type Foundry, disajikan lewat Fontshare.
- **Fotografi Kawasan Kotagede (Wikimedia Commons)**:
  1. [“Pintu depan Pasar Legi Kotagede”](https://commons.wikimedia.org/w/index.php?curid=165316270) oleh **Meniirtjakarintan** — Lisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  2. [“Masjid Gedhe Mataram Kotagede”](https://commons.wikimedia.org/wiki/Special:Redirect/page/110488559) oleh **Arry gunawan** — Lisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  3. [“KITLV A642 - Poort van de begraafplaats te Kotagede bij Jogjakarta, KITLV 54354”](https://commons.wikimedia.org/w/index.php?curid=103508592) oleh **Foto Zindler (Jogjakarta)** — Lisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  4. [“Kawasan Roemah Indisch Kotagede Yogyakarta”](https://commons.wikimedia.org/wiki/File:Kawasan_Roemah_Indisch_Kotagede_Yogyakarta.jpg) oleh **Aqilla Rahmi** — Lisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  5. [“Gapura Masjid Agung Kotagede”](https://commons.wikimedia.org/w/index.php?curid=81357497) oleh **Fandy Aprianto Rohman** — Lisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- **Visual Fotografi Produk & Dapur (`roti-hero.jpg`, `roti-octofoil.jpg`, `dapur-arang.jpg`, `besek-oleh-oleh.jpg`)**: Dibuat khusus menggunakan AI generatif untuk keperluan representasi visual karya kompetisi VibeIT 2026 dan dapat diganti sewaktu-waktu dengan foto dokumentasi lapangan terbaru dari `@rotikembangwaru_pakbas`.
