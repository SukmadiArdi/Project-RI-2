# Interaction & State Machine Specification — Quiz Clarity

Dokumen ini mendefinisikan **logika penentuan status berbasis waktu server WIB**, **transisi otomatis tanpa refresh**, **interaksi password inline**, **penanganan jaringan**, serta **katalog microcopy baku** (Bagian 14 PRD).

---

## 1. Waktu Server Resmi & Sinkronisasi (FR-01, FR-02, UXR-06)

- **Sumber Waktu Tunggal:** Aplikasi wajib mensimulasikan jam **Server LMS UMM (WIB / UTC+7)** dan mengabaikan jam sistem perangkat klien untuk penentuan status kuis.
- **Format Tanggal & Jam Baku (UXR-06):**
  - Lengkap: `"Kamis, 18 Juni 2026 · 15.30 WIB"` (atau `"pukul 15.30 WIB"` dalam kalimat narasi).
  - Timestamp pembaruan badge Dashboard/MK: `"Status per 11.02 WIB"`.
  - Countdown: `"HH:MM:SS"` (contoh: `02:14:33` atau `00:39:12`).
- **Konsistensi Lintas Halaman (`FR-02`):**
  - Fungsi/selector penentu status (`resolveQuizStatus(quiz, serverNow)`) digunakan bersama oleh **Dashboard (`S7`)**, **Halaman Mata Kuliah**, dan **Halaman Detail Kuis (`S1`–`S6`, `S8`)**.

---

## 2. State Machine & Transisi Otomatis

### Urutan Prioritas Evaluasi Status
Untuk setiap kuis, evaluasi dilakukan berurutan:
1. Jika `networkError === true` → **`unknown` (`S8`)**
2. Jika `serverNow < openAt` → **`not-open-yet` (`S6`)**
3. Jika `serverNow >= closeAt` → **`closed` (`S4`)**
4. Jika `attemptsUsed >= maxAttempts` → **`no-attempt` (`S5`)**
5. Jika `requiresPassword && !passwordVerified` →
   - Tetap menandai kebutuhan password (**`password-required` / `S2`**) dan menampilkan blok `B4`.
   - Jika `remainingSeconds <= 3600` (`≤ 60 menit`), tampilkan juga peringatan ambang batas penutupan!
6. Jika `remainingSeconds <= 3600` (`≤ 60 menit`) → **`closing-soon` (`S3`)**
7. Selain itu → **`open` (`S1`)**

### Transisi Otomatis Tanpa Refresh
Timer interval berjalan setiap `1000 ms` terhadap simulasi `serverNow`:
- Saat `serverNow` melewati `openAt`: `S6` (`BELUM DIBUKA`) otomatis berubah menjadi `S1`/`S2` dan CTA aktif seketika.
- Saat `remainingSeconds` turun menyentuh `≤ 3600 detik`: `S1` otomatis berubah menjadi `S3` (`SEGERA DITUTUP`).
- Saat `remainingSeconds` menyentuh `0`: `S1`/`S2`/`S3` otomatis berubah menjadi `S4` (`DITUTUP`), blok password ditutup/dinonaktifkan, CTA menjadi nonaktif (`Belum Dapat Dikerjakan`), dan alasan penutupan WIB tampil di bawah CTA.
- **Peringatan Durasi (`FR-06`):** Selama status `S1`/`S2`/`S3` aktif, jika `remainingSeconds < durationMinutes * 60`, sistem otomatis memunculkan kotak peringatan durasi.

---

## 3. Alur Interaksi Kritis

### A. Interaksi Password Inline (`FR-03` & Bagian 15)
1. Kolom input berada di blok `B4` tepat di atas CTA `B5`.
2. **Larangan Keamanan:** Password kuis yang benar **tidak boleh** dirender sebagai teks terbuka atau placeholder di halaman detail kuis.
3. User mengetik password → dapat menekan tombol toggle mata untuk mengintip isian sendiri.
4. Validasi terjadi saat user menekan tombol verifikasi atau menekan CTA / `Enter`:
   - **Jika salah:** Tampilkan pesan error spesifik di bawah input, pertahankan status input agar user bisa langsung memperbaiki tanpa kehilangan konteks atau me-reload halaman.
   - **Jika benar:** Tandai `passwordVerified = true`, aktifkan CTA *"Mulai Mengerjakan"* dan lanjutkan ke modal konfirmasi `S9` (atau aktifkan tombol agar user menekan mulai).
5. Tautan **"Lihat pengumuman dosen"** membuka modal ringkas berisi informasi resmi kanal pengumuman dosen (bukan menampilkan password secara otomatis jika bertentangan dengan kebijakan dosen, atau merujuk ke kanal resmi kelas).

### B. Modal Konfirmasi Pra-Mulai (`S9` — FR-07)
1. Terbuka menggunakan `<dialog>.showModal()` saat user menekan *"Mulai Mengerjakan"* pada kondisi valid.
2. Menampilkan durasi, jumlah soal, sisa kesempatan, dan pesan peringatan wajib.
3. **Tekan `"Batal"` atau `Escape`:** Modal menutup, `attemptsUsed` **tidak berubah**, timer ujian **tidak berjalan**.
4. **Tekan `"Ya, Mulai"`:** Masuk ke simulasi sesi pengerjaan kuis sederhana (timer berjalan mundur dari durasi kuis; setelah submit/selesai, `attemptsUsed` bertambah menjadi `1` dan status berubah ke `S5`).

### C. Ketahanan Jaringan & Skeleton Loading (`UXR-07`, `UXR-08`)
1. Saat berpindah layar ke detail kuis atau memuat ulang data, tampilkan **Skeleton Loading** (`≤ 2 detik`, misalnya `300–500 ms` dalam simulasi).
2. Jika simulasi offline aktif (`S8`): tampilkan banner `STATUS BELUM DIMUAT` dan CTA *"Coba Muat Ulang"*.
3. Klik *"Coba Muat Ulang"*: memicu *skeleton loading*, mencoba ulang pengambilan status server, dan memulihkan state aktual bila jaringan kembali normal.

### D. Bantuan & Riwayat Akses (`FR-05`, `FR-08`)
- Tombol **"Hubungi Dosen"** membuka dialog dengan info dosen pengampu serta draf pesan resmi Bahasa Indonesia (memuat nama, NIM, nama kuis, dan waktu penutupan WIB) dengan tombol salin ke clipboard.
- Tombol **"Kembali ke Mata Kuliah"** mengarahkan user kembali ke tampilan Dashboard/Mata Kuliah (`S7`).
- **Riwayat Akses (`FR-08`):** Setiap pembukaan halaman kuis, percobaan password, penolakan akses karena tutup, dan pengiriman jawaban dicatat dengan stempel waktu server WIB pada log akses resmi pengganti screenshot manual.

---

## 4. Katalog Microcopy Baku (Bagian 14 PRD — WAJIB PERSIS)

Seluruh teks antarmuka wajib berbahasa Indonesia awam, netral, tidak menyalahkan pengguna, dan **bebas dari pesan error teknis Inggris Moodle**.

| Konteks | Teks Baku Wajib |
| :--- | :--- |
| Judul blok info | `Informasi Penting Kuis` |
| Label kartu | `Batas Waktu` · `Durasi Pengerjaan` · `Sisa Kesempatan` · `Jumlah Soal` |
| Blok password | `Kuis ini memerlukan password. Masukkan password yang diberikan dosen Anda.` |
| Tautan password | `Lihat pengumuman dosen` |
| Password salah | `Password belum sesuai. Periksa kembali huruf besar/kecil, atau tanyakan kepada dosen pengampu.` |
| Kuis ditutup | `Kuis ini sudah ditutup sejak Kamis, 18 Juni 2026 pukul 15.30 WIB, sehingga tidak dapat dikerjakan. Bila Anda memiliki izin susulan, hubungi dosen pengampu.` |
| Kesempatan habis | `Anda telah menggunakan seluruh kesempatan pengerjaan kuis ini (1 dari 1).` |
| Belum dibuka | `Kuis ini akan dibuka pada Kamis, 23 April 2026 pukul 11.00 WIB.` |
| Peringatan waktu | `Sisa waktu lebih singkat daripada durasi pengerjaan. Anda mungkin tidak dapat menyelesaikan kuis.` |
| Gagal memuat | `Status kuis belum dapat dimuat. Periksa koneksi Anda, lalu coba muat ulang.` |
| Label CTA & Aksi | `Mulai Mengerjakan` · `Belum Dapat Dikerjakan` · `Kembali ke Mata Kuliah` · `Hubungi Dosen` · `Coba Muat Ulang` |
| Modal konfirmasi (`S9`) | `Anda akan memulai kuis. Waktu pengerjaan 12 menit dan hanya tersedia 1 kesempatan. Waktu mulai berjalan setelah Anda menekan 'Ya, Mulai'. Pastikan koneksi stabil.` |
| Tombol modal (`S9`) | `Ya, Mulai` · `Batal` |
