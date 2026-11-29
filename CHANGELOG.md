# Changelog

Semua perubahan penting pada proyek **Quiz Clarity — LMS UMM (Eksperimen B: PRD Only + UX Skill)** dicatat dalam dokumen ini.

Format changelog ini mengacu pada prinsip [Keep a Changelog](https://keepachangelog.com/id/1.0.0/) dan mematuhi [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.1.0] - 2026-11-29

### Fase 1: Setup Spesifikasi UX-Driven (PRD Only + UX Skill)
**Eksperimen:** Eksperimen B — Konstruksi terpandu dengan konteks lengkap (terpisah dari repositori Eksperimen A / Baseline).

#### Ditambahkan (Added)
- **`README.md`**: Konversi lengkap dokumen `PRD_QuizClarity_LMS_UMM_v1.0.md` ke halaman utama repositori GitHub beserta peta navigasi dokumentasi Eksperimen B.
- **`AGENTS.md`**: Aturan kerja dan instruksi arsitektural khusus untuk *AI Coding Agent* (urutan pembacaan dokumen, batasan Non-Goals, integritas akademik, dan *Definition of Done*).
- **UX Skill Lengkap (`.agents/skills/ux-quiz-clarity/`):**
  - `SKILL.md`: Panduan alur konstruksi terpandu UX-Driven untuk fitur Quiz Clarity LMS UMM.
  - `references/UX-SPEC.md`: Spesifikasi *Information Architecture* (urutan blok B1–B7), *User Flow* (Happy Path, Failure Path, Offline), aturan *above-the-fold* viewport `360×640 px`, perilaku drawer `< 768 px`, dan detail 9 layar (`S1`–`S9`).
  - `references/DESIGN-SYS.md`: Sistem desain dan *semantic design tokens* untuk 7 status (`status/open`, `closing-soon`, `closed`, `not-open-yet`, `no-attempt`, `password-required`, `unknown`), aturan *double-coding*, tipografi mobile, rasio kontras WCAG AA (`≥ 4.5:1`), dan target sentuh (`≥ 44×44 px`).
  - `references/INTERACTION.md`: Spesifikasi *state machine* waktu server WIB, hitung mundur real-time & transisi otomatis tanpa *refresh*, validasi password *inline*, perilaku *skeleton loading* (`≤ 2 detik`), dan katalog *microcopy* baku Bahasa Indonesia.
  - `references/ACCEPTANCE.md`: Matriks kriteria penerimaan *Given-When-Then* untuk FR-01 s.d. FR-08, UXR-01 s.d. UXR-08, User Stories US-01 s.d. US-07, validasi layar `S1`–`S9`, dan *quality gate* verifikasi.
- **`CHANGELOG.md` & `.gitignore`**: Pencatatan riwayat versi dan konfigurasi pengabaian berkas build/dependensi.
