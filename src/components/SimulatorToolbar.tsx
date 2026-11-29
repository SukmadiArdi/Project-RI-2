import { useState } from 'react';
import type { ScreenId } from '../types/quiz';

interface SimulatorToolbarProps {
  activePreset: ScreenId;
  networkError: boolean;
  mobileFrame: boolean;
  onSelectPreset: (screen: ScreenId) => void;
  onShiftTimeMinutes: (minutes: number) => void;
  onSetSecondsToClose: (seconds: number) => void;
  onToggleNetworkError: () => void;
  onToggleMobileFrame: () => void;
  onResetSimulation: () => void;
}

export function SimulatorToolbar({
  activePreset,
  networkError,
  mobileFrame,
  onSelectPreset,
  onShiftTimeMinutes,
  onSetSecondsToClose,
  onToggleNetworkError,
  onToggleMobileFrame,
  onResetSimulation,
}: SimulatorToolbarProps) {
  // Default tertutup di mobile agar tidak memakan tinggi viewport 360x640 px
  const [expanded, setExpanded] = useState(false);

  return (
    <aside className="simulator-toolbar" aria-label="Kontrol Simulasi Pengujian PRD">
      <div className="simulator-header-row">
        <button
          type="button"
          className="btn-sim-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span className="badge-dot" aria-hidden="true" />
          <span>Eksperimen B (UX-Driven) · Kontrol Simulasi</span>
          <span className="sim-chevron" aria-hidden="true">
            {expanded ? '▲' : '▼'}
          </span>
        </button>

        <div className="sim-quick-pills">
          <button
            type="button"
            className={`btn-sim-pill ${mobileFrame ? 'active' : ''}`}
            onClick={onToggleMobileFrame}
            title="Pratinjau bingkai 360x640 px di layar desktop"
          >
            📱 360×640
          </button>
        </div>
      </div>

      {expanded && (
        <div className="simulator-body">
          <div className="sim-row">
            <span className="sim-label">Layar PRD (S1–S9):</span>
            <div className="sim-btn-group">
              {(['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9'] as ScreenId[]).map(
                (id) => (
                  <button
                    key={id}
                    type="button"
                    className={`btn-sim-chip ${activePreset === id ? 'active' : ''}`}
                    onClick={() => onSelectPreset(id)}
                  >
                    {id}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="sim-row">
            <span className="sim-label">Waktu Server &amp; Jaringan:</span>
            <div className="sim-btn-group">
              <button
                type="button"
                className="btn-sim-chip"
                onClick={() => onShiftTimeMinutes(-60)}
              >
                -1 Jam
              </button>
              <button
                type="button"
                className="btn-sim-chip"
                onClick={() => onShiftTimeMinutes(10)}
              >
                +10 Mnt
              </button>
              <button
                type="button"
                className="btn-sim-chip"
                onClick={() => onShiftTimeMinutes(60)}
              >
                +1 Jam
              </button>
              <button
                type="button"
                className="btn-sim-chip"
                onClick={() => onSetSecondsToClose(5)}
                title="Uji transisi otomatis ke S4 saat sisa waktu habis tanpa refresh"
              >
                ⚡ Sisa 5 dtk
              </button>
              <button
                type="button"
                className={`btn-sim-chip ${networkError ? 'danger-active' : ''}`}
                onClick={onToggleNetworkError}
              >
                {networkError ? 'Offline (S8): ON' : 'Simulasi Offline'}
              </button>
              <button
                type="button"
                className="btn-sim-chip"
                onClick={onResetSimulation}
              >
                ↺ Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
