export type QuizStatusToken =
  | 'open'
  | 'password-required'
  | 'closing-soon'
  | 'closed'
  | 'no-attempt'
  | 'not-open-yet'
  | 'unknown';

export type ScreenId = 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6' | 'S7' | 'S8' | 'S9';

export type AppView = 'detail' | 'dashboard' | 'course' | 'exam-sim';

export interface CourseItem {
  id: string;
  code: string;
  name: string;
  lecturer: string;
  lecturerEmail: string;
  announcement: string;
}

export interface QuizItem {
  id: string;
  courseId: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  openAtMs: number;
  closeAtMs: number;
  durationMinutes: number;
  maxAttempts: number;
  attemptsUsed: number;
  questionCount: number;
  requiresPassword: boolean;
  /** Password verifier hash/digest — tidak pernah disimpan atau dirender sebagai teks terbuka di DOM */
  expectedPasswordDigest?: string;
  instructions: string[];
}

export interface ResolvedQuizState {
  token: QuizStatusToken;
  screenId: Exclude<ScreenId, 'S7' | 'S9'>;
  label: string;
  bannerTimerText: string;
  bannerSubtext: string;
  ctaText: string;
  ctaEnabled: boolean;
  ctaReason: string;
  showPasswordBlock: boolean;
  isClosingSoon: boolean;
  isTimeInsufficient: boolean;
  remainingSeconds: number;
  remainingAttempts: number;
  isRetryAction: boolean;
}

export interface AccessLogEntry {
  id: string;
  timestampWib: string;
  quizTitle: string;
  statusLabel: string;
  statusToken: QuizStatusToken;
  action: string;
  deviceSummary: string;
}
