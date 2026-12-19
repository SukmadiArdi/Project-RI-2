# Changelog

Semua perubahan penting pada proyek **Quiz Clarity — LMS UMM (Eksperimen B: PRD Only + UX Skill)** dicatat dalam dokumen ini.

Format changelog ini mengacu pada prinsip [Keep a Changelog](https://keepachangelog.com/id/1.0.0/) dan mematuhi [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## 2026-12-19 — Hasil pengujian UX mandiri

- Menganalisis enam respons Google Form pada 18–19 Desember. Rekap kuesioner memuat skor SUS rata-rata 66,25/100 dan distribusi jawaban Q1–Q10.
- Mencatat temuan tentang syarat akses, hitung mundur, dan ekspektasi setelah pengerjaan beserta prioritas dan rencana uji ulang.
- Mengatur Git agar mengabaikan folder lokal `docs/`, termasuk data responden, laporan, dan skrip kuesioner.

---

## 2026-12-18 — Deployment untuk pengujian UX

- Menambahkan skrip Google Forms untuk kuesioner UX dengan percabangan persetujuan, kendala akses, dan 10 pernyataan SUS.
- Menerbitkan [Quiz Clarity Eksperimen B](https://quiz-clarity-eksperimen-b.vercel.app/) di Vercel serta menambahkan petunjuk peserta dan moderator ke README.
- Memperbaiki tata letak pada layar 360×640 agar tombol mulai tidak menutupi kolom password dan tombol **Periksa**.
- Memperbesar target sentuh pada kontrol simulasi, navigasi, dan filter mata kuliah, serta memperjelas label status pada Dashboard.
- Menambahkan asosiasi label eksplisit pada pilihan jawaban simulasi dan menyesuaikan transisi tombol, banner, serta akordeon dengan preferensi gerakan pengguna.
- Build produksi dan 15 tes otomatis lulus. Kesembilan layar diuji melalui alamat publik tanpa login menggunakan Chrome pada ukuran 360×640 dan 1280×800.

---

## [1.0.0] - 2026-11-29

### Fase 2: Implementasi Aplikasi Web UX-Driven (`Vite + React + TypeScript`)
Dibangun berpandu penuh pada [`README.md`](./README.md), [`AGENTS.md`](./AGENTS.md), dan UX Skill [`.agents/skills/ux-quiz-clarity/`](./.agents/skills/ux-quiz-clarity/SKILL.md).

#### Ditambahkan (Added)
- **Domain State Machine & Waktu Server WIB (`src/domain/quizStatus.ts`):**
  - *Single source of truth* `resolveQuizStatus()` yang menentukan status kuis berbasis simulasi **waktu server WIB** (independen dari jam perangkat).
  - Transisi otomatis real-time tanpa refresh (`S6 → S1 → S3 → S4`) saat batas waktu buka/tutup terlewati.
  - Verifikasi password menggunakan FNV-1a *digest* (`verifyQuizPassword`) sehingga teks password asli tidak pernah terekspos di DOM halaman detail kuis.
- **Design System Tokens & Microcopy Baku (`src/constants/tokens.ts`, `src/constants/microcopy.ts`, `src/styles/app.css`):**
  - 7 *semantic status tokens* ter-*double-coded* (warna + ikon SVG + label teks `≥ 14 px` di mobile).
  - Kepatuhan WCAG AA (rasio kontras `≥ 4.5:1`, tombol nonaktif `#475569` pada `#FFFFFF`, target sentuh `≥ 44×44 px`, dukungan `@media (prefers-reduced-motion: reduce)`).
  - Katalog *microcopy* Bahasa Indonesia persis Bagian 14 PRD tanpa istilah teknis Inggris Moodle.
- **Implementasi Lengkap 9 Layar (`S1`–`S9`) & Hierarki Blok `B1`–`B7`:**
  - `B1`–`B5` dioptimalkan agar terbaca utuh pada layar smartphone `360×640 px` tanpa scroll, dengan sidebar mata kuliah menjadi *slide-over drawer* pada `< 768 px`.
  - `B6` instruksi dosen *collapsible* (default tertutup) dan `B7` bantuan *"Hubungi Dosen"* (draf pesan resmi siap salin), *"Kembali ke Mata Kuliah"*, serta **Riwayat Akses Resmi (`FR-08`)**.
  - `S7` Dashboard & Halaman Mata Kuliah dengan filter per mata kuliah, badge konsisten, dan stempel waktu `"Status per HH.MM WIB"`.
  - `S8` penanganan offline/gagal memuat dengan *skeleton loading* (`UXR-07`) dan pemulihan via tombol *"Coba Muat Ulang"*.
  - `S9` modal konfirmasi pra-mulai berbasis `<dialog>` native dan simulasi sesi pengerjaan kuis pasca-konfirmasi.
- **Pengujian Otomatis (`tests/quizStatus.test.ts`, `tests/App.test.tsx`):**
  - Pengujian unit & integrasi Vitest + Testing Library untuk seluruh state `S1`–`S9`, transisi otomatis, password inline, dan aksesibilitas semantik (`<output>`, `<dialog>`, `<label>`).

---

## [0.1.0] - 2026-11-29

### Fase 1: Setup Spesifikasi UX-Driven (PRD Only + UX Skill)
**Eksperimen:** Eksperimen B — Konstruksi terpandu dengan konteks lengkap (terpisah dari repositori Eksperimen A / Baseline).

#### Ditambahkan (Added)
- **`README.md`**: Konversi lengkap dokumen `PRD_QuizClarity_LMS_UMM_v1.0.md` ke halaman utama repositori GitHub beserta peta navigasi dokumentasi Eksperimen B.
- **`AGENTS.md`**: Aturan kerja dan instruksi arsitektural khusus untuk *AI Coding Agent*.
- **UX Skill Lengkap (`.agents/skills/ux-quiz-clarity/`):** `SKILL.md`, `UX-SPEC.md`, `DESIGN-SYS.md`, `INTERACTION.md`, dan `ACCEPTANCE.md`.
- **`CHANGELOG.md` & `.gitignore`**.
