import React from 'react';
import { Question } from '../types/question';
import '../styles/AnswerFeedback.css';

interface AnswerFeedbackProps {
  question: Question;
  isCorrect: boolean;
  userAnswerIndex: number;
  isLastQuestion: boolean;
  onNextQuestion: () => void;
}

export const AnswerFeedback: React.FC<AnswerFeedbackProps> = ({
  question,
  isCorrect,
  userAnswerIndex: _userAnswerIndex,
  isLastQuestion,
  onNextQuestion,
}) => {
  const correctOptionText = question.options[question.correctIndex];

  return (
    <div
      className={`feedback-card ${isCorrect ? 'correct' : 'wrong'}`}
      role="region"
      aria-live="polite"
      aria-label="문제 해설 및 채점 결과"
    >
      <div className="feedback-header">
        <div className="feedback-badge">
          {isCorrect ? (
            <>
              <span>🎉</span>
              <span>정답입니다! (+5점)</span>
            </>
          ) : (
            <>
              <span>❌</span>
              <span>오답입니다!</span>
            </>
          )}
        </div>
        <span className="feedback-points">카테고리: {question.categoryName}</span>
      </div>

      {!isCorrect && (
        <div className="feedback-correct-answer">
          <strong>✅ 올바른 정답: </strong>
          <span>
            {question.type === 'ox'
              ? correctOptionText
              : `${question.correctIndex + 1}번) ${correctOptionText}`}
          </span>
        </div>
      )}

      <div className="feedback-explanation">
        <strong>💡 핵심 해설: </strong>
        <span>{question.explanation}</span>
      </div>

      {question.learningObjective && (
        <div className="feedback-objective">
          <span>🎯</span>
          <span>학습 목표: {question.learningObjective}</span>
        </div>
      )}

      <button
        type="button"
        className="feedback-next-btn"
        onClick={onNextQuestion}
        aria-label={isLastQuestion ? '최종 결과 확인하기' : '다음 문제로 이동하기'}
      >
        <span>{isLastQuestion ? '🏆 최종 결과 확인하기' : '다음 문제 풀기'}</span>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
};
