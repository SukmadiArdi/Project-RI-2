import { useState, type FormEvent } from 'react';
import { MICROCOPY } from '../constants/microcopy';

interface PasswordBlockProps {
  passwordInput: string;
  passwordError: boolean;
  passwordVerified: boolean;
  onChangePassword: (value: string) => void;
  onSubmitPassword: () => void;
  onOpenAnnouncement: () => void;
}

export function PasswordBlock({
  passwordInput,
  passwordError,
  passwordVerified,
  onChangePassword,
  onSubmitPassword,
  onOpenAnnouncement,
}: PasswordBlockProps) {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitPassword();
  };

  return (
    <section className="password-block-section" id="blockB4" aria-labelledby="pwdBlockTitle">
      <form className="password-box" onSubmit={handleSubmit} noValidate>
        <div className="password-box-header">
          <div className="password-box-title" id="pwdBlockTitle">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>Password Kuis</span>
          </div>

          <button
            type="button"
            className="btn-text-link"
            onClick={onOpenAnnouncement}
          >
            {MICROCOPY.passwordAnnouncementLink}
          </button>
        </div>

        <p className="password-box-desc">{MICROCOPY.passwordPrompt}</p>

        <div className="password-input-group">
          <div className="input-wrapper">
            <label htmlFor="inputQuizPassword" className="sr-only">
              Masukkan Password Kuis
            </label>
            <input
              id="inputQuizPassword"
              type={showPassword ? 'text' : 'password'}
              value={passwordInput}
              onChange={(e) => onChangePassword(e.target.value)}
              placeholder="Ketik password kuis..."
              autoComplete="off"
              aria-invalid={passwordError ? 'true' : 'false'}
            />
            <button
              type="button"
              className="btn-toggle-eye"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
            >
              {showPassword ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>

          <button type="submit" className="btn-check-pwd">
            Periksa
          </button>
        </div>

        {passwordError && (
          <div className="password-error-message" role="alert">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{MICROCOPY.passwordError}</span>
          </div>
        )}

        {passwordVerified && !passwordError && (
          <div className="password-success-message">
            <span>✓ {MICROCOPY.passwordVerifiedNote}</span>
          </div>
        )}
      </form>
    </section>
  );
}
