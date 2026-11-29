import { describe, expect, it } from 'vitest';
import { MICROCOPY } from '../src/constants/microcopy';
import { BASE_SERVER_TIME_MS, INITIAL_QUIZZES } from '../src/data/mockQuizzes';
import {
  formatStatusUpdatedAt,
  formatWibDateTime,
  resolveQuizStatus,
  verifyQuizPassword,
} from '../src/domain/quizStatus';

describe('resolveQuizStatus (FR-01, FR-02, FR-03, FR-06, UXR-06)', () => {
  const openQuiz = INITIAL_QUIZZES.find((q) => q.id === 'quiz-1-open')!;
  const pwdQuiz = INITIAL_QUIZZES.find((q) => q.id === 'quiz-2-pwd')!;
  const closingQuiz = INITIAL_QUIZZES.find((q) => q.id === 'quiz-3-closing')!;
  const noAttemptQuiz = INITIAL_QUIZZES.find((q) => q.id === 'quiz-5-no-attempt')!;
  const notOpenQuiz = INITIAL_QUIZZES.find((q) => q.id === 'quiz-6-not-open')!;

  it('menghasilkan state S1 (open) ketika masih > 60 menit sebelum tutup', () => {
    const res = resolveQuizStatus(openQuiz, BASE_SERVER_TIME_MS);
    expect(res.token).toBe('open');
    expect(res.screenId).toBe('S1');
    expect(res.ctaEnabled).toBe(true);
    expect(res.ctaText).toBe(MICROCOPY.cta.start);
    expect(res.bannerTimerText).toBe('ditutup dalam 02:14:33');
  });

  it('menghasilkan state S2 (password-required) dan aktif setelah password valid', () => {
    const locked = resolveQuizStatus(pwdQuiz, BASE_SERVER_TIME_MS, { passwordVerified: false });
    expect(locked.token).toBe('password-required');
    expect(locked.screenId).toBe('S2');
    expect(locked.ctaEnabled).toBe(false);
    expect(locked.showPasswordBlock).toBe(true);

    expect(verifyQuizPassword(pwdQuiz, 'salah')).toBe(false);
    expect(verifyQuizPassword(pwdQuiz, 'dpl2026')).toBe(true);

    const unlocked = resolveQuizStatus(pwdQuiz, BASE_SERVER_TIME_MS, { passwordVerified: true });
    expect(unlocked.token).toBe('open');
    expect(unlocked.ctaEnabled).toBe(true);
  });

  it('menghasilkan state S3 (closing-soon) jika sisa <= 60 menit dan menandai peringatan durasi', () => {
    const res = resolveQuizStatus(closingQuiz, BASE_SERVER_TIME_MS);
    expect(res.token).toBe('closing-soon');
    expect(res.screenId).toBe('S3');
    expect(res.isClosingSoon).toBe(true);
    expect(res.isTimeInsufficient).toBe(false);

    // Geser server time menjadi 5 menit sebelum tutup (< durasi 12 menit)
    const fiveMinBeforeClose = closingQuiz.closeAtMs - 5 * 60 * 1000;
    const tight = resolveQuizStatus(closingQuiz, fiveMinBeforeClose);
    expect(tight.token).toBe('closing-soon');
    expect(tight.isTimeInsufficient).toBe(true);
  });

  it('otomatis berpindah ke S4 (closed) begitu waktu server >= waktu tutup', () => {
    const afterClose = openQuiz.closeAtMs;
    const res = resolveQuizStatus(openQuiz, afterClose);
    expect(res.token).toBe('closed');
    expect(res.screenId).toBe('S4');
    expect(res.ctaEnabled).toBe(false);
    expect(res.ctaText).toBe(MICROCOPY.cta.unavailable);
    expect(res.ctaReason).toContain('Kamis, 18 Juni 2026 pukul 15.30 WIB');
    expect(res.ctaReason).not.toContain('This quiz closed');
  });

  it('menghasilkan S5 (no-attempt) jika kesempatan habis', () => {
    const res = resolveQuizStatus(noAttemptQuiz, BASE_SERVER_TIME_MS);
    expect(res.token).toBe('no-attempt');
    expect(res.screenId).toBe('S5');
    expect(res.ctaEnabled).toBe(false);
    expect(res.ctaReason).toBe(
      'Anda telah menggunakan seluruh kesempatan pengerjaan kuis ini (1 dari 1).'
    );
  });

  it('menghasilkan S6 (not-open-yet) jika belum masuk waktu buka', () => {
    const res = resolveQuizStatus(notOpenQuiz, BASE_SERVER_TIME_MS);
    expect(res.token).toBe('not-open-yet');
    expect(res.screenId).toBe('S6');
    expect(res.ctaEnabled).toBe(false);
    expect(res.ctaReason).toContain('WIB');
  });

  it('menghasilkan S8 (unknown) dengan tombol Coba Muat Ulang saat networkError aktif', () => {
    const res = resolveQuizStatus(openQuiz, BASE_SERVER_TIME_MS, { networkError: true });
    expect(res.token).toBe('unknown');
    expect(res.screenId).toBe('S8');
    expect(res.isRetryAction).toBe(true);
    expect(res.ctaText).toBe(MICROCOPY.cta.retry);
    expect(res.ctaEnabled).toBe(true);
  });

  it('memformat tanggal dan waktu dalam zona WIB eksplisit', () => {
    expect(formatWibDateTime(openQuiz.closeAtMs)).toBe('Kamis, 18 Juni 2026 · 15.30 WIB');
    expect(formatStatusUpdatedAt(BASE_SERVER_TIME_MS)).toBe('Status per 13.15 WIB');
  });
});
