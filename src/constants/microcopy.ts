export const MICROCOPY = {
  // B3: Kartu Informasi Penting
  infoSectionTitle: 'Informasi Penting Kuis',
  cardLabels: {
    deadline: 'Batas Waktu',
    duration: 'Durasi Pengerjaan',
    attempts: 'Sisa Kesempatan',
    questions: 'Jumlah Soal',
  },

  // B4: Blok Password Inline
  passwordPrompt:
    'Kuis ini memerlukan password. Masukkan password yang diberikan dosen Anda.',
  passwordAnnouncementLink: 'Lihat pengumuman dosen',
  passwordError:
    'Password belum sesuai. Periksa kembali huruf besar/kecil, atau tanyakan kepada dosen pengampu.',
  passwordVerifiedNote:
    'Password terverifikasi. Silakan tekan tombol "Mulai Mengerjakan" di bawah.',

  // Alasan kegagalan & peringatan (Bagian 14 PRD — persis kata per kata)
  closedReason: (closedAtNarrative: string): string =>
    `Kuis ini sudah ditutup sejak ${closedAtNarrative}, sehingga tidak dapat dikerjakan. Bila Anda memiliki izin susulan, hubungi dosen pengampu.`,
  noAttemptReason: (used: number, max: number): string =>
    `Anda telah menggunakan seluruh kesempatan pengerjaan kuis ini (${used} dari ${max}).`,
  notOpenReason: (openAtNarrative: string): string =>
    `Kuis ini akan dibuka pada ${openAtNarrative}.`,
  durationWarning:
    'Sisa waktu lebih singkat daripada durasi pengerjaan. Anda mungkin tidak dapat menyelesaikan kuis.',
  networkError:
    'Status kuis belum dapat dimuat. Periksa koneksi Anda, lalu coba muat ulang.',

  // B5 & B7: CTA & Bantuan
  cta: {
    start: 'Mulai Mengerjakan',
    unavailable: 'Belum Dapat Dikerjakan',
    backToCourse: 'Kembali ke Mata Kuliah',
    contactLecturer: 'Hubungi Dosen',
    retry: 'Coba Muat Ulang',
  },

  // S9: Modal Konfirmasi Pra-Mulai
  modalConfirmMessage: (durationMinutes: number, remainingAttempts: number): string =>
    `Anda akan memulai kuis. Waktu pengerjaan ${durationMinutes} menit dan hanya tersedia ${remainingAttempts} kesempatan. Waktu mulai berjalan setelah Anda menekan 'Ya, Mulai'. Pastikan koneksi stabil.`,
  modalButtons: {
    proceed: 'Ya, Mulai',
    cancel: 'Batal',
  },
} as const;
