import { MICROCOPY } from '../constants/microcopy';

interface HelpActionsProps {
  onContactLecturer: () => void;
  onBackToCourse: () => void;
  onOpenAccessHistory: () => void;
}

export function HelpActions({
  onContactLecturer,
  onBackToCourse,
  onOpenAccessHistory,
}: HelpActionsProps) {
  return (
    <section className="help-action-section" id="blockB7" aria-labelledby="helpHeading">
      <h3 className="help-heading" id="helpHeading">
        Bantuan &amp; Langkah Lanjutan
      </h3>
      <div className="help-buttons-wrap">
        <button
          type="button"
          className="btn-help-outline"
          id="btnHubungiDosen"
          onClick={onContactLecturer}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z" />
          </svg>
          <span>{MICROCOPY.cta.contactLecturer}</span>
        </button>

        <button
          type="button"
          className="btn-help-ghost"
          id="btnKembaliMK"
          onClick={onBackToCourse}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span>{MICROCOPY.cta.backToCourse}</span>
        </button>
      </div>

      <button
        type="button"
        className="btn-history-subtle"
        onClick={onOpenAccessHistory}
      >
        Lihat Riwayat Akses Resmi (FR-08)
      </button>
    </section>
  );
}
