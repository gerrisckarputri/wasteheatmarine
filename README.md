# WasteHeat Marine

Website statis untuk Demo Day mata kuliah Kewirausahaan Berbasis Teknologi (Kelompok 5, ITS).

WasteHeat Marine adalah startup mahasiswa yang berperan sebagai perantara antara pemilik kapal dan konsultan teknis. Kelompok mengelola kebutuhan customer, data, komunikasi, dan mutu laporan; analisis teknis dikerjakan oleh konsultan mitra. Customer tidak berkomunikasi langsung dengan konsultan.

Tiga produk berurutan, masing-masing dengan bagian efisiensi energi umum dan bagian waste heat:

1. **Waste Heat & Energy Check-Up** (Temukan): laporan temuan awal dan label kapal layak / marginal / kurang layak.
2. **Waste Heat Action Plan & Expert Matching** (Putuskan): rencana tindakan berprioritas dan rekomendasi mitra pelaksana.
3. **Energy & Waste Heat Performance Monitoring** (Buktikan): laporan bulanan.

Dibuat dengan HTML, CSS, dan JavaScript murni, tanpa framework dan tanpa build step. Font: Plus Jakarta Sans (judul) dan Inter (teks), dimuat dari CDN jsDelivr.

## Struktur folder

```
wasteheat-site/
├── index.html        # halaman utama (satu halaman)
├── css/
│   └── style.css     # semua style; palet warna ada di :root
├── js/
│   └── script.js     # interaksi halaman
├── assets/
│   └── img/          # logo dan foto
│       ├── logo-wasteheat-marine.png
│       └── team/     # foto anggota tim
├── README.md
└── .gitignore
```

## Cara menjalankan secara lokal

Pilih salah satu:

- **VS Code + Live Server**: buka folder ini di VS Code, klik kanan `index.html`, pilih "Open with Live Server".
- **Python**: dari folder ini jalankan

  ```
  python -m http.server 8000
  ```

  lalu buka http://localhost:8000 di browser.

Membuka `index.html` langsung (double-click) juga bisa, tetapi lebih baik lewat server lokal.

## Konten dan aset

- Semua placeholder kontak sudah diisi: email `wasteheatmarine@gmail.com`, WhatsApp `+62 811-1111-1111`, Instagram `@wasteheatmarine`.
- Background beranda: `assets/img/hero-background.jpg` (versi kecil dari `assets/img/team/Background Website.png`).
- Logo: `assets/img/logo-wasteheat-marine.png` (latar putih, jadi di navbar dan footer diberi kotak putih).
- Foto tim: `assets/img/team/*.jpg` (480×600 px, hasil kecilkan dari PNG asli di folder yang sama; PNG asli tidak dipakai halaman).
- **Foto layanan belum ada.** Kartu di section Layanan masih memakai ikon. Bila foto sudah ada, simpan di `assets/img/services/` lalu ganti isi `.product-media` dengan tag `img` (petunjuk ada di komentar HTML di atas kartu layanan).

## Fitur yang masih demo

- **Status order**: data statis di `js/script.js`. Hanya tiket `WHM-DEMO` yang dikenali (status "Dalam analisis"). Belum terhubung ke database.
- **Formulir pengajuan konsultasi**: validasi berjalan di browser dan nomor tiket dibuat acak di sisi klien, tetapi data **belum terkirim** ke mana pun (hanya tampil di console browser).
- **Alur order** (Fase A, B, C) dan langkah seperti unggah bukti pembayaran, unggah data, dan unduh laporan PDF baru berupa penjelasan, belum ada fiturnya.

Fitur lain yang sudah berfungsi: sticky navbar, menu mobile, scroll reveal, tab fase, dan FAQ accordion.
