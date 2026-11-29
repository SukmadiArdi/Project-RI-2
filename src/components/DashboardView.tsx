import { STATUS_TOKENS } from '../constants/tokens';
import {
  formatStatusUpdatedAt,
  formatWibDateTime,
  resolveQuizStatus,
} from '../domain/quizStatus';
import type { CourseItem, QuizItem } from '../types/quiz';
import { StatusIcon } from './StatusIcon';

interface DashboardViewProps {
  mode: 'dashboard' | 'course';
  quizzes: QuizItem[];
  courses: CourseItem[];
  selectedCourseId: string;
  serverNowMs: number;
  networkError: boolean;
  verifiedQuizIds: Record<string, boolean>;
  onSelectCourse: (courseId: string) => void;
  onOpenQuiz: (quizId: string) => void;
}

export function DashboardView({
  mode,
  quizzes,
  courses,
  selectedCourseId,
  serverNowMs,
  networkError,
  verifiedQuizIds,
  onSelectCourse,
  onOpenQuiz,
}: DashboardViewProps) {
  const activeCourse = courses.find((c) => c.id === selectedCourseId) ?? courses[0];
  const visibleQuizzes =
    mode === 'course'
      ? quizzes.filter((q) => q.courseId === activeCourse.id)
      : quizzes;

  const updatedText = formatStatusUpdatedAt(serverNowMs);

  return (
    <section className="view-panel" id="viewDashboard">
      <div className="dashboard-header-block">
        <div>
          <h1>
            {mode === 'course'
              ? `${activeCourse.code} — ${activeCourse.name}`
              : 'Dashboard Mahasiswa'}
          </h1>
          <p className="txt-muted">
            {mode === 'course'
              ? `Dosen Pengampu: ${activeCourse.lecturer}`
              : 'Rian Pratama (NIM: 202410370311204) · Semester Genap 2025/2026'}
          </p>
        </div>

        <div className="dash-update-pill">
          <span className="pulse-indicator" aria-hidden="true" />
          <span>{updatedText} · Sinkron Waktu Server</span>
        </div>
      </div>

      {/* Filter cepat mata kuliah saat di Dashboard */}
      <div className="course-filter-chips" role="tablist" aria-label="Filter Mata Kuliah">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'dashboard'}
          className={`filter-chip ${mode === 'dashboard' ? 'active' : ''}`}
          onClick={() => onSelectCourse('ALL')}
        >
          Semua MK
        </button>
        {courses.map((c) => {
          const selected = mode === 'course' && selectedCourseId === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`filter-chip ${selected ? 'active' : ''}`}
              onClick={() => onSelectCourse(c.id)}
            >
              {c.code}
            </button>
          );
        })}
      </div>

      <div className="dash-quiz-grid">
        {visibleQuizzes.length === 0 ? (
          <div className="empty-state-card">
            <p>Belum ada kuis terjadwal pada mata kuliah ini.</p>
          </div>
        ) : (
          visibleQuizzes.map((quiz) => {
            const course = courses.find((c) => c.id === quiz.courseId);
            const resolved = resolveQuizStatus(quiz, serverNowMs, {
              networkError,
              passwordVerified: Boolean(verifiedQuizIds[quiz.id]),
            });
            const tokenDef = STATUS_TOKENS[resolved.token];

            return (
              <article key={quiz.id} className="dash-quiz-card">
                <div className="dash-quiz-card-header">
                  <span className="dash-course-tag">{course?.name ?? quiz.courseId}</span>
                  <span className={`badge-status-pill ${tokenDef.cssModifier}`}>
                    <StatusIcon name={tokenDef.icon} size={13} />
                    <span>{resolved.label}</span>
                  </span>
                </div>

                <h2 className="dash-quiz-name">{quiz.title}</h2>
                <p className="dash-quiz-desc">{quiz.subtitle}</p>

                <div className="dash-quiz-meta-row">
                  <div className="meta-item">
                    <span className="meta-label">
                      {resolved.token === 'not-open-yet' ? 'Dibuka:' : 'Batas Waktu:'}
                    </span>
                    <span className="meta-val">
                      {resolved.token === 'not-open-yet'
                        ? formatWibDateTime(quiz.openAtMs)
                        : formatWibDateTime(quiz.closeAtMs)}
                    </span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Durasi:</span>
                    <span className="meta-val">{quiz.durationMinutes} Menit</span>
                  </div>
                </div>

                <div className="dash-quiz-card-footer">
                  <span className="sync-timestamp">{updatedText}</span>
                  <button
                    type="button"
                    className={`btn-sm ${
                      resolved.ctaEnabled || resolved.token === 'password-required'
                        ? 'btn-primary'
                        : 'btn-secondary'
                    }`}
                    onClick={() => onOpenQuiz(quiz.id)}
                  >
                    Buka Detail Kuis
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
