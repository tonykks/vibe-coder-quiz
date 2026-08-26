import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../auth/AuthContext';
import '../../styles/AuthModal.css';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'signup';
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'login',
  onClose,
}) => {
  const { login, signUp, isConfigured } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrorMessage(null);
      setIsSubmitting(false);
      // Focus first input on open
      setTimeout(() => {
        emailInputRef.current?.focus();
      }, 50);
    } else {
      // Clear sensitive password inputs on close
      setPassword('');
      setConfirmPassword('');
      setErrorMessage(null);
    }
  }, [isOpen, initialMode]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const validateEmail = (val: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage('이메일을 입력해 주세요.');
      return;
    }

    if (!validateEmail(trimmedEmail)) {
      setErrorMessage('올바른 이메일 형식을 입력해 주세요.');
      return;
    }

    if (!password) {
      setErrorMessage('비밀번호를 입력해 주세요.');
      return;
    }

    if (mode === 'signup') {
      if (password.length < 8) {
        setErrorMessage('비밀번호는 최소 8자 이상으로 설정해 주세요.');
        return;
      }

      if (password !== confirmPassword) {
        setErrorMessage('비밀번호가 서로 일치하지 않습니다.');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      if (mode === 'login') {
        await login(trimmedEmail, password);
      } else {
        await signUp(trimmedEmail, password);
      }
      onClose();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '요청 처리 중 오류가 발생했습니다.';
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleModeSwitch = (newMode: 'login' | 'signup') => {
    setMode(newMode);
    setErrorMessage(null);
  };

  return (
    <div
      className="auth-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) {
          onClose();
        }
      }}
    >
      <div className="auth-modal-card">
        {/* Header */}
        <div className="auth-modal-header">
          <div className="auth-modal-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`auth-tab-btn ${mode === 'login' ? 'active' : ''}`}
              onClick={() => handleModeSwitch('login')}
              disabled={isSubmitting}
            >
              로그인
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              className={`auth-tab-btn ${mode === 'signup' ? 'active' : ''}`}
              onClick={() => handleModeSwitch('signup')}
              disabled={isSubmitting}
            >
              회원가입
            </button>
          </div>
          <button
            type="button"
            className="auth-modal-close"
            onClick={onClose}
            aria-label="닫기"
            disabled={isSubmitting}
          >
            ✕
          </button>
        </div>

        {/* Title */}
        <h2 id="auth-modal-title" className="auth-modal-title">
          {mode === 'login' ? '🔑 Vibe Coder 계정 로그인' : '✨ 신규 계정 만들기'}
        </h2>

        {/* Dev configuration notice if missing */}
        {!isConfigured && (
          <div className="auth-dev-notice" role="alert">
            ℹ️ Firebase 설정(.env.local)이 비어 있습니다. 실제 인증을 연동하려면 Firebase Console 설정값을 등록해 주세요.
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="auth-error-alert" role="alert" aria-live="polite">
            <span aria-hidden="true">⚠️</span>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {/* Email */}
          <div className="auth-input-group">
            <label htmlFor="auth-email-input" className="auth-label">
              이메일 주소 <span className="required-star">*</span>
            </label>
            <input
              ref={emailInputRef}
              id="auth-email-input"
              type="email"
              className="auth-input"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              autoComplete="email"
              required
            />
          </div>

          {/* Password */}
          <div className="auth-input-group">
            <div className="auth-label-row">
              <label htmlFor="auth-password-input" className="auth-label">
                비밀번호 {mode === 'signup' && <span className="auth-label-hint">(8자 이상)</span>}
                <span className="required-star">*</span>
              </label>
              <button
                type="button"
                className="auth-toggle-pwd"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
              >
                {showPassword ? '🙈 숨김' : '👁️ 표시'}
              </button>
            </div>
            <input
              id="auth-password-input"
              type={showPassword ? 'text' : 'password'}
              className="auth-input"
              placeholder={mode === 'signup' ? '8자 이상 입력' : '비밀번호 입력'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isSubmitting}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              required
            />
          </div>

          {/* Confirm Password (Sign Up only) */}
          {mode === 'signup' && (
            <div className="auth-input-group">
              <label htmlFor="auth-confirm-password-input" className="auth-label">
                비밀번호 확인 <span className="required-star">*</span>
              </label>
              <input
                id="auth-confirm-password-input"
                type={showPassword ? 'text' : 'password'}
                className="auth-input"
                placeholder="비밀번호 다시 입력"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isSubmitting}
                autoComplete="new-password"
                required
              />
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="auth-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="auth-loading-spinner">처리 중...</span>
            ) : mode === 'login' ? (
              '로그인하기'
            ) : (
              '회원가입 및 시작하기'
            )}
          </button>
        </form>

        {/* Footer Note */}
        <div className="auth-modal-footer">
          <p className="auth-footer-text">
            🔒 세션 보안을 위해 브라우저 탭을 닫으면 로그아웃됩니다.
          </p>
        </div>
      </div>
    </div>
  );
};
