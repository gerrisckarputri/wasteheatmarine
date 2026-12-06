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
│   └── img/          # logo dan foto (masih kosong)
│       └── team/     # foto anggota tim (masih kosong)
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

## Placeholder yang harus diisi

Cari teks berikut di `index.html` dan ganti dengan data asli:

| Placeholder    | Lokasi                         | Isi dengan                  |
|----------------|--------------------------------|-----------------------------|
| `[ISI-IG]`     | footer (Kontak)                | akun Instagram              |
| `[ISI-KAMPUS]` | footer (deskripsi tim)         | nama kampus                 |

Email (`wasteheatmarine@gmail.com`) dan WhatsApp (`+62 811-1111-1111`) sudah diisi di topbar dan footer.

Folder `assets/img/` juga masih kosong; logo saat ini berupa ikon SVG inline.

**Foto tim**: section Tim masih memakai avatar inisial. Simpan foto persegi (min. 480×480 px) di `assets/img/team/` dengan nama berikut, lalu ganti `div.avatar` di `index.html` dengan tag `img` (contoh ada di komentar HTML di atas section Tim):

- `ali-ammar.jpg`
- `gerriscka-rivandani-putri.jpg`
- `winda-widyani.jpg`
- `naufal-rizaldi-guntarto.jpg`
- `firdaniar-nur-aysha.jpg`

## Fitur yang masih demo

- **Status order**: data statis di `js/script.js`. Hanya tiket `WHM-DEMO` yang dikenali (status "Dalam analisis"). Belum terhubung ke database.
- **Form brief**: validasi berjalan di browser dan nomor tiket dibuat acak di sisi klien, tetapi data **belum terkirim** ke mana pun (hanya tampil di console browser).
- **Alur order** (Fase A, B, C) dan langkah seperti unggah bukti pembayaran, unggah data, dan unduh laporan PDF baru berupa penjelasan, belum ada fiturnya.

Fitur lain yang sudah berfungsi: sticky navbar, menu mobile, scroll reveal, filter produk, tab fase, dan FAQ accordion.
