import { formatWibClock } from '../domain/quizStatus';
import type { AppView } from '../types/quiz';

interface HeaderProps {
  serverNowMs: number;
  activeView: AppView;
  onOpenDrawer: () => void;
  onNavigate: (view: AppView) => void;
}

export function Header({ serverNowMs, activeView, onOpenDrawer, onNavigate }: HeaderProps) {
  return (
    <header className="lms-header" role="banner">
      <div className="header-left">
        <button
          type="button"
          className="btn-icon drawer-toggle"
          onClick={onOpenDrawer}
          aria-label="Buka menu daftar mata kuliah"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <button
          type="button"
          className="brand-logo"
          onClick={() => onNavigate('dashboard')}
          aria-label="Beranda LMS UMM"
        >
          <span className="brand-emblem">UMM</span>
          <span className="brand-text">
            <span className="brand-title">LMS UMM</span>
            <span className="brand-sub">lms.umm.ac.id</span>
          </span>
        </button>
      </div>

      <nav className="header-nav-desktop" aria-label="Navigasi Utama">
        <button
          type="button"
          className={`nav-link ${activeView === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          Dashboard
        </button>
        <button
          type="button"
          className={`nav-link ${activeView === 'course' ? 'active' : ''}`}
          onClick={() => onNavigate('course')}
        >
          Mata Kuliah
        </button>
        <button
          type="button"
          className={`nav-link ${activeView === 'detail' ? 'active' : ''}`}
          onClick={() => onNavigate('detail')}
        >
          Detail Kuis
        </button>
      </nav>

      <div className="header-right">
        <div
          className="server-time-indicator"
          title="Waktu resmi server LMS UMM (zona WIB)"
          aria-label={`Waktu server ${formatWibClock(serverNowMs)}`}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>{formatWibClock(serverNowMs)}</span>
        </div>

        <div className="user-profile-pill" title="Rian Pratama — Mahasiswa Semester 4">
          <span className="user-avatar" aria-hidden="true">
            RP
          </span>
          <span className="user-name">Rian Pratama</span>
        </div>
      </div>
    </header>
  );
}
