import { useEffect, useRef, useState } from 'react';
import { MICROCOPY } from '../constants/microcopy';
import { STATUS_TOKENS } from '../constants/tokens';
import { formatWibNarrative } from '../domain/quizStatus';
import type { AccessLogEntry, CourseItem, QuizItem, ResolvedQuizState } from '../types/quiz';

interface NativeDialogProps {
  open: boolean;
  onClose: () => void;
  ariaLabelledBy: string;
  wide?: boolean;
  children: React.ReactNode;
}

function NativeDialog({
  open,
  onClose,
  ariaLabelledBy,
  wide = false,
  children,
}: NativeDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (open) {
      if (typeof el.showModal === 'function') {
        if (!el.open) {
          try {
            el.showModal();
          } catch {
            el.setAttribute('open', '');
          }
        }
      } else {
        el.setAttribute('open', '');
      }
      document.body.style.overflow = 'hidden';
    } else {
      if (typeof el.close === 'function' && el.open) {
        el.close();
      } else {
        el.removeAttribute('open');
      }
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={ref}
      className="modal-overlay"
      aria-labelledby={ariaLabelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className={`modal-dialog ${wide ? 'modal-wide' : ''}`}>{children}</div>
    </dialog>
  );
}

/* ==========================================================
   MODAL S9: KONFIRMASI PRA-MULAI (FR-07)
   ========================================================== */
interface PreStartModalProps {
  open: boolean;
  quiz: QuizItem;
  course: CourseItem;
  resolved: ResolvedQuizState;
  onCancel: () => void;
  onConfirm: () => void;
}

export function PreStartModal({
  open,
  quiz,
  course,
  resolved,
  onCancel,
  onConfirm,
}: PreStartModalProps) {
  return (
    <NativeDialog open={open} onClose={onCancel} ariaLabelledBy="modalConfirmTitle">
      <div className="modal-header">
        <div className="modal-icon-badge" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </div>
        <h3 className="modal-title" id="modalConfirmTitle">
          Konfirmasi Mulai Kuis
        </h3>
      </div>

      <div className="modal-body">
        <div className="modal-notice-box">
          <p>{MICROCOPY.modalConfirmMessage(quiz.durationMinutes, resolved.remainingAttempts)}</p>
        </div>

        <div className="modal-summary-list">
          <div className="modal-summary-item">
            <span>Mata Kuliah</span>
            <strong>{course.name}</strong>
          </div>
          <div className="modal-summary-item">
            <span>Nama Kuis</span>
            <strong>{quiz.title}</strong>
          </div>
          <div className="modal-summary-item">
            <span>Durasi</span>
            <strong className="text-primary">{quiz.durationMinutes} Menit</strong>
          </div>
          <div className="modal-summary-item">
            <span>Jumlah Soal</span>
            <strong>{quiz.questionCount} Soal</strong>
          </div>
          <div className="modal-summary-item">
            <span>Sisa Kesempatan</span>
            <strong className="text-accent">
              {resolved.remainingAttempts} dari {quiz.maxAttempts} kesempatan
            </strong>
          </div>
        </div>
      </div>

      <div className="modal-footer">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          {MICROCOPY.modalButtons.cancel}
        </button>
        <button type="button" className="btn-primary" onClick={onConfirm}>
          {MICROCOPY.modalButtons.proceed}
        </button>
      </div>
    </NativeDialog>
  );
}

/* ==========================================================
   MODAL: HUBUNGI DOSEN (FR-05)
   ========================================================== */
interface ContactLecturerModalProps {
  open: boolean;
  quiz: QuizItem;
  course: CourseItem;
  resolved: ResolvedQuizState;
  onClose: () => void;
}

export function ContactLecturerModal({
  open,
  quiz,
  course,
  resolved,
  onClose,
}: ContactLecturerModalProps) {
  const [copied, setCopied] = useState(false);

  const draftMessage = `Yth. ${course.lecturer},
Saya Rian Pratama (NIM: 202410370311204) dari kelas ${course.name} ingin mengonfirmasi terkait "${quiz.title}".
Status pada LMS UMM tercatat "${resolved.label}" dengan batas waktu ${formatWibNarrative(quiz.closeAtMs)}.
Saya bermaksud memohon arahan terkait klarifikasi/izin susulan kuis tersebut. Terima kasih.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draftMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <NativeDialog open={open} onClose={onClose} ariaLabelledBy="modalContactTitle">
      <div className="modal-header">
        <div className="modal-icon-badge badge-blue" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z" />
          </svg>
        </div>
        <h3 className="modal-title" id="modalContactTitle">
          Hubungi Dosen Pengampu
        </h3>
      </div>

      <div className="modal-body">
        <p className="modal-desc">
          Gunakan draf pesan resmi berikut untuk menghubungi dosen melalui WhatsApp kelas atau email kampus tanpa perlu menyusun dari awal:
        </p>

        <div className="contact-card">
          <div className="lecturer-name">{course.lecturer}</div>
          <div className="lecturer-email">
            Email: {course.lecturerEmail} · Grup Kelas {course.code}
          </div>
        </div>

        <label htmlFor="txtMessageDraft" className="form-label">
          Draf Pesan Siap Kirim:
        </label>
        <textarea
          id="txtMessageDraft"
          className="form-textarea"
          rows={5}
          readOnly
          value={draftMessage}
        />
      </div>

      <div className="modal-footer">
        <button type="button" className="btn-secondary" onClick={onClose}>
          Tutup
        </button>
        <button type="button" className="btn-primary" onClick={handleCopy}>
          {copied ? '✓ Pesan Tersalin' : 'Salin Pesan'}
        </button>
      </div>
    </NativeDialog>
  );
}

/* ==========================================================
   MODAL: PENGUMUMAN DOSEN (FR-03)
   ========================================================== */
interface AnnouncementModalProps {
  open: boolean;
  course: CourseItem;
  onClose: () => void;
}

export function AnnouncementModal({ open, course, onClose }: AnnouncementModalProps) {
  return (
    <NativeDialog open={open} onClose={onClose} ariaLabelledBy="modalAnnouncementTitle">
      <div className="modal-header">
        <div className="modal-icon-badge badge-blue" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </div>
        <h3 className="modal-title" id="modalAnnouncementTitle">
          Pengumuman Dosen — {course.code}
        </h3>
      </div>

      <div className="modal-body">
        <div className="contact-card">
          <div className="lecturer-name">{course.lecturer}</div>
          <p className="modal-desc" style={{ marginTop: '6px', marginBottom: 0 }}>
            {course.announcement}
          </p>
        </div>
        <p className="modal-desc" style={{ marginBottom: 0 }}>
          Demi menjaga integritas akademik, password tidak ditampilkan otomatis pada halaman kuis. Silakan salin dari kanal pengumuman resmi kelas Anda lalu masukkan pada kolom password di atas tombol mulai.
        </p>
      </div>

      <div className="modal-footer">
        <button type="button" className="btn-primary" onClick={onClose}>
          Mengerti
        </button>
      </div>
    </NativeDialog>
  );
}

/* ==========================================================
   MODAL: RIWAYAT AKSES KUIS (FR-08)
   ========================================================== */
interface AccessHistoryModalProps {
  open: boolean;
  logs: AccessLogEntry[];
  onClose: () => void;
}

export function AccessHistoryModal({ open, logs, onClose }: AccessHistoryModalProps) {
  const [copiedSlip, setCopiedSlip] = useState(false);

  const handleCopyProof = async () => {
    const latest = logs[0];
    if (!latest) return;
    const text = `[Bukti Riwayat Akses Resmi LMS UMM]\nMahasiswa: Rian Pratama (202410370311204)\nKuis: ${latest.quizTitle}\nWaktu Server: ${latest.timestampWib}\nStatus Tercatat: ${latest.statusLabel}\nAksi: ${latest.action}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSlip(true);
      setTimeout(() => setCopiedSlip(false), 2500);
    } catch {
      setCopiedSlip(false);
    }
  };

  return (
    <NativeDialog open={open} onClose={onClose} ariaLabelledBy="modalAuditTitle" wide>
      <div className="modal-header">
        <div className="modal-icon-badge badge-green" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
        </div>
        <h3 className="modal-title" id="modalAuditTitle">
          Riwayat Akses Resmi Kuis (FR-08)
        </h3>
      </div>

      <div className="modal-body">
        <p className="modal-desc">
          Sistem mencatat waktu akses dan status kuis berdasarkan jam server WIB sebagai bukti resmi pengganti screenshot manual untuk ditunjukkan kepada dosen.
        </p>

        <div className="table-responsive">
          <table className="audit-table">
            <thead>
              <tr>
                <th>Waktu (WIB)</th>
                <th>Kuis</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((entry) => {
                const tokenDef = STATUS_TOKENS[entry.statusToken];
                return (
                  <tr key={entry.id}>
                    <td className="tabular-cell">
                      <strong>{entry.timestampWib}</strong>
                    </td>
                    <td>{entry.quizTitle}</td>
                    <td>
                      <span className={`badge-status-pill ${tokenDef.cssModifier}`}>
                        {entry.statusLabel}
                      </span>
                    </td>
                    <td>{entry.action}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="modal-footer">
        <button type="button" className="btn-secondary" onClick={handleCopyProof}>
          {copiedSlip ? '✓ Bukti Tersalin' : 'Salin Bukti Akses'}
        </button>
        <button type="button" className="btn-primary" onClick={onClose}>
          Tutup
        </button>
      </div>
    </NativeDialog>
  );
}
