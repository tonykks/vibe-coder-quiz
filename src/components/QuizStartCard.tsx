import React from 'react';
import '../styles/QuizStartCard.css';

interface QuizStartCardProps {
  onOpenQuizSetup: () => void;
}

export const QuizStartCard: React.FC<QuizStartCardProps> = ({ onOpenQuizSetup }) => {
  return (
    <section className="quiz-start-card" aria-label="학습 확인 퀴즈 시작">
      <div className="quiz-start-info">
        <div className="quiz-badge-pill">
          <span>⚡</span>
          <span>Challenge Mode</span>
        </div>
        <h3 className="quiz-start-title">Vibe Coder 기초지식 20문항 실전 퀴즈</h3>
        <div className="quiz-start-rules">
          <div className="quiz-rule-item">
            <span>📝</span>
            <span>10개 카테고리 각 2문항 (총 20문항)</span>
          </div>
          <div className="quiz-rule-item">
            <span>💯</span>
            <span>문항당 5점 (65점 이상 합격)</span>
          </div>
          <div className="quiz-rule-item">
            <span>⚠️</span>
            <span>오답 8개 시 행맨 Game Over</span>
          </div>
          <div className="quiz-rule-item">
            <span>⏱️</span>
            <span>맞춤형 제한 시간 타이머</span>
          </div>
        </div>
      </div>

      <button
        className="quiz-start-btn"
        onClick={onOpenQuizSetup}
        type="button"
        aria-label="학습 확인 Quiz 시작하기"
      >
        <span>🎯 학습 확인 Quiz 시작하기</span>
        <span aria-hidden="true">→</span>
      </button>
    </section>
  );
};
