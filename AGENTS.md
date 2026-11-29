# AGENTS.md — Panduan AI Coding Agent (Eksperimen B: PRD + UX Skill)

Dokumen ini adalah aturan wajib bagi *AI Coding Agent* saat merancang, membangun, menguji, dan memelihara aplikasi **Quiz Clarity — LMS UMM** pada repositori **Eksperimen B (UX-Driven / PRD Only + UX Skill)**.

---

## 1. Konteks & Urutan Pembacaan Wajib

Sebelum menulis atau mengubah kode aplikasi, agent **WAJIB** membaca dan mematuhi seluruh spesifikasi dalam urutan berikut:

1. [`README.md`](./README.md) — **Product Requirements Document (PRD)** lengkap (latar belakang, persona Rian Pratama, FR-01 s.d. FR-08, UXR-01 s.d. UXR-08, User Stories, dan Traceability).
2. [`.agents/skills/ux-quiz-clarity/SKILL.md`](./.agents/skills/ux-quiz-clarity/SKILL.md) — **UX Skill utama** beserta 4 dokumen referensinya:
   - [`UX-SPEC.md`](./.agents/skills/ux-quiz-clarity/references/UX-SPEC.md) — Arsitektur informasi (B1–B7), user flow, spesifikasi 9 layar (`S1`–`S9`), dan anggaran tata letak `360×640 px`.
   - [`DESIGN-SYS.md`](./.agents/skills/ux-quiz-clarity/references/DESIGN-SYS.md) — Design tokens semantik, tipografi, kontras WCAG AA, target sentuh, dan spesifikasi komponen.
   - [`INTERACTION.md`](./.agents/skills/ux-quiz-clarity/references/INTERACTION.md) — *State machine* waktu server WIB, hitung mundur real-time, validasi password, skeleton loading, dan microcopy baku.
   - [`ACCEPTANCE.md`](./.agents/skills/ux-quiz-clarity/references/ACCEPTANCE.md) — Kriteria penerimaan (*Given-When-Then*) dan *quality gate* pengujian.

---

## 2. Prinsip Rekayasa & Arsitektur Kode

- **Mobile-First Sejati:** Desain dan struktur layout dibangun pertama untuk viewport **`360×640 px`** (Chrome Android), lalu ditingkatkan secara responsif untuk layar tablet/desktop (`≥ 768 px`).
- **Single Source of Truth (FR-02):** Status kuis, label, warna token, batas waktu, dan timestamp pembaruan pada halaman Dashboard (`S7`), Daftar Mata Kuliah, dan Halaman Detail Kuis (`S1`–`S6`, `S8`) **wajib** berasal dari satu modul/store perhitungan status berbasis simulasi **waktu server WIB**.
- **Pemisahan Tanggung Jawab (Clean Architecture):**
  - Pisahkan *domain state machine* & utilitas waktu server WIB dari komponen UI.
  - Gunakan *semantic design tokens* (CSS variables / theme tokens) — jangan melakukan *hardcode* warna status di berbagai file.
- **Semantic HTML & Aksesibilitas:**
  - Gunakan `<output>` (bukan `role="status"`) untuk banner status dinamis.
  - Gunakan `<dialog>` native (bukan `<div role="dialog">`) untuk modal (`S9`, Hubungi Dosen, Pengumuman Dosen, Riwayat Akses).
  - Setiap `<input>` wajib terasosiasi dengan `<label>` eksplisit.
  - Dukung `@media (prefers-reduced-motion: reduce)` pada seluruh animasi/transisi.

---

## 3. Batasan Ketat (Non-Goals & Kepatuhan PRD)

Agent **DILARANG**:
1. **Menampilkan password kuis secara terbuka** di halaman detail kuis atau di teks petunjuk UI utama (melanggar integritas akademik — PRD Bagian 4.2 & Bagian 15). Untuk keperluan pengujian demo, dokumentasikan kredensial uji di `README.md` atau panel simulator terpisah jika diminta, bukan di halaman konten kuis.
2. **Menggunakan teks bahasa Inggris teknis Moodle** seperti `"This quiz closed"`, `"Attempt quiz now"`, atau `"Time limit"` (PRD FR-05 & UXR-05). Seluruh antarmuka dan microcopy wajib memakai Bahasa Indonesia baku sesuai Bagian 14 PRD.
3. **Menyalahkan pengguna** pada pesan kesalahan atau kegagalan akses (nada harus netral, informatif, dan selalu menyediakan langkah lanjutan).
4. **Menggunakan warna saja** sebagai pembeda status — setiap status wajib *double-coded*: **Warna + Ikon SVG + Label Teks** (UXR-01).
5. **Mengubah mesin pengerjaan/penilaian Moodle** (cukup sediakan simulasi pengerjaan sederhana setelah konfirmasi `Ya, Mulai` pada `S9`).
6. **Menggunakan jam lokal perangkat** untuk menentukan status kuis — perhitungan wajib mengikuti simulasi waktu server WIB.

---

## 4. Standar Visual & Ergonomi Layar

- **Blok B1–B5 Above the Fold (`360×640 px`):** Breadcrumb (maks. 2 level di mobile) + Judul (`B1`), Banner Status sticky (`B2`), Kartu Info Penting 2×2 (`B3`), Blok Password inline bila aktif (`B4`), dan CTA utama sticky bottom (`B5`) **harus terlihat tanpa scroll** di viewport `360×640 px`.
- **Target Sentuh:** Semua elemen interaktif (tombol, input, tab, drawer toggle, accordion, link aksi) wajib memiliki area sentuh minimal **`44×44 px`** (UXR-04).
- **Kontras Warna:** Minimal **`4.5:1`** (WCAG AA) untuk seluruh teks, termasuk teks di atas tombol nonaktif (*disabled*) dan badge status.
- **Ukuran Label Status:** Minimal **`14 px`** pada layar mobile (PRD Bagian 13).

---

## 5. Definition of Done (Verifikasi Wajib)

Setiap tahap pengembangan hanya dianggap selesai apabila:
1. Seluruh 9 layar (`S1`–`S9`) dan fitur `FR-01` s.d. `FR-08` serta `UXR-01` s.d. `UXR-08` terverifikasi terhadap [`ACCEPTANCE.md`](./.agents/skills/ux-quiz-clarity/references/ACCEPTANCE.md).
2. Aplikasi berhasil dibangun (*build*) tanpa error TypeScript/linting/aksesibilitas.
3. Pengujian otomatis (*unit/integration test*) untuk logika state machine waktu server, transisi otomatis, dan validasi password berjalan lulus.
4. Verifikasi visual dilakukan pada viewport **Mobile `360×640 px`** dan **Desktop (`≥ 1024 px`)**.
5. Perubahan dicatat dengan rapi di [`CHANGELOG.md`](./CHANGELOG.md).
