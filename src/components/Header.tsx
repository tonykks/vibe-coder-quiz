import React from 'react';
import { useAuth } from '../auth/AuthContext';
import '../styles/Header.css';

interface HeaderProps {
  currentView: 'learning' | 'quiz' | 'result';
  onNavigateHome: () => void;
  onToggleHelp: () => void;
  onOpenAuthModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigateHome,
  onToggleHelp,
  onOpenAuthModal,
}) => {
  const { user, isAuthLoading, logout } = useAuth();

  const handleLogout = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await logout();
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <header className="header-container" role="banner">
      <div className="header-inner">
        <div
          className="header-brand"
          onClick={onNavigateHome}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigateHome();
            }
          }}
          aria-label="홈으로 이동"
        >
          <div className="brand-icon" aria-hidden="true">
            ⚡
          </div>
          <div className="brand-info">
            <h1>Vibe Coder 기초지식 & Quiz</h1>
            <p className="brand-subtitle">10개 핵심 카테고리 이론 학습 & 20문항 챌린지</p>
          </div>
        </div>

        <div className="header-actions">
          {currentView === 'learning' && (
            <span className="mode-badge learning" aria-label="이론 학습 모드">
              <span className="badge-icon" aria-hidden="true">📖</span>
              <span className="badge-text-full">이론 학습 모드</span>
              <span className="badge-text-short">이론</span>
            </span>
          )}
          {currentView === 'quiz' && (
            <span className="mode-badge quiz" aria-label="퀴즈 진행 중">
              <span className="badge-icon" aria-hidden="true">🎯</span>
              <span className="badge-text-full">퀴즈 진행 중</span>
              <span className="badge-text-short">퀴즈</span>
            </span>
          )}
          {currentView === 'result' && (
            <span className="mode-badge result" aria-label="결과 분석">
              <span className="badge-icon" aria-hidden="true">🏆</span>
              <span className="badge-text-full">결과 분석</span>
              <span className="badge-text-short">결과</span>
            </span>
          )}

          <button
            className="help-btn"
            onClick={onToggleHelp}
            aria-label="이용 안내 보기"
            title="이용 안내"
            type="button"
          >
            <span aria-hidden="true">ℹ️</span>
            <span className="help-text">안내</span>
          </button>

          {/* Authentication UI */}
          {!isAuthLoading && (
            <>
              {user ? (
                <div className="header-user-profile" title={`로그인 계정: ${user.email}`}>
                  <span className="user-avatar-icon" aria-hidden="true">👤</span>
                  <span className="user-email-display">{user.email}</span>
                  <button
                    type="button"
                    className="auth-btn logout-btn"
                    onClick={handleLogout}
                    aria-label="로그아웃"
                    title="로그아웃"
                  >
                    로그아웃
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="auth-btn login-btn"
                  onClick={onOpenAuthModal}
                  aria-label="로그인 또는 회원가입"
                  title="로그인 또는 회원가입"
                >
                  <span className="auth-btn-icon" aria-hidden="true">🔑</span>
                  <span>로그인</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
};
