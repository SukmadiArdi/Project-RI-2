# Acceptance Criteria & Verification Checklist — Quiz Clarity

Dokumen ini menjadi tolok ukur kelulusan (**Definition of Done**) untuk **Eksperimen B (PRD + UX Skill)** berdasarkan Bagian 9, 10, 11, 12, dan 17 PRD.

---

## 1. Kriteria Penerimaan Functional Requirements (`FR-01` s.d. `FR-08`)

- [ ] **FR-01 (Status Berbasis Waktu Server):**
  - *Given* kuis memiliki batas tutup, *when* waktu simulasi server melewati batas tutup, *then* banner dan CTA berubah otomatis ke `DITUTUP` tanpa refresh halaman.
  - *Given* jam perangkat lokal berbeda, *when* halaman dibuka, *then* status tetap ditentukan oleh waktu server WIB.
- [ ] **FR-02 (Konsistensi Lintas Halaman):**
  - *Given* kuis berstatus tertentu (mis. `DITUTUP` atau `SEGERA DITUTUP`), *when* user melihat Dashboard (`S7`), Daftar Mata Kuliah, dan Detail Kuis, *then* label, warna, dan ikon identik serta memuat keterangan waktu pembaruan (`Status per HH.MM WIB`).
- [ ] **FR-03 (Kolom Password Inline):**
  - *Given* kuis memerlukan password (`S2`), *when* halaman dibuka pada `360×640 px`, *then* kolom input password berada tepat di atas CTA dalam satu area pandang tanpa scroll tambahan.
  - *Given* password salah dimasukkan, *then* tampil pesan error baku PRD dan user dapat mencoba ulang tanpa kehilangan konteks.
  - *Given* halaman detail kuis dirender, *then* password yang benar **tidak pernah ditampilkan secara terbuka**.
- [ ] **FR-04 (Hierarki Blok B1–B7 & Drawer Mobile):**
  - *Given* viewport `360×640 px`, *when* halaman detail kuis dibuka, *then* blok `B1`–`B5` terlihat seluruhnya tanpa scroll.
  - *Given* layar `< 768 px`, *then* sidebar mata kuliah menjadi drawer dan tidak menutupi konten utama.
- [ ] **FR-05 (Halaman Gagal Akses):**
  - *Given* akses ditolak (`S4`, `S5`, `S6`, `S8`), *then* alasan penolakan jelas tampil bersama tombol tindakan lanjutan yang dapat diklik (*Hubungi Dosen*, *Kembali ke Mata Kuliah*, atau *Coba Muat Ulang*).
  - *Given* seluruh teks UI, *then* **0 kemunculan** teks Inggris teknis seperti `"This quiz closed"`.
- [ ] **FR-06 (Countdown & Ambang Batas):**
  - *Given* sisa waktu `≤ 60 menit` (`S3`), *then* banner otomatis berubah menjadi `SEGERA DITUTUP` dengan warna peringatan dan zona waktu WIB.
  - *Given* `sisa waktu < durasi pengerjaan`, *then* kotak peringatan risiko waktu tampil jelas.
- [ ] **FR-07 (Modal Konfirmasi Pra-Mulai):**
  - *Given* user menekan *"Mulai Mengerjakan"* pada `S1`/`S2`/`S3`, *then* modal `S9` tampil sebelum timer pengerjaan berjalan.
  - *Given* user menekan *"Batal"*, *then* sisa kesempatan tidak berkurang.
- [ ] **FR-08 (Riwayat Akses Kuis):**
  - *Given* user mengakses/gagal mengakses kuis, *then* tercatat log waktu WIB dan status saat itu pada riwayat akses resmi tanpa perlu screenshot manual.

---

## 2. Kriteria UX & Aksesibilitas (`UXR-01` s.d. `UXR-08`)

- [ ] **UXR-01 (Double-Coding):** Setiap state (`S1`–`S8`) menampilkan **Warna + Ikon SVG + Label Teks** yang tetap terbaca jelas pada simulasi *grayscale*.
- [ ] **UXR-02 (Design Token Konsisten):** Satu set semantic design tokens digunakan seragam di detail kuis dan kartu dashboard.
- [ ] **UXR-03 (Proximity):** Blok password dan CTA bersebelahan langsung.
- [ ] **UXR-04 (Responsif & WCAG AA):**
  - [ ] Konten `B1`–`B5` muat tanpa scroll pada `360×640 px`.
  - [ ] Target sentuh seluruh kontrol interaktif `≥ 44×44 px`.
  - [ ] Kontras teks terhadap latar `≥ 4.5:1` (termasuk tombol nonaktif).
  - [ ] Ukuran label status pada mobile `≥ 14 px`.
- [ ] **UXR-05 & UXR-06 (Bahasa & Waktu):** Seluruh pesan berbahasa Indonesia netral dan selalu menyebut zona `WIB`.
- [ ] **UXR-07 & UXR-08 (Kecepatan & Offline):** Skeleton loading aktif saat pemuatan (`≤ 2 detik`), dan error jaringan menampilkan pesan `STATUS BELUM DIMUAT` + tombol *"Coba Muat Ulang"*.

---

## 3. Verifikasi 9 Layar (`S1`–`S9`)

| Layar | Skenario Uji | Lulus? |
| :---: | :--- | :---: |
| `S1` | Terbuka: banner hijau, countdown berjalan, CTA aktif ke `S9` | [ ] |
| `S2` | Perlu Password: input inline di atas CTA, tolak password salah, lanjut ke `S9` saat benar | [ ] |
| `S3` | Segera Ditutup (`≤ 60 mnt`): banner amber, peringatan jika `sisa < durasi` | [ ] |
| `S4` | Ditutup: banner merah, alasan lengkap WIB, CTA nonaktif, tombol *Hubungi Dosen* & *Kembali* | [ ] |
| `S5` | Kesempatan Habis: banner netral, `0 dari 1`, CTA nonaktif dengan alasan baku | [ ] |
| `S6` | Belum Dibuka: banner netral, countdown/jadwal buka WIB, CTA nonaktif | [ ] |
| `S7` | Dashboard / Halaman MK: multi-kuis menampilkan badge identik + `Status per HH.MM WIB` | [ ] |
| `S8` | Gagal Memuat / Offline: banner netral, pesan jaringan, tombol *Coba Muat Ulang* pulih ke status server | [ ] |
| `S9` | Modal Konfirmasi `<dialog>`: teks persis Bagian 14, *Batal* menjaga attempt, *Ya, Mulai* masuk simulasi | [ ] |

---

## 4. Quality Gate Teknis Sebelum Selesai

1. **Build & Typecheck:** Command build/typecheck berjalan dengan exit code `0`.
2. **Automated Tests:** Unit test logika penentuan status waktu server WIB, transisi otomatis saat tenggat lewat, dan validasi password lulus 100%.
3. **HTML & A11y Audit:** Tidak ada `<div role="dialog">` (gunakan `<dialog>`), tidak ada `role="status"` (gunakan `<output>`), seluruh input berlabel, dan mendukung `prefers-reduced-motion`.
4. **Viewport Audit:** Sudah diverifikasi secara nyata pada layar `360×640 px` (mobile) dan `≥ 1024 px` (desktop).
