import { hashPasswordDigest } from '../domain/quizStatus';
import type { AccessLogEntry, CourseItem, QuizItem } from '../types/quiz';

/**
 * Waktu server awal simulasi:
 * Kamis, 18 Juni 2026 pukul 13.15.27 WIB (UTC = 06:15:27Z).
 * Dipilih agar Quiz 1 MK DPL tepat memiliki sisa 02:14:33 menuju 15.30 WIB (sesuai State Matrix PRD).
 */
export const BASE_SERVER_TIME_MS = Date.UTC(2026, 5, 18, 6, 15, 27);

const CLOSE_18_JUNE_1530_WIB = Date.UTC(2026, 5, 18, 8, 30, 0);
const OPEN_18_JUNE_0800_WIB = Date.UTC(2026, 5, 18, 1, 0, 0);

// Digest untuk password pengujian (tidak pernah ditampilkan di UI halaman detail kuis)
const DEMO_PASSWORD_DIGEST = hashPasswordDigest('dpl2026');

export const COURSES: CourseItem[] = [
  {
    id: 'dpl-a',
    code: 'DPL-A',
    name: 'Desain Perangkat Lunak A',
    lecturer: 'Tim Dosen DPL A, M.Kom.',
    lecturerEmail: 'dpl-a@umm.ac.id',
    announcement:
      'Pengumuman resmi kelas DPL A telah dibagikan oleh dosen pengampu melalui grup kelas resmi sebelum sesi kuis dimulai.',
  },
  {
    id: 'ri-c',
    code: 'RI-C',
    name: 'Rekayasa Interaksi C',
    lecturer: 'Dosen Rekayasa Interaksi, M.Kom.',
    lecturerEmail: 'ri-c@umm.ac.id',
    announcement:
      'Kuis Evaluasi Heuristik akan dibuka sesuai jadwal perkuliahan pekan depan tanpa memerlukan password tambahan.',
  },
  {
    id: 'pab-b',
    code: 'PAB-B',
    name: 'Pengembangan Aplikasi Bergerak B',
    lecturer: 'Dosen PAB B, M.T.',
    lecturerEmail: 'pab-b@umm.ac.id',
    announcement: 'Materi praktikum minggu ke-8 sudah tersedia pada modul perkuliahan.',
  },
];

const COMMON_INSTRUCTIONS = [
  'Kuis mencakup materi pertemuan 1 sampai dengan 7 (Analisis Kebutuhan, Flowchart, DFD, dan Pemodelan Sistem).',
  'Timer pengerjaan berjalan otomatis setelah Anda menekan tombol "Ya, Mulai" pada dialog konfirmasi.',
  'Setiap mahasiswa hanya memiliki 1 kali kesempatan pengerjaan sesuai aturan akademik.',
  'Dilarang bekerja sama atau menyebarluaskan soal kuis dalam bentuk apa pun.',
  'Apabila mengalami kendala teknis atau izin susulan, segera gunakan tombol "Hubungi Dosen" dengan menyertakan catatan riwayat akses resmi.',
];

export const INITIAL_QUIZZES: QuizItem[] = [
  {
    id: 'quiz-1-open',
    courseId: 'dpl-a',
    title: 'Quiz 1 MK DPL',
    shortTitle: 'Quiz 1',
    subtitle: 'Evaluasi Konsep Analisis & Pemodelan Sistem',
    openAtMs: OPEN_18_JUNE_0800_WIB,
    closeAtMs: CLOSE_18_JUNE_1530_WIB, // Sisa 02:14:33 -> S1
    durationMinutes: 12,
    maxAttempts: 1,
    attemptsUsed: 0,
    questionCount: 20,
    requiresPassword: false,
    instructions: COMMON_INSTRUCTIONS,
  },
  {
    id: 'quiz-2-pwd',
    courseId: 'dpl-a',
    title: 'Quiz 2 MK DPL — Arsitektur MVC',
    shortTitle: 'Quiz 2 (Password)',
    subtitle: 'Evaluasi Pola Arsitektur Perangkat Lunak',
    openAtMs: OPEN_18_JUNE_0800_WIB,
    closeAtMs: CLOSE_18_JUNE_1530_WIB,
    durationMinutes: 12,
    maxAttempts: 1,
    attemptsUsed: 0,
    questionCount: 20,
    requiresPassword: true,
    expectedPasswordDigest: DEMO_PASSWORD_DIGEST, // S2
    instructions: COMMON_INSTRUCTIONS,
  },
  {
    id: 'quiz-3-closing',
    courseId: 'dpl-a',
    title: 'Quiz 3 MK DPL — Data Flow Diagram',
    shortTitle: 'Quiz 3 (Segera Tutup)',
    subtitle: 'Evaluasi Pemodelan Aliran Data',
    openAtMs: OPEN_18_JUNE_0800_WIB,
    closeAtMs: BASE_SERVER_TIME_MS + 39 * 60 * 1000 + 12 * 1000, // Sisa 00:39:12 -> S3
    durationMinutes: 12,
    maxAttempts: 1,
    attemptsUsed: 0,
    questionCount: 20,
    requiresPassword: false,
    instructions: COMMON_INSTRUCTIONS,
  },
  {
    id: 'quiz-4-closed',
    courseId: 'dpl-a',
    title: 'Quiz 1 MK DPL (Susulan)',
    shortTitle: 'Quiz 1 (Susulan)',
    subtitle: 'Sesi Susulan Periode Reguler',
    openAtMs: Date.UTC(2026, 5, 17, 1, 0, 0),
    closeAtMs: Date.UTC(2026, 5, 18, 6, 0, 0), // 13.00 WIB -> sudah tutup 15 mnt lalu, atau saat preset S4 pakai 18 Juni 15.30 WIB
    durationMinutes: 12,
    maxAttempts: 1,
    attemptsUsed: 0,
    questionCount: 20,
    requiresPassword: false,
    instructions: COMMON_INSTRUCTIONS,
  },
  {
    id: 'quiz-5-no-attempt',
    courseId: 'dpl-a',
    title: 'Pre-Test Analisis Kebutuhan',
    shortTitle: 'Pre-Test',
    subtitle: 'Asesmen Diagnostik Awal Semester',
    openAtMs: OPEN_18_JUNE_0800_WIB,
    closeAtMs: CLOSE_18_JUNE_1530_WIB,
    durationMinutes: 12,
    maxAttempts: 1,
    attemptsUsed: 1, // S5: 1 dari 1 digunakan
    questionCount: 15,
    requiresPassword: false,
    instructions: COMMON_INSTRUCTIONS,
  },
  {
    id: 'quiz-6-not-open',
    courseId: 'ri-c',
    title: 'Kuis Evaluasi Heuristik',
    shortTitle: 'Kuis Heuristik',
    subtitle: '10 Prinsip Usability Nielsen',
    openAtMs: Date.UTC(2026, 5, 25, 4, 0, 0), // Kamis, 25 Juni 2026 · 11.00 WIB
    closeAtMs: Date.UTC(2026, 5, 25, 9, 0, 0),
    durationMinutes: 20,
    maxAttempts: 1,
    attemptsUsed: 0,
    questionCount: 25,
    requiresPassword: false,
    instructions: COMMON_INSTRUCTIONS,
  },
];

export const INITIAL_ACCESS_LOGS: AccessLogEntry[] = [
  {
    id: 'log-init-1',
    timestampWib: '18/06/2026 13.10.05 WIB',
    quizTitle: 'Quiz 1 MK DPL (Susulan)',
    statusLabel: 'DITUTUP',
    statusToken: 'closed',
    action: 'Membuka halaman detail kuis (akses ditolak karena waktu tutup terlewati)',
    deviceSummary: 'Chrome Android · Mobile 360×640',
  },
  {
    id: 'log-init-2',
    timestampWib: '18/06/2026 13.12.40 WIB',
    quizTitle: 'Pre-Test Analisis Kebutuhan',
    statusLabel: 'KESEMPATAN HABIS',
    statusToken: 'no-attempt',
    action: 'Meninjau status sisa kesempatan (1 dari 1 digunakan)',
    deviceSummary: 'Chrome Android · Mobile 360×640',
  },
];
