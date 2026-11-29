import { MICROCOPY } from '../constants/microcopy';
import { formatWibDateTime } from '../domain/quizStatus';
import type { QuizItem, ResolvedQuizState } from '../types/quiz';

interface QuizInfoCardsProps {
  quiz: QuizItem;
  resolved: ResolvedQuizState;
}

export function QuizInfoCards({ quiz, resolved }: QuizInfoCardsProps) {
  const isUnknown = resolved.token === 'unknown';
  const deadlineText = isUnknown ? 'Belum termuat' : formatWibDateTime(quiz.closeAtMs);

  const attemptsText = isUnknown
    ? `- dari ${quiz.maxAttempts}`
    : `${resolved.remainingAttempts} dari ${quiz.maxAttempts}`;

  return (
    <section className="card-info-section" id="blockB3" aria-labelledby="headingCardInfo">
      <div className="section-title-wrap">
        <h2 className="section-title" id="headingCardInfo">
          {MICROCOPY.infoSectionTitle}
        </h2>
        <span className="section-title-badge">WIB</span>
      </div>

      <div className="card-info-grid">
        <div className="info-card">
          <div className="info-card-header">
            <span className="info-card-icon" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </span>
            <span className="info-card-label">{MICROCOPY.cardLabels.deadline}</span>
          </div>
          <div className="info-card-value">{deadlineText}</div>
        </div>

        <div className="info-card">
          <div className="info-card-header">
            <span className="info-card-icon" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </span>
            <span className="info-card-label">{MICROCOPY.cardLabels.duration}</span>
          </div>
          <div className="info-card-value">
            {isUnknown ? '- Menit' : `${quiz.durationMinutes} Menit`}
          </div>
        </div>

        <div className="info-card">
          <div className="info-card-header">
            <span className="info-card-icon" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <polyline points="17 11 19 13 23 9" />
              </svg>
            </span>
            <span className="info-card-label">{MICROCOPY.cardLabels.attempts}</span>
          </div>
          <div className="info-card-value">{attemptsText}</div>
        </div>

        <div className="info-card">
          <div className="info-card-header">
            <span className="info-card-icon" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </span>
            <span className="info-card-label">{MICROCOPY.cardLabels.questions}</span>
          </div>
          <div className="info-card-value">
            {isUnknown ? '- Soal' : `${quiz.questionCount} Soal`}
          </div>
        </div>
      </div>
    </section>
  );
}
