import { MICROCOPY } from '../constants/microcopy';
import { STATUS_TOKENS } from '../constants/tokens';
import type { QuizItem, ResolvedQuizState } from '../types/quiz';

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
const CLOSING_SOON_THRESHOLD_SEC = 60 * 60; // 60 menit

const HARI_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'] as const;
const BULAN_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const;

function getWibParts(utcMs: number) {
  const wibDate = new Date(utcMs + WIB_OFFSET_MS);
  return {
    dayName: HARI_ID[wibDate.getUTCDay()],
    day: wibDate.getUTCDate(),
    monthName: BULAN_ID[wibDate.getUTCMonth()],
    year: wibDate.getUTCFullYear(),
    hours: String(wibDate.getUTCHours()).padStart(2, '0'),
    minutes: String(wibDate.getUTCMinutes()).padStart(2, '0'),
    seconds: String(wibDate.getUTCSeconds()).padStart(2, '0'),
  };
}

/** Format baku kartu/banner: "Kamis, 18 Juni 2026 · 15.30 WIB" */
export function formatWibDateTime(utcMs: number): string {
  const p = getWibParts(utcMs);
  return `${p.dayName}, ${p.day} ${p.monthName} ${p.year} · ${p.hours}.${p.minutes} WIB`;
}

/** Format baku narasi kalimat: "Kamis, 18 Juni 2026 pukul 15.30 WIB" */
export function formatWibNarrative(utcMs: number): string {
  const p = getWibParts(utcMs);
  return `${p.dayName}, ${p.day} ${p.monthName} ${p.year} pukul ${p.hours}.${p.minutes} WIB`;
}

/** Format jam server ringkas di header: "13.15.27 WIB" */
export function formatWibClock(utcMs: number): string {
  const p = getWibParts(utcMs);
  return `${p.hours}.${p.minutes}.${p.seconds} WIB`;
}

/** Format timestamp pembaruan badge Dashboard: "Status per 13.15 WIB" */
export function formatStatusUpdatedAt(utcMs: number): string {
  const p = getWibParts(utcMs);
  return `Status per ${p.hours}.${p.minutes} WIB`;
}

/** Format hitung mundur "HH:MM:SS" */
export function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(clamped / 3600);
  const m = Math.floor((clamped % 3600) / 60);
  const s = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Verifikasi password secara aman tanpa menyimpan atau mengekspos teks password terbuka.
 * Menggunakan FNV-1a 32-bit digest sederhana agar tidak ada string literal password di bundle UI.
 */
export function hashPasswordDigest(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export function verifyQuizPassword(quiz: QuizItem, rawInput: string): boolean {
  if (!quiz.requiresPassword || !quiz.expectedPasswordDigest) return true;
  return hashPasswordDigest(rawInput.trim()) === quiz.expectedPasswordDigest;
}

export interface ResolveStatusOptions {
  networkError?: boolean;
  passwordVerified?: boolean;
}

/**
 * Single Source of Truth (FR-01 & FR-02):
 * Menentukan seluruh status, banner, CTA, peringatan durasi, dan visibilitas blok password
 * berdasarkan waktu server WIB.
 */
export function resolveQuizStatus(
  quiz: QuizItem,
  serverNowMs: number,
  options: ResolveStatusOptions = {}
): ResolvedQuizState {
  const { networkError = false, passwordVerified = false } = options;
  const remainingAttempts = Math.max(0, quiz.maxAttempts - quiz.attemptsUsed);

  // 1. Gangguan Jaringan / Offline (S8)
  if (networkError) {
    return {
      token: 'unknown',
      screenId: 'S8',
      label: STATUS_TOKENS.unknown.label,
      bannerTimerText: 'Koneksi Terputus',
      bannerSubtext: MICROCOPY.networkError,
      ctaText: MICROCOPY.cta.retry,
      ctaEnabled: true,
      ctaReason: MICROCOPY.networkError,
      showPasswordBlock: false,
      isClosingSoon: false,
      isTimeInsufficient: false,
      remainingSeconds: 0,
      remainingAttempts,
      isRetryAction: true,
    };
  }

  // 2. Belum Dibuka (S6)
  if (serverNowMs < quiz.openAtMs) {
    const secUntilOpen = Math.ceil((quiz.openAtMs - serverNowMs) / 1000);
    return {
      token: 'not-open-yet',
      screenId: 'S6',
      label: STATUS_TOKENS['not-open-yet'].label,
      bannerTimerText: `Mulai ${formatWibDateTime(quiz.openAtMs)}`,
      bannerSubtext: `Dibuka dalam ${formatCountdown(secUntilOpen)} · Tombol mulai aktif otomatis saat waktu tiba.`,
      ctaText: MICROCOPY.cta.unavailable,
      ctaEnabled: false,
      ctaReason: MICROCOPY.notOpenReason(formatWibNarrative(quiz.openAtMs)),
      showPasswordBlock: false,
      isClosingSoon: false,
      isTimeInsufficient: false,
      remainingSeconds: secUntilOpen,
      remainingAttempts,
      isRetryAction: false,
    };
  }

  // 3. Sudah Ditutup (S4)
  if (serverNowMs >= quiz.closeAtMs) {
    return {
      token: 'closed',
      screenId: 'S4',
      label: STATUS_TOKENS.closed.label,
      bannerTimerText: `sejak ${formatWibDateTime(quiz.closeAtMs)}`,
      bannerSubtext: 'Waktu pengerjaan telah berakhir. Pengiriman jawaban baru tidak lagi diterima.',
      ctaText: MICROCOPY.cta.unavailable,
      ctaEnabled: false,
      ctaReason: MICROCOPY.closedReason(formatWibNarrative(quiz.closeAtMs)),
      showPasswordBlock: false,
      isClosingSoon: false,
      isTimeInsufficient: false,
      remainingSeconds: 0,
      remainingAttempts,
      isRetryAction: false,
    };
  }

  // 4. Kesempatan Habis (S5)
  if (quiz.attemptsUsed >= quiz.maxAttempts) {
    return {
      token: 'no-attempt',
      screenId: 'S5',
      label: STATUS_TOKENS['no-attempt'].label,
      bannerTimerText: `${quiz.attemptsUsed} dari ${quiz.maxAttempts} digunakan`,
      bannerSubtext: 'Anda telah menyelesaikan seluruh kesempatan pengerjaan kuis ini.',
      ctaText: MICROCOPY.cta.unavailable,
      ctaEnabled: false,
      ctaReason: MICROCOPY.noAttemptReason(quiz.attemptsUsed, quiz.maxAttempts),
      showPasswordBlock: false,
      isClosingSoon: false,
      isTimeInsufficient: false,
      remainingSeconds: 0,
      remainingAttempts: 0,
      isRetryAction: false,
    };
  }

  const remainingSeconds = Math.max(0, Math.floor((quiz.closeAtMs - serverNowMs) / 1000));
  const isClosingSoon = remainingSeconds <= CLOSING_SOON_THRESHOLD_SEC;
  const isTimeInsufficient = remainingSeconds < quiz.durationMinutes * 60;

  // 5. Terbuka + Perlu Password (S2)
  if (quiz.requiresPassword && !passwordVerified) {
    return {
      token: 'password-required',
      screenId: 'S2',
      label: isClosingSoon
        ? `${STATUS_TOKENS['password-required'].label} · SEGERA DITUTUP`
        : STATUS_TOKENS['password-required'].label,
      bannerTimerText: `ditutup dalam ${formatCountdown(remainingSeconds)}`,
      bannerSubtext:
        'Kuis sudah dibuka. Masukkan password resmi dari dosen tepat di atas tombol mulai.',
      ctaText: MICROCOPY.cta.start,
      ctaEnabled: false,
      ctaReason: 'Masukkan password kuis yang valid di atas untuk mengaktifkan tombol mulai.',
      showPasswordBlock: true,
      isClosingSoon,
      isTimeInsufficient,
      remainingSeconds,
      remainingAttempts,
      isRetryAction: false,
    };
  }

  // 6. Segera Ditutup <= 60 menit (S3)
  if (isClosingSoon) {
    return {
      token: 'closing-soon',
      screenId: 'S3',
      label: STATUS_TOKENS['closing-soon'].label,
      bannerTimerText: `sisa ${formatCountdown(remainingSeconds)}`,
      bannerSubtext: 'Batas waktu penutupan kurang dari 60 menit. Segera mulai pengerjaan.',
      ctaText: MICROCOPY.cta.start,
      ctaEnabled: true,
      ctaReason: '',
      showPasswordBlock: quiz.requiresPassword,
      isClosingSoon: true,
      isTimeInsufficient,
      remainingSeconds,
      remainingAttempts,
      isRetryAction: false,
    };
  }

  // 7. Terbuka Normal (S1)
  return {
    token: 'open',
    screenId: 'S1',
    label: STATUS_TOKENS.open.label,
    bannerTimerText: `ditutup dalam ${formatCountdown(remainingSeconds)}`,
    bannerSubtext: 'Kuis tersedia untuk dikerjakan. Pastikan koneksi internet Anda stabil.',
    ctaText: MICROCOPY.cta.start,
    ctaEnabled: true,
    ctaReason: '',
    showPasswordBlock: quiz.requiresPassword,
    isClosingSoon: false,
    isTimeInsufficient,
    remainingSeconds,
    remainingAttempts,
    isRetryAction: false,
  };
}
