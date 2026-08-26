import React from 'react';
import { QuizResult } from '../types/quiz';
import { formatSeconds } from '../utils/timer';
import '../styles/ResultScreen.css';

interface ResultScreenProps {
  result: QuizResult;
  onRestartQuiz: () => void;
  onNavigateHome: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  onRestartQuiz,
  onNavigateHome,
}) => {
  const wrongQuestions = result.answeredQuestions.filter((q) => !q.isCorrect);

  const getReasonText = () => {
    switch (result.reason) {
      case 'game_over':
        return '💀 오답 8개 발생으로 Game Over 되었습니다.';
      case 'time_over':
        return '⏱️ 제한 시간이 종료되어 퀴즈가 마감되었습니다.';
      case 'completed':
      default:
        return '🎉 총 20문항을 모두 완주하였습니다!';
    }
  };

  return (
    <div className="result-screen-container">
      {/* Hero Score Card */}
      <section className="result-hero-card" aria-label="최종 점수 및 합격 여부">
        <div className={`result-badge ${result.isPass ? 'pass' : 'fail'}`}>
          <span>{result.isPass ? '🏆 PASS (합격)' : '💔 FAIL (불합격)'}</span>
        </div>

        <div className="result-score-display">
          <span className={`result-score-num ${result.isPass ? 'pass' : 'fail'}`}>
            {result.totalScore}
          </span>
          <span className="result-score-max">/ 100점</span>
        </div>

        <div className="result-reason-text">{getReasonText()}</div>

        {/* Quick Stats */}
        <div className="result-quick-stats">
          <div className="quick-stat-box">
            <div className="quick-stat-label">정답 개수</div>
            <div className="quick-stat-val" style={{ color: 'var(--color-success)' }}>
              {result.correctCount} / {result.totalQuestions}
            </div>
          </div>
          <div className="quick-stat-box">
            <div className="quick-stat-label">오답 개수</div>
            <div className="quick-stat-val" style={{ color: 'var(--color-danger)' }}>
              {result.wrongCount}개
            </div>
          </div>
          <div className="quick-stat-box">
            <div className="quick-stat-label">소요 시간</div>
            <div className="quick-stat-val">{formatSeconds(result.timeTakenSeconds)}</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="result-actions">
          <button type="button" className="result-btn result-btn-primary" onClick={onRestartQuiz}>
            🔄 새 문제로 다시 풀기
          </button>
          <button type="button" className="result-btn result-btn-secondary" onClick={onNavigateHome}>
            📖 이론 학습으로 돌아가기
          </button>
        </div>
      </section>

      {/* Category Breakdown */}
      {result.categoryStats.length > 0 && (
        <section className="result-section-card" aria-label="카테고리별 성취도 분석">
          <h3 className="result-section-title">
            <span>📊</span>
            <span>카테고리별 성취도 분석</span>
          </h3>

          <div className="category-stats-list">
            {result.categoryStats.map((stat) => {
              const isUnanswered = stat.isUnanswered || stat.total === 0;
              const barColor = isUnanswered
                ? '#cbd5e1'
                : stat.accuracy >= 80
                ? 'var(--color-success)'
                : stat.accuracy >= 50
                ? 'var(--color-warning)'
                : 'var(--color-danger)';

              return (
                <div
                  key={stat.categoryId}
                  className={`category-stat-row ${isUnanswered ? 'unanswered' : ''}`}
                >
                  <div className="category-stat-info">
                    <span className="category-stat-name">{stat.categoryName}</span>
                    {isUnanswered ? (
                      <span className="category-stat-val-unanswered">미응답</span>
                    ) : (
                      <span className="category-stat-val-answered">
                        {stat.correct} / {stat.total} 정답 ({stat.accuracy}%)
                      </span>
                    )}
                  </div>
                  <div className="category-stat-bar-track">
                    <div
                      className={`category-stat-bar-fill ${isUnanswered ? 'unanswered' : ''}`}
                      style={{
                        width: isUnanswered ? '100%' : `${stat.accuracy}%`,
                        backgroundColor: barColor,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Incorrect Questions Review (오답 노트) */}
      {wrongQuestions.length > 0 && (
        <section className="result-section-card" aria-label="틀린 문제 다시 보기">
          <h3 className="result-section-title" style={{ color: 'var(--color-danger)' }}>
            <span>📝</span>
            <span>오답 노트 & 해설 다시 보기 ({wrongQuestions.length}문항)</span>
          </h3>

          <div className="wrong-questions-list">
            {wrongQuestions.map((q, idx) => (
              <div key={q.id || idx} className="wrong-question-card">
                <div className="wrong-question-header">
                  <span>[#{idx + 1}] {q.categoryName}</span>
                  <span>난이도: {q.difficulty}</span>
                </div>

                <div className="wrong-question-stem">{q.question}</div>

                <div className="wrong-answer-details">
                  <div className="wrong-user-choice">
                    ❌ 내가 고른 답:{' '}
                    {q.type === 'ox'
                      ? q.options[q.userAnswerIndex]
                      : `${q.userAnswerIndex + 1}번) ${q.options[q.userAnswerIndex]}`}
                  </div>
                  <div className="wrong-correct-choice">
                    ✅ 올바른 정답:{' '}
                    {q.type === 'ox'
                      ? q.options[q.correctIndex]
                      : `${q.correctIndex + 1}번) ${q.options[q.correctIndex]}`}
                  </div>
                  <div className="wrong-explanation">
                    <strong>💡 해설: </strong>
                    <span>{q.explanation}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
