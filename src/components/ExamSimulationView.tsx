import { useEffect, useState } from 'react';
import { formatCountdown } from '../domain/quizStatus';
import type { QuizItem } from '../types/quiz';

interface ExamSimulationViewProps {
  quiz: QuizItem;
  onFinish: () => void;
}

const SAMPLE_QUESTIONS = [
  {
    id: 'q1',
    prompt: 'Tujuan utama penyusunan dokumen Software Requirements Specification (SRS) adalah...',
    options: [
      'Menjadi acuan kesepakatan kebutuhan fungsional dan non-fungsional antara pemangku kepentingan dan tim pengembang.',
      'Menentukan harga jual perangkat lunak di pasar ritel.',
      'Menuliskan seluruh kode sumber aplikasi beserta konfigurasi basis data secara lengkap.',
    ],
  },
  {
    id: 'q2',
    prompt: 'Pada arsitektur informasi mobile-first, informasi status akses kuis ditempatkan di area atas layar agar...',
    options: [
      'Mahasiswa dapat memastikan kelayakan akses dalam ≤ 5 detik sebelum menekan tombol mulai.',
      'Halaman terlihat lebih panjang ketika digulir oleh pengguna.',
      'Password kuis dapat dibaca secara terbuka tanpa perlu verifikasi.',
    ],
  },
];

export function ExamSimulationView({ quiz, onFinish }: ExamSimulationViewProps) {
  const [secondsLeft, setSecondsLeft] = useState(quiz.durationMinutes * 60);
  const [answers, setAnswers] = useState<Record<string, number>>({ q1: 0, q2: 0 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          onFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [onFinish]);

  return (
    <section className="view-panel" aria-labelledby="examSimHeading">
      <div className="exam-sim-banner">
        <div>
          <span className="exam-sim-badge">SIMULASI SESI PENGERJAAN</span>
          <h1 id="examSimHeading" className="quiz-title">
            {quiz.title}
          </h1>
        </div>
        <div className="exam-sim-clock" aria-label={`Sisa waktu ${formatCountdown(secondsLeft)}`}>
          <span className="exam-clock-label">Sisa Waktu</span>
          <strong className="exam-clock-digits">{formatCountdown(secondsLeft)}</strong>
        </div>
      </div>

      <div className="exam-notice-note">
        Simulasi sederhana pengerjaan kuis setelah konfirmasi <strong>&ldquo;Ya, Mulai&rdquo;</strong> pada Modal S9 (mesin pengerjaan Moodle di luar cakupan Non-Goals).
      </div>

      {SAMPLE_QUESTIONS.map((q, index) => (
        <article key={q.id} className="exam-question-card">
          <h2 className="exam-q-title">
            Soal {index + 1} dari {quiz.questionCount}
          </h2>
          <p className="exam-q-prompt">{q.prompt}</p>
          <div className="exam-q-options">
            {q.options.map((opt, optIdx) => (
              <label key={optIdx} className="exam-option-item" htmlFor={`${q.id}-${optIdx}`}>
                <input
                  id={`${q.id}-${optIdx}`}
                  type="radio"
                  name={q.id}
                  checked={answers[q.id] === optIdx}
                  onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </article>
      ))}

      <div className="cta-action-container sticky-cta-mobile">
        <div className="cta-inner">
          <button type="button" className="btn-cta btn-primary" onClick={onFinish}>
            Simpan &amp; Selesaikan Kuis
          </button>
        </div>
      </div>
    </section>
  );
}
