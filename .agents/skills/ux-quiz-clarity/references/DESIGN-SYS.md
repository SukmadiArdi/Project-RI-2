# Design System — Quiz Clarity (LMS UMM)

Dokumen ini menetapkan **Design Tokens**, **Aturan Double-Coding**, **Tipografi**, **Aksesibilitas (WCAG AA)**, dan **Spesifikasi Komponen UI**.

---

## 1. Palet Brand LMS UMM & Permukaan Netral

| Token | Nilai Hex | Penggunaan | Kontras di Putih |
| :--- | :--- | :--- | :---: |
| `--color-brand-primary` | `#8B0000` | Header LMS UMM, CTA utama aktif, aksen institusi | `8.9 : 1` (AAA) |
| `--color-brand-primary-hover` | `#6E0000` | State hover/active CTA utama | `11.5 : 1` (AAA) |
| `--color-surface-page` | `#F1F5F9` | Latar belakang halaman (*canvas*) | — |
| `--color-surface-card` | `#FFFFFF` | Latar kartu info, accordion, modal | — |
| `--color-border-subtle` | `#CBD5E1` | Garis tepi kartu, divider | — |
| `--color-text-primary` | `#0F172A` | Judul, nilai kartu info, teks utama | `17.4 : 1` (AAA) |
| `--color-text-secondary` | `#334155` | Label kartu, subjudul, deskripsi sekunder | `10.3 : 1` (AAA) |
| `--color-text-muted` | `#475569` | Timestamp pembaruan, breadcrumb aktif | `7.5 : 1` (AAA) |
| `--color-cta-disabled-bg` | `#475569` | Latar tombol CTA nonaktif *(teks `#FFFFFF`)* | `7.5 : 1` (AAA) |

> **Peringatan Kontras (`WCAG AA`):** Jangan pernah memakai abu-abu terang seperti `#94A3B8` sebagai latar tombol dengan teks putih karena rasio kontrasnya di bawah `4.5:1`. Gunakan `#475569` (dengan teks `#FFFFFF`) atau `#E2E8F0` (dengan teks `#1E293B`).

---

## 2. Semantic Status Design Tokens (Bagian 13 PRD)

Setiap status **WAJIB dikodekan ganda (UXR-01):** **Warna + Ikon SVG + Label Teks** sehingga tetap dapat dibedakan sempurna pada mode *grayscale* atau pengguna buta warna.

| Token Status | Latar (`--bg`) | Border (`--border`) | Teks (`--text`) | Badge Ikon (`--accent`) | Ikon SVG | Label Baku |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `status/open` | `#ECFDF5` | `#10B981` | `#064E3B` (`10.2:1`) | `#059669` | Centang (`check`) | `TERBUKA` |
| `status/password-required` | `#EFF6FF` | `#3B82F6` | `#1E3A8A` (`9.4:1`) | `#2563EB` | Kunci (`key` / `lock`) | `PERLU PASSWORD` *(atau `TERBUKA — PERLU PASSWORD`)* |
| `status/closing-soon` | `#FFFBEB` | `#F59E0B` | `#78350F` (`7.9:1`) | `#D97706` | Jam pasir (`hourglass`) | `SEGERA DITUTUP` |
| `status/closed` | `#FEF2F2` | `#EF4444` | `#7F1D1D` (`8.6:1`) | `#DC2626` | Gembok (`lock`) | `DITUTUP` |
| `status/not-open-yet` | `#F8FAFC` | `#94A3B8` | `#1E293B` (`13.8:1`) | `#64748B` | Jam (`clock`) | `BELUM DIBUKA` |
| `status/no-attempt` | `#F3F4F6` | `#6B7280` | `#1F2937` (`13.3:1`) | `#4B5563` | Silang lingkaran (`x-circle`) | `KESEMPATAN HABIS` |
| `status/unknown` | `#FAF5FF` | `#A855F7` | `#581C87` (`10.1:1`) | `#7E22CE` | Tanda tanya (`help-circle`) | `STATUS BELUM DIMUAT` |

---

## 3. Tipografi & Skala Ukuran

- **Font Family:** `'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Tabular Numbers:** Wajib terapkan `font-variant-numeric: tabular-nums` pada seluruh elemen countdown dan jam server WIB agar angka tidak bergeser saat berdetik.

| Elemen | Ukuran Mobile (`360 px`) | Weight | Catatan |
| :--- | :---: | :---: | :--- |
| Judul Kuis (`B1`) | `18–20 px` | `800` | Maks. 2 baris agar hemat ruang |
| Label Status Banner (`B2`) | **`14 px` (minimum wajib PRD Bagian 13)** | `800` | Uppercase, *letter-spacing* `0.3px` |
| Subteks Banner & Countdown (`B2`) | `12–13 px` | `500–700` | Selalu mencantumkan zona `WIB` |
| Nilai Kartu Info (`B3`) | `13–14 px` | `700` | Kontras tinggi (`#0F172A`) |
| Label Kartu Info (`B3`) | `11–12 px` | `600` | Warna `#334155` |
| Teks CTA Utama (`B5`) | `15–16 px` | `700–800` | Kontras tinggi |
| Teks Instruksi & Bantuan (`B6`/`B7`) | `13–14 px` | `400–600` | *Line-height* `1.5` |

---

## 4. Layout, Grid, Breakpoints & Ergonomi Sentuh

- **Breakpoints:**
  - **Mobile (Default):** `< 768 px` (diuji ketat pada `360×640 px` dan `360×800 px`).
  - **Desktop / Tablet:** `≥ 768 px`.
- **Target Sentuh Minimum (`UXR-04`):**
  - Seluruh elemen interaktif (`<button>`, `<input>`, `<select>`, drawer link, toggle password, accordion header) **wajib memiliki tinggi & lebar area klik minimal `44×44 px`**.
- **Radius & Elevasi:**
  - Radius kartu/banner: `10–12 px`, tombol/input: `8 px`, pill badge: `9999px`, modal: `16 px`.
  - Shadow ringan (`0 1px 3px rgba(0,0,0,0.08)`) untuk memisahkan permukaan kartu dari latar `#F1F5F9`.

---

## 5. Spesifikasi Komponen UI Inti

1. **Sticky Status Banner (`<output>`):**
   - `position: sticky; top: 52px;` (menempel tepat di bawah header saat scroll).
   - Padding `10px 12px`, border `1.5–2px solid var(--border)`.
   - Ikon dibungkus lingkaran kontras solid (`28–32 px`) agar langsung tertangkap mata dalam `≤ 5 detik`.
2. **Kartu Info Penting (4 Metrik):**
   - 4 sel: `Batas Waktu`, `Durasi Pengerjaan`, `Sisa Kesempatan`, `Jumlah Soal`.
   - Grid: `grid-template-columns: repeat(2, 1fr)` di mobile, `repeat(4, 1fr)` di desktop.
3. **Blok Password Inline (`B4`):**
   - Terletak langsung di atas CTA (`UXR-03`).
   - Input type `password` dengan tombol toggle visibilitas (`44×44 px`), tombol verifikasi/submit, teks error inline di bawah input, dan tombol link *"Lihat pengumuman dosen"*.
4. **Sticky Bottom CTA (`B5`):**
   - Pada mobile (`< 768 px`): `position: sticky; bottom: 0;`, latar semi-transparan dengan `backdrop-filter: blur(8px)`, border atas tipis, dan `padding-bottom: max(10px, env(safe-area-inset-bottom))`.
   - Jika nonaktif, blok alasan wajib muncul tepat di bawah tombol CTA.
5. **Skeleton Loading (`UXR-07`):**
   - Placeholder shimmer untuk Banner (`B2`), Grid Kartu (`B3`), dan CTA (`B5`) saat data dimuat atau di-refresh.
   - Wajib mematuhi `@media (prefers-reduced-motion: reduce)` dengan mengganti animasi shimmer menjadi latar solid statis.
6. **Semantic Modal (`<dialog>`):**
   - Di mobile: *bottom-sheet* (`align-items: flex-end`, sudut atas membulat `16px`) agar tombol *"Ya, Mulai"* dan *"Batal"* mudah dijangkau jempol.
   - Di desktop: modal terpusat di tengah layar (`max-width: 440–560 px`).
