---
name: ux-quiz-clarity
description: >-
  Panduan UX-Driven lengkap untuk merancang, membangun, dan memverifikasi fitur
  Quiz Clarity pada LMS UMM. Gunakan skill ini ketika mengimplementasikan UI/UX,
  hierarki informasi mobile-first (360x640 px), design tokens status, alur
  interaksi waktu server WIB, atau mengaudit kesesuaian prototipe terhadap PRD.
---

# UX Skill: Quiz Clarity — LMS UMM

Skill ini memandu *AI Coding Agent* menjalankan konstruksi aplikasi **berbasis UX (UX-Driven)** secara ketat berdasarkan PRD pada [`README.md`](../../../README.md).

## Referensi Spesifikasi (Progressive Disclosure)

Baca dokumen referensi berikut sesuai tahap konstruksi:

1. **Struktur, Alur & Tata Letak Layar:** [`./references/UX-SPEC.md`](./references/UX-SPEC.md)
   - Arsitektur informasi (urutan blok `B1`–`B7`), alur persona *Rian Pratama*, anggaran tinggi viewport `360×640 px`, perilaku drawer `< 768 px`, dan rincian 9 layar (`S1`–`S9`).
2. **Sistem Desain, Token & Aksesibilitas:** [`./references/DESIGN-SYS.md`](./references/DESIGN-SYS.md)
   - 7 *semantic design tokens* status, aturan *double-coding* (warna + ikon + teks), skala tipografi (label status `≥ 14 px` di mobile), target sentuh `≥ 44×44 px`, kontras WCAG AA `≥ 4.5:1`, dan anatomi komponen UI.
3. **Logika Interaksi, State Machine & Microcopy:** [`./references/INTERACTION.md`](./references/INTERACTION.md)
   - Perhitungan status berbasis **waktu server WIB**, transisi otomatis tanpa *refresh*, validasi password *inline* (tanpa memaparkan password terbuka), *skeleton loading*, dan katalog *microcopy* baku Bahasa Indonesia.
4. **Kriteria Penerimaan & Verifikasi:** [`./references/ACCEPTANCE.md`](./references/ACCEPTANCE.md)
   - Checklist *Given-When-Then* untuk `FR-01` s.d. `FR-08`, `UXR-01` s.d. `UXR-08`, `US-01` s.d. `US-07`, validasi `S1`–`S9`, dan *quality gate*.

---

## Alur Konstruksi Terpandu (Workflow)

### Langkah 1: Fondasi Domain & Design System
1. Baca [`DESIGN-SYS.md`](./references/DESIGN-SYS.md) dan definisikan seluruh *semantic design tokens* untuk 7 status kuis (`open`, `closing-soon`, `closed`, `not-open-yet`, `no-attempt`, `password-required`, `unknown`).
2. Bangun *single source of truth* kalkulasi status berbasis **simulasi waktu server WIB** sesuai [`INTERACTION.md`](./references/INTERACTION.md).
3. Kunci seluruh teks antarmuka menggunakan konstanta *microcopy* Bahasa Indonesia (tanpa bahasa Inggris teknis Moodle).

### Langkah 2: Tata Letak Mobile-First (360×640 px) & Hierarki B1–B7
1. Terapkan urutan blok wajib [`UX-SPEC.md`](./references/UX-SPEC.md):
   `B1 (Breadcrumb maks. 2 level + Judul)` → `B2 (Banner Status Sticky)` → `B3 (Kartu Info 2×2 Mobile / 4×1 Desktop)` → `B4 (Blok Password Inline)` → `B5 (CTA Sticky Bottom)` → `B6 (Instruksi Collapsible, default tertutup)` → `B7 (Bantuan: Hubungi Dosen & Kembali ke MK)`.
2. Pastikan sidebar daftar mata kuliah menjadi **slide-over drawer** pada layar `< 768 px`.
3. Verifikasi bahwa **B1–B5 terbaca utuh tanpa scroll pada viewport `360×640 px`**.

### Langkah 3: Interaksi Nyata & Ketahanan Jaringan
1. Implementasikan *countdown* real-time yang otomatis memperbarui status dan menonaktifkan CTA saat batas waktu terlewati tanpa refresh.
2. Implementasikan validasi password *inline* tanpa menampilkan password kuis secara terbuka di halaman detail kuis.
3. Implementasikan *skeleton loading* (`≤ 2 detik`) saat memuat data serta penanganan gagal memuat (`S8`) dengan tombol **"Coba Muat Ulang"**.
4. Implementasikan modal konfirmasi pra-mulai (`S9`) menggunakan elemen `<dialog>` native sebelum timer pengerjaan berjalan.
5. Implementasikan konsistensi badge lintas halaman pada Dashboard (`S7`) dan catatan riwayat akses resmi (`FR-08`).

### Langkah 4: Audit & Validasi Akhir
1. Jalankan seluruh skenario uji pada [`ACCEPTANCE.md`](./references/ACCEPTANCE.md).
2. Pastikan build bersih, unit test state machine lulus, dan uji visual pada viewport `360×640 px` serta desktop `≥ 1024 px`.
3. Catat hasil perubahan di [`CHANGELOG.md`](../../../CHANGELOG.md).
