# UX Specification — Quiz Clarity (LMS UMM)

Dokumen ini mendefinisikan **Information Architecture (IA)**, **User Flows**, **Anggaran Viewport Mobile-First (`360×640 px`)**, dan **Spesifikasi 9 Layar (`S1`–`S9`)** berdasarkan hasil riset WS01–WS08 pada `README.md`.

---

## 1. Persona & Skenario Penggunaan

**Persona Utama:** **Rian Pratama** (20 tahun, mahasiswa UMM semester 4)
- **Perangkat utama:** Chrome Android pada smartphone (`360×640 px` / `360×800 px`); laptop hanya untuk tugas berat.
- **Perilaku kunci:** Mengecek kuis mendekati tenggat, mudah panik jika status tidak jelas, sering menghubungi grup WhatsApp/dosen jika akses ditolak tanpa alasan jelas.

### Skenario Kunci
1. **Happy Path (`S1` / `S2` / `S3` → `S9`):** Membuka halaman kuis → langsung paham status & syarat dalam `≤ 5 detik` → jika butuh password, isi langsung di atas tombol mulai → klik *"Mulai Mengerjakan"* → baca ringkasan modal `S9` → klik *"Ya, Mulai"*.
2. **Failure Path (`S4` / `S5` / `S6`):** Membuka kuis yang tidak bisa diakses → langsung melihat banner merah/netral + alasan eksplisit + waktu penutupan WIB lengkap → tombol CTA nonaktif → klik *"Hubungi Dosen"* (dengan draf pesan siap pakai) atau *"Kembali ke Mata Kuliah"*.
3. **Weak/Offline Network (`S8`):** Koneksi terputus saat memuat status → muncul *skeleton loading* singkat → tampil banner `STATUS BELUM DIMUAT` (bukan ruang kosong) + pesan jaringan → klik *"Coba Muat Ulang"*.

---

## 2. Information Architecture (Hierarki Blok Wajib B1–B7)

Urutan vertikal pada **Halaman Detail Kuis** bersifat mutlak dan tidak boleh ditukar:

| Urutan | Blok | Elemen | Perilaku Mobile (`< 768 px`) | Perilaku Desktop (`≥ 768 px`) |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **B1** | Breadcrumb + Judul Kuis | Breadcrumb maks. **2 level** (mis. `MK DPL A / Quiz 1`). Judul tegas & ringkas. | Breadcrumb lengkap (`Dashboard / MK DPL A / Quiz 1`). |
| **2** | **B2** | **Banner Status** | **Sticky** di bawah header saat scroll. Menampilkan warna + ikon + label (`≥ 14 px`) + waktu/countdown WIB. | Tetap di atas area detail kuis, lebar penuh kolom konten. |
| **3** | **B3** | **Kartu Informasi Penting** | Grid **2 kolom × 2 baris** (Batas Waktu, Durasi Pengerjaan, Sisa Kesempatan, Jumlah Soal). | Grid **4 kolom × 1 baris**. |
| **4** | **B4** | **Blok Password Inline** *(Kondisional)* | Muncul **hanya** saat state memerlukan password, tepat di atas CTA. Input + toggle mata + tombol cek + tautan *"Lihat pengumuman dosen"*. | Sama, lebar proporsional menyatu dengan area aksi. |
| **5** | **B5** | **CTA Utama** | **Sticky bottom** dengan `safe-area-inset-bottom`. Tinggi min. `48 px`. Alasan penolakan tampil tepat di bawah tombol bila nonaktif. | Berada di aliran konten utama tepat di bawah B3/B4. |
| **6** | **B6** | Instruksi Dosen Lengkap | **Collapsible accordion**, **default tertutup** agar tidak mendorong blok kritis B1–B5 ke bawah lipatan. | Collapsible accordion, default tertutup. |
| **7** | **B7** | Bantuan & Langkah Lanjutan | Selalu tersedia: tombol *"Hubungi Dosen"* & *"Kembali ke Mata Kuliah"* (serta akses *"Riwayat Akses Kuis"* FR-08). | Sejajar horizontal di bawah B6. |
| — | **Nav** | Sidebar Daftar Mata Kuliah | Disembunyikan menjadi **slide-over drawer** dengan tombol hamburger di header (`UXR-04`). | Sidebar statis di sebelah kiri konten (`240–260 px`). |

---

## 3. Anggaran Ruang Viewport `360×640 px` (Above the Fold)

Berdasarkan Goal **G2** dan **UXR-04**, blok **B1 s.d. B5** wajib terlihat utuh tanpa scroll pada layar `360×640 px`:

| Area | Alokasi Tinggi Maksimal (`360×640`) | Catatan Tata Letak |
| :--- | :---: | :--- |
| Header LMS UMM | `~50 px` | Logo ringkas + tombol drawer (`44×44`) + indikator waktu server WIB |
| **B1:** Breadcrumb + Judul | `~52 px` | Margin vertikal rapat (`4–8 px`), 1 baris breadcrumb + 1 baris judul |
| **B2:** Banner Status Sticky | `~74 px` | Padding `10×12 px`, label `14 px` bold, countdown badge sejajar |
| **B3:** Kartu Info Penting (2×2) | `~148 px` | Grid gap `8 px`, padding dalam kartu `8×10 px`, teks ringkas padat |
| **B4:** Blok Password *(jika S2)* | `~128 px` | Input `44 px` inline di samping/atas tombol aksi, margin kompak |
| **B5:** Sticky Bottom CTA + Alasan | `~76–104 px` | Tombol `48 px` + padding `8–10 px`; pas menempel di dasar layar `640 px` |
| **Total B1–B5 (+ Header)** | **`≤ 560 px` (tanpa B4) / `≤ 635 px` (dengan B4)** | **100% terbaca di atas lipatan (`640 px`) tanpa scroll** |

> **Aturan Keras:** Jangan menempatkan deskripsi panjang, gambar banner dekoratif, atau instruksi dosen terbuka di atas blok B5. Jika menggunakan toolbar simulasi pengujian, pastikan dapat di-collapse/minimize agar tidak mengurangi tinggi viewport `360×640 px`.

---

## 4. Spesifikasi 9 Layar / Keadaan (Lampiran A & Bagian 12)

| ID | Layar | Kondisi Tampil | Elemen Kunci & Aksi |
| :---: | :--- | :--- | :--- |
| **S1** | Detail Kuis — Terbuka | Waktu server antara buka & tutup, sisa `> 60 mnt`, tidak perlu password, attempt masih ada. | Banner `status/open` (`TERBUKA`), countdown `ditutup dalam HH:MM:SS`, CTA aktif **"Mulai Mengerjakan"** → membuka `S9`. |
| **S2** | Detail Kuis — Perlu Password | Kuis terbuka dan berproteksi password. | Banner `status/password-required` (`PERLU PASSWORD` / `TERBUKA — PERLU PASSWORD`), blok `B4` aktif dengan input mask, tombol lihat/sembunyi, tautan *"Lihat pengumuman dosen"*. CTA hanya aktif/lanjut ke `S9` jika password valid. |
| **S3** | Detail Kuis — Segera Ditutup | Kuis terbuka dan sisa waktu `≤ 60 menit`. | Banner `status/closing-soon` (`SEGERA DITUTUP — sisa MM:SS`). Bila `sisa waktu < durasi pengerjaan`, tampilkan kotak peringatan risiko waktu tidak cukup. CTA aktif → `S9`. |
| **S4** | Detail Kuis — Ditutup | Waktu server `≥ waktu tutup`. | Banner `status/closed` (`DITUTUP sejak ... WIB`), CTA nonaktif **"Belum Dapat Dikerjakan"**, pesan alasan + waktu tutup WIB lengkap di bawah CTA, tombol **"Hubungi Dosen"** (membuka modal template pesan) & **"Kembali ke Mata Kuliah"**. |
| **S5** | Detail Kuis — Kesempatan Habis | Attempt yang digunakan `== batas attempt` (mis. `1 dari 1`). | Banner `status/no-attempt` (`KESEMPATAN HABIS — 1 dari 1 digunakan`), kartu Sisa Kesempatan `0 dari 1`, CTA nonaktif dengan pesan alasan + tombol **"Hubungi Dosen"** & **"Kembali ke Mata Kuliah"**. |
| **S6** | Detail Kuis — Belum Dibuka | Waktu server `< waktu buka`. | Banner `status/not-open-yet` (`BELUM DIBUKA — Mulai ... WIB`), countdown menuju pembukaan, CTA nonaktif **"Belum Dapat Dikerjakan"** + alasan waktu buka WIB. |
| **S7** | Dashboard & Halaman MK | Tampilan daftar kuis/mata kuliah. | Kartu tiap kuis menampilkan badge status identik dengan detail kuis (*single source of truth* FR-02) + keterangan `"Status per HH.MM WIB"`. Klik kartu membuka detail kuis pada state terkait. |
| **S8** | Detail Kuis — Gagal Memuat / Offline | Koneksi gagal atau fetch status timeout. | Banner `status/unknown` (`STATUS BELUM DIMUAT`), pesan jaringan edukatif, tombol aksi aktif **"Coba Muat Ulang"** yang memicu *skeleton loading* dan mengambil ulang status server. |
| **S9** | Modal Konfirmasi Pra-Mulai | Triggered saat user menekan CTA valid pada `S1`, `S2` (lolos password), atau `S3`. | `<dialog>` modal menampilkan durasi, jumlah soal, sisa kesempatan, microcopy konfirmasi wajib, tombol **"Ya, Mulai"** (lanjut ke simulasi pengerjaan) dan **"Batal"** (tutup modal tanpa mengurangi kesempatan). |

---

## 5. Edge Cases UX yang Wajib Ditangani

1. **Perubahan Status Saat Halaman Sedang Dibuka:** Jika mahasiswa membuka kuis pada `S3` dengan sisa 5 detik dan membiarkannya hingga 0, banner dan CTA harus berubah seketika menjadi `S4` tanpa refresh halaman (`FR-01`).
2. **Gagal Submit Password Berulang:** Input password sebelumnya tidak boleh menghilang paksa atau menghapus state halaman lain; fokus tetap mudah diakses dengan pesan error spesifik di bawah input (`FR-03`).
3. **Tekan Tombol "Batal" pada Modal S9:** Kesempatan pengerjaan tetap utuh (`1 dari 1`) dan timer pengerjaan kuis tidak berjalan (`FR-07`).
4. **Tekan Escape atau Klik Backdrop Drawer:** Drawer mobile langsung tertutup rapi dan *scroll* halaman kembali normal.
