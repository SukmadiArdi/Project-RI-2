import type { QuizStatusToken } from '../types/quiz';

export type StatusIconName =
  | 'check'
  | 'key'
  | 'hourglass'
  | 'lock'
  | 'clock'
  | 'x-circle'
  | 'help-circle';

export interface StatusDesignToken {
  token: QuizStatusToken;
  label: string;
  icon: StatusIconName;
  cssModifier: string;
  bgHex: string;
  borderHex: string;
  textHex: string;
  accentHex: string;
}

export const STATUS_TOKENS: Record<QuizStatusToken, StatusDesignToken> = {
  open: {
    token: 'open',
    label: 'TERBUKA',
    icon: 'check',
    cssModifier: 'state-open',
    bgHex: '#ECFDF5',
    borderHex: '#10B981',
    textHex: '#064E3B',
    accentHex: '#059669',
  },
  'password-required': {
    token: 'password-required',
    label: 'PERLU PASSWORD',
    icon: 'key',
    cssModifier: 'state-password-required',
    bgHex: '#EFF6FF',
    borderHex: '#3B82F6',
    textHex: '#1E3A8A',
    accentHex: '#2563EB',
  },
  'closing-soon': {
    token: 'closing-soon',
    label: 'SEGERA DITUTUP',
    icon: 'hourglass',
    cssModifier: 'state-closing-soon',
    bgHex: '#FFFBEB',
    borderHex: '#F59E0B',
    textHex: '#78350F',
    accentHex: '#D97706',
  },
  closed: {
    token: 'closed',
    label: 'DITUTUP',
    icon: 'lock',
    cssModifier: 'state-closed',
    bgHex: '#FEF2F2',
    borderHex: '#EF4444',
    textHex: '#7F1D1D',
    accentHex: '#DC2626',
  },
  'not-open-yet': {
    token: 'not-open-yet',
    label: 'BELUM DIBUKA',
    icon: 'clock',
    cssModifier: 'state-not-open-yet',
    bgHex: '#F8FAFC',
    borderHex: '#94A3B8',
    textHex: '#1E293B',
    accentHex: '#64748B',
  },
  'no-attempt': {
    token: 'no-attempt',
    label: 'KESEMPATAN HABIS',
    icon: 'x-circle',
    cssModifier: 'state-no-attempt',
    bgHex: '#F3F4F6',
    borderHex: '#6B7280',
    textHex: '#1F2937',
    accentHex: '#4B5563',
  },
  unknown: {
    token: 'unknown',
    label: 'STATUS BELUM DIMUAT',
    icon: 'help-circle',
    cssModifier: 'state-unknown',
    bgHex: '#FAF5FF',
    borderHex: '#A855F7',
    textHex: '#581C87',
    accentHex: '#7E22CE',
  },
};
