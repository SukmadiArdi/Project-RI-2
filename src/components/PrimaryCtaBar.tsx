import type { ResolvedQuizState } from '../types/quiz';

interface PrimaryCtaBarProps {
  resolved: ResolvedQuizState;
  onAction: () => void;
}

export function PrimaryCtaBar({ resolved, onAction }: PrimaryCtaBarProps) {
  return (
    <div className="cta-action-container sticky-cta-mobile" id="blockB5">
      <div className="cta-inner">
        <button
          type="button"
          id="btnMainCTA"
          className={`btn-cta ${resolved.ctaEnabled ? 'btn-primary' : 'btn-disabled'}`}
          disabled={!resolved.ctaEnabled}
          onClick={onAction}
        >
          {resolved.ctaText}
        </button>

        {resolved.ctaReason && (
          <p className="cta-subtext" id="ctaSubtext">
            {resolved.ctaReason}
          </p>
        )}
      </div>
    </div>
  );
}
