import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CourseDrawer } from './components/CourseDrawer';
import { DashboardView } from './components/DashboardView';
import { ExamSimulationView } from './components/ExamSimulationView';
import { Header } from './components/Header';
import { HelpActions } from './components/HelpActions';
import { LecturerInstructions } from './components/LecturerInstructions';
import {
  AccessHistoryModal,
  AnnouncementModal,
  ContactLecturerModal,
  PreStartModal,
} from './components/Modals';
import { PasswordBlock } from './components/PasswordBlock';
import { PrimaryCtaBar } from './components/PrimaryCtaBar';
import { QuizInfoCards } from './components/QuizInfoCards';
import { SimulatorToolbar } from './components/SimulatorToolbar';
import { SkeletonDetail } from './components/SkeletonDetail';
import { StatusBanner } from './components/StatusBanner';
import { MICROCOPY } from './constants/microcopy';
import {
  BASE_SERVER_TIME_MS,
  COURSES,
  INITIAL_ACCESS_LOGS,
  INITIAL_QUIZZES,
} from './data/mockQuizzes';
import {
  formatWibClock,
  resolveQuizStatus,
  verifyQuizPassword,
} from './domain/quizStatus';
import type {
  AccessLogEntry,
  AppView,
  QuizItem,
  QuizStatusToken,
  ScreenId,
} from './types/quiz';

function formatLogDateWib(utcMs: number): string {
  const wib = new Date(utcMs + 7 * 60 * 60 * 1000);
  const dd = String(wib.getUTCDate()).padStart(2, '0');
  const mm = String(wib.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = wib.getUTCFullYear();
  return `${dd}/${mm}/${yyyy} ${formatWibClock(utcMs)}`;
}

export function App() {
  const [quizzes, setQuizzes] = useState<QuizItem[]>(INITIAL_QUIZZES);
  const [selectedQuizId, setSelectedQuizId] = useState<string>(INITIAL_QUIZZES[0].id);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(COURSES[0].id);
  const [activeView, setActiveView] = useState<AppView>('detail');

  // Simulasi waktu server WIB (independen dari jam perangkat lokal)
  const [serverNowMs, setServerNowMs] = useState<number>(BASE_SERVER_TIME_MS);
  const [networkError, setNetworkError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // State password per kuis
  const [passwordInputs, setPasswordInputs] = useState<Record<string, string>>({});
  const [passwordErrors, setPasswordErrors] = useState<Record<string, boolean>>({});
  const [verifiedQuizIds, setVerifiedQuizIds] = useState<Record<string, boolean>>({});

  // UI overlays & navigasi
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [mobileFrame, setMobileFrame] = useState<boolean>(false);
  const [preStartOpen, setPreStartOpen] = useState<boolean>(false);
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [announcementOpen, setAnnouncementOpen] = useState<boolean>(false);
  const [historyOpen, setHistoryOpen] = useState<boolean>(false);

  // Riwayat Akses Kuis (FR-08)
  const [accessLogs, setAccessLogs] = useState<AccessLogEntry[]>(INITIAL_ACCESS_LOGS);

  const selectedQuiz = useMemo(
    () => quizzes.find((q) => q.id === selectedQuizId) ?? quizzes[0],
    [quizzes, selectedQuizId]
  );

  const selectedCourse = useMemo(
    () => COURSES.find((c) => c.id === selectedQuiz.courseId) ?? COURSES[0],
    [selectedQuiz.courseId]
  );

  const resolved = useMemo(
    () =>
      resolveQuizStatus(selectedQuiz, serverNowMs, {
        networkError,
        passwordVerified: Boolean(verifiedQuizIds[selectedQuiz.id]),
      }),
    [selectedQuiz, serverNowMs, networkError, verifiedQuizIds]
  );

  const addAccessLog = useCallback(
    (action: string, token: QuizStatusToken, statusLabel: string, quizTitle = selectedQuiz.title) => {
      setAccessLogs((prev) => [
        {
          id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          timestampWib: formatLogDateWib(serverNowMs),
          quizTitle,
          statusLabel,
          statusToken: token,
          action,
          deviceSummary: mobileFrame ? 'Simulasi Mobile 360×640' : 'Web Browser Responsif',
        },
        ...prev,
      ]);
    },
    [serverNowMs, selectedQuiz.title, mobileFrame]
  );

  // Detik server real-time (1000ms)
  useEffect(() => {
    const id = window.setInterval(() => {
      setServerNowMs((prev) => prev + 1000);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Catat transisi otomatis ke log jika status berubah menjadi closed saat halaman terbuka
  const prevTokenRef = useRef<QuizStatusToken>(resolved.token);
  useEffect(() => {
    if (prevTokenRef.current !== resolved.token) {
      if (
        resolved.token === 'closed' &&
        (prevTokenRef.current === 'open' ||
          prevTokenRef.current === 'closing-soon' ||
          prevTokenRef.current === 'password-required')
      ) {
        addAccessLog(
          'Status berubah otomatis menjadi DITUTUP saat batas waktu server terlewati',
          'closed',
          'DITUTUP'
        );
        setPreStartOpen(false);
      }
      prevTokenRef.current = resolved.token;
    }
  }, [resolved.token, addAccessLog]);

  const triggerSkeleton = (callback: () => void) => {
    setIsLoading(true);
    window.setTimeout(() => {
      callback();
      setIsLoading(false);
    }, 320);
  };

  const handleOpenQuiz = (quizId: string) => {
    const targetQuiz = quizzes.find((q) => q.id === quizId);
    if (!targetQuiz) return;

    setSelectedQuizId(quizId);
    setSelectedCourseId(targetQuiz.courseId);
    setActiveView('detail');

    triggerSkeleton(() => {
      const nextResolved = resolveQuizStatus(targetQuiz, serverNowMs, {
        networkError,
        passwordVerified: Boolean(verifiedQuizIds[targetQuiz.id]),
      });
      addAccessLog(
        'Membuka halaman detail kuis',
        nextResolved.token,
        nextResolved.label,
        targetQuiz.title
      );
    });
  };

  const handleVerifyPassword = () => {
    const raw = passwordInputs[selectedQuiz.id] ?? '';
    if (verifyQuizPassword(selectedQuiz, raw)) {
      setPasswordErrors((prev) => ({ ...prev, [selectedQuiz.id]: false }));
      setVerifiedQuizIds((prev) => ({ ...prev, [selectedQuiz.id]: true }));
      addAccessLog('Verifikasi password inline berhasil', 'open', 'TERBUKA');
    } else {
      setPasswordErrors((prev) => ({ ...prev, [selectedQuiz.id]: true }));
      setVerifiedQuizIds((prev) => ({ ...prev, [selectedQuiz.id]: false }));
      addAccessLog('Percobaan password salah ditolak', 'password-required', 'PERLU PASSWORD');
    }
  };

  const handleMainCtaAction = () => {
    if (resolved.isRetryAction) {
      triggerSkeleton(() => {
        setNetworkError(false);
        addAccessLog('Muat ulang koneksi jaringan berhasil', 'open', 'TERBUKA');
      });
      return;
    }

    if (resolved.ctaEnabled) {
      setPreStartOpen(true);
    }
  };

  const handleConfirmStartExam = () => {
    setPreStartOpen(false);
    addAccessLog('Memulai sesi pengerjaan kuis (setelah konfirmasi S9)', resolved.token, 'BERLANGSUNG');
    setActiveView('exam-sim');
  };

  const handleFinishExam = () => {
    setQuizzes((prev) =>
      prev.map((q) =>
        q.id === selectedQuiz.id
          ? { ...q, attemptsUsed: Math.min(q.maxAttempts, q.attemptsUsed + 1) }
          : q
      )
    );
    addAccessLog('Menyelesaikan pengerjaan kuis', 'no-attempt', 'KESEMPATAN HABIS');
    setActiveView('detail');
  };

  // Handler Preset Simulator (untuk mendemonstrasikan S1-S9 secara instan)
  const handleSelectPreset = (screen: ScreenId) => {
    setNetworkError(false);

    if (screen === 'S7') {
      setActiveView('dashboard');
      return;
    }

    setActiveView('detail');
    if (screen === 'S1') {
      setServerNowMs(BASE_SERVER_TIME_MS);
      setSelectedQuizId('quiz-1-open');
    } else if (screen === 'S2') {
      setServerNowMs(BASE_SERVER_TIME_MS);
      setSelectedQuizId('quiz-2-pwd');
      setVerifiedQuizIds((prev) => ({ ...prev, 'quiz-2-pwd': false }));
      setPasswordErrors((prev) => ({ ...prev, 'quiz-2-pwd': false }));
      setPasswordInputs((prev) => ({ ...prev, 'quiz-2-pwd': '' }));
    } else if (screen === 'S3') {
      setServerNowMs(BASE_SERVER_TIME_MS);
      setSelectedQuizId('quiz-3-closing');
    } else if (screen === 'S4') {
      // Gunakan Quiz 1 dan majukan waktu server ke 15.35 WIB (lewat tutup 15.30 WIB)
      setSelectedQuizId('quiz-1-open');
      setServerNowMs(Date.UTC(2026, 5, 18, 8, 35, 0));
    } else if (screen === 'S5') {
      setServerNowMs(BASE_SERVER_TIME_MS);
      setSelectedQuizId('quiz-5-no-attempt');
    } else if (screen === 'S6') {
      setServerNowMs(BASE_SERVER_TIME_MS);
      setSelectedQuizId('quiz-6-not-open');
    } else if (screen === 'S8') {
      setSelectedQuizId('quiz-1-open');
      setNetworkError(true);
    } else if (screen === 'S9') {
      setServerNowMs(BASE_SERVER_TIME_MS);
      setSelectedQuizId('quiz-1-open');
      setPreStartOpen(true);
    }
  };

  const handleSetSecondsToClose = (seconds: number) => {
    setNetworkError(false);
    setActiveView('detail');
    const targetQuiz = quizzes.find((q) => q.id === 'quiz-3-closing') ?? selectedQuiz;
    setSelectedQuizId(targetQuiz.id);
    setServerNowMs(targetQuiz.closeAtMs - seconds * 1000);
  };

  const handleResetSimulation = () => {
    setQuizzes(INITIAL_QUIZZES);
    setServerNowMs(BASE_SERVER_TIME_MS);
    setNetworkError(false);
    setVerifiedQuizIds({});
    setPasswordErrors({});
    setPasswordInputs({});
    setSelectedQuizId(INITIAL_QUIZZES[0].id);
    setSelectedCourseId(COURSES[0].id);
    setActiveView('detail');
    setPreStartOpen(false);
  };

  const activePreset: ScreenId = preStartOpen
    ? 'S9'
    : activeView === 'dashboard' || activeView === 'course'
      ? 'S7'
      : resolved.screenId;

  return (
    <div className="app-root">
      <SimulatorToolbar
        activePreset={activePreset}
        networkError={networkError}
        mobileFrame={mobileFrame}
        onSelectPreset={handleSelectPreset}
        onShiftTimeMinutes={(mins) => setServerNowMs((prev) => prev + mins * 60 * 1000)}
        onSetSecondsToClose={handleSetSecondsToClose}
        onToggleNetworkError={() => setNetworkError((prev) => !prev)}
        onToggleMobileFrame={() => setMobileFrame((prev) => !prev)}
        onResetSimulation={handleResetSimulation}
      />

      <div className={`app-viewport-wrapper ${mobileFrame ? 'mode-mobile-frame' : ''}`}>
        <div className="app-window">
          <Header
            serverNowMs={serverNowMs}
            activeView={activeView}
            onOpenDrawer={() => setDrawerOpen(true)}
            onNavigate={(view) => setActiveView(view)}
          />

          <div className="lms-layout">
            <CourseDrawer
              isOpen={drawerOpen}
              courses={COURSES}
              selectedCourseId={selectedCourseId}
              onClose={() => setDrawerOpen(false)}
              onSelectCourse={(courseId) => {
                setSelectedCourseId(courseId);
                setActiveView('course');
              }}
              onOpenAccessHistory={() => setHistoryOpen(true)}
            />

            <main className="lms-main-content" id="mainContent">
              {activeView === 'exam-sim' && (
                <ExamSimulationView quiz={selectedQuiz} onFinish={handleFinishExam} />
              )}

              {(activeView === 'dashboard' || activeView === 'course') && (
                <DashboardView
                  mode={activeView}
                  quizzes={quizzes}
                  courses={COURSES}
                  selectedCourseId={selectedCourseId}
                  serverNowMs={serverNowMs}
                  networkError={networkError}
                  verifiedQuizIds={verifiedQuizIds}
                  onSelectCourse={(id) => {
                    if (id === 'ALL') {
                      setActiveView('dashboard');
                    } else {
                      setSelectedCourseId(id);
                      setActiveView('course');
                    }
                  }}
                  onOpenQuiz={handleOpenQuiz}
                />
              )}

              {activeView === 'detail' && (
                <section className="view-panel" id="viewQuizDetail">
                  {isLoading ? (
                    <SkeletonDetail />
                  ) : (
                    <>
                      {/* B1: Breadcrumb (maks. 2 level di mobile) + Judul */}
                      <div className="quiz-header-block" id="blockB1">
                        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
                          <ol className="breadcrumb-list">
                            <li className="breadcrumb-item">
                              <button
                                type="button"
                                className="breadcrumb-link-btn"
                                onClick={() => setActiveView('course')}
                              >
                                {selectedCourse.code}
                              </button>
                            </li>
                            <li className="breadcrumb-separator" aria-hidden="true">
                              /
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">
                              {selectedQuiz.shortTitle}
                            </li>
                          </ol>
                        </nav>
                        <div className="quiz-title-row">
                          <h1 className="quiz-title">{selectedQuiz.title}</h1>
                        </div>
                      </div>

                      {/* B2: Banner Status Sticky */}
                      <StatusBanner resolved={resolved} />

                      {/* Peringatan durasi vs sisa waktu (FR-06) */}
                      {resolved.isTimeInsufficient && (
                        <div className="warning-alert-box" role="alert">
                          <span className="warning-icon" aria-hidden="true">
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.4"
                            >
                              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                              <line x1="12" y1="9" x2="12" y2="13" />
                              <line x1="12" y1="17" x2="12.01" y2="17" />
                            </svg>
                          </span>
                          <span>
                            <strong>Perhatian:</strong> {MICROCOPY.durationWarning}
                          </span>
                        </div>
                      )}

                      {/* B3: Kartu Informasi Penting */}
                      <QuizInfoCards quiz={selectedQuiz} resolved={resolved} />

                      {/* B4: Blok Password Inline (Kondisional) */}
                      {resolved.showPasswordBlock && (
                        <PasswordBlock
                          passwordInput={passwordInputs[selectedQuiz.id] ?? ''}
                          passwordError={Boolean(passwordErrors[selectedQuiz.id])}
                          passwordVerified={Boolean(verifiedQuizIds[selectedQuiz.id])}
                          onChangePassword={(val) => {
                            setPasswordInputs((prev) => ({ ...prev, [selectedQuiz.id]: val }));
                            if (passwordErrors[selectedQuiz.id]) {
                              setPasswordErrors((prev) => ({ ...prev, [selectedQuiz.id]: false }));
                            }
                          }}
                          onSubmitPassword={handleVerifyPassword}
                          onOpenAnnouncement={() => setAnnouncementOpen(true)}
                        />
                      )}

                      {/* B5: CTA Utama (Sticky bottom di mobile) */}
                      <PrimaryCtaBar resolved={resolved} onAction={handleMainCtaAction} />

                      {/* B6: Instruksi Dosen Lengkap (Collapsible, default tertutup) */}
                      <LecturerInstructions
                        lecturerName={selectedCourse.lecturer}
                        instructions={selectedQuiz.instructions}
                      />

                      {/* B7: Bantuan — Hubungi Dosen & Kembali ke Mata Kuliah */}
                      <HelpActions
                        onContactLecturer={() => {
                          addAccessLog(
                            'Membuka dialog Hubungi Dosen',
                            resolved.token,
                            resolved.label
                          );
                          setContactOpen(true);
                        }}
                        onBackToCourse={() => setActiveView('course')}
                        onOpenAccessHistory={() => setHistoryOpen(true)}
                      />
                    </>
                  )}
                </section>
              )}
            </main>
          </div>

          <footer className="lms-footer">
            <p>© 2026 Universitas Muhammadiyah Malang — LMS UMM (Quiz Clarity · UX-Driven)</p>
          </footer>
        </div>
      </div>

      {/* Native <dialog> Modals */}
      <PreStartModal
        open={preStartOpen}
        quiz={selectedQuiz}
        course={selectedCourse}
        resolved={resolved}
        onCancel={() => {
          setPreStartOpen(false);
          addAccessLog(
            'Membatalkan konfirmasi mulai (kesempatan tetap utuh)',
            resolved.token,
            resolved.label
          );
        }}
        onConfirm={handleConfirmStartExam}
      />

      <ContactLecturerModal
        open={contactOpen}
        quiz={selectedQuiz}
        course={selectedCourse}
        resolved={resolved}
        onClose={() => setContactOpen(false)}
      />

      <AnnouncementModal
        open={announcementOpen}
        course={selectedCourse}
        onClose={() => setAnnouncementOpen(false)}
      />

      <AccessHistoryModal
        open={historyOpen}
        logs={accessLogs}
        onClose={() => setHistoryOpen(false)}
      />
    </div>
  );
}

export default App;
