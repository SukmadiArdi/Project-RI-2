import { STATUS_TOKENS } from '../constants/tokens';
import type { ResolvedQuizState } from '../types/quiz';
import { StatusIcon } from './StatusIcon';

interface StatusBannerProps {
  resolved: ResolvedQuizState;
}

export function StatusBanner({ resolved }: StatusBannerProps) {
  const tokenDef = STATUS_TOKENS[resolved.token];

  return (
    <div className="status-banner-wrapper sticky-banner" id="blockB2">
      <output
        className={`status-banner ${tokenDef.cssModifier}`}
        id="statusBanner"
        aria-live="polite"
      >
        <div className="banner-icon-container" aria-hidden="true">
          <StatusIcon name={tokenDef.icon} size={17} />
        </div>
        <div className="banner-body">
          <div className="banner-top-line">
            <span className="banner-label">{resolved.label}</span>
            <span className="banner-timer">{resolved.bannerTimerText}</span>
          </div>
          <p className="banner-subtext">{resolved.bannerSubtext}</p>
        </div>
      </output>
    </div>
  );
}
