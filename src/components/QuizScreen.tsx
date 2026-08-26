import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../types/question';
import { AnsweredQuestion, TerminationReason } from '../types/quiz';
import { formatSeconds } from '../utils/timer';
import { HangmanFigure } from './HangmanFigure';
import { AnswerFeedback } from './AnswerFeedback';
import '../styles/QuizScreen.css';

interface QuizScreenProps {
  questions: Question[];
  timeLimitMinutes: number | null;
  onFinishQuiz: (
    answeredQuestions: AnsweredQuestion[],
    reason: TerminationReason,
    timeTakenSeconds: number
  ) => void;
  onQuitToHome: () => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  questions,
  timeLimitMinutes,
  onFinishQuiz,
  onQuitToHome,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answeredList, setAnsweredList] = useState<AnsweredQuestion[]>([]);
  const [mistakeCount, setMistakeCount] = useState(0);

  // Timer states
  const totalSecondsAllowed = timeLimitMinutes !== null ? timeLimitMinutes * 60 : null;
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(totalSecondsAllowed);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const answeredListRef = useRef(answeredList);
  answeredListRef.current = answeredList;
  const elapsedSecondsRef = useRef(elapsedSeconds);
  elapsedSecondsRef.current = elapsedSeconds;

  // Countdown timer effect
  useEffect(() => {
    const timerInterval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);

      if (totalSecondsAllowed !== null) {
        setRemainingSeconds((prev) => {
          if (prev === null || prev <= 1) {
            clearInterval(timerInterval);
            // Time over triggered
            onFinishQuiz(answeredListRef.current, 'time_over', elapsedSecondsRef.current + 1);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [totalSecondsAllowed, onFinishQuiz]);

  const currentQuestion = questions[currentIndex];
  const currentScore = answeredList.filter((a) => a.isCorrect).length * 5;
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    setSelectedOptionIndex(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOptionIndex === null || isSubmitted) return;

    const isCorrect = selectedOptionIndex === currentQuestion.correctIndex;
    const nextMistakes = isCorrect ? mistakeCount : mistakeCount + 1;
    setMistakeCount(nextMistakes);

    const answered: AnsweredQuestion = {
      ...currentQuestion,
      userAnswerIndex: selectedOptionIndex,
      isCorrect,
    };

    const updatedList = [...answeredList, answered];
    setAnsweredList(updatedList);
    setIsSubmitted(true);
  };

  const handleNext = () => {
    // 1. Check if 8 mistakes reached -> Game Over immediately
    if (mistakeCount >= 8) {
      onFinishQuiz(answeredList, 'game_over', elapsedSeconds);
      return;
    }

    // 2. Check if last question -> Completed
    if (isLastQuestion) {
      onFinishQuiz(answeredList, 'completed', elapsedSeconds);
      return;
    }

    // 3. Move to next question
    setCurrentIndex((prev) => prev + 1);
    setSelectedOptionIndex(null);
    setIsSubmitted(false);
  };

  const handleConfirmQuit = () => {
    if (window.confirm('정말 퀴즈를 중단하고 홈으로 돌아가시겠습니까? 현재 진행 상황은 저장되지 않습니다.')) {
      onQuitToHome();
    }
  };

  const isTimerWarning = remainingSeconds !== null && remainingSeconds <= 60;
  const isGameOverPending = mistakeCount >= 8;

  return (
    <div className="quiz-screen-container">
      {/* Top Status Bar */}
      <div className="quiz-status-bar" role="region" aria-label="퀴즈 진행 현황">
        <div className="status-main-row">
          <div className="status-stat-group">
            <div className="stat-pill" aria-label={`현재 문항: 20문항 중 ${currentIndex + 1}번째`}>
              <span className="stat-icon" aria-hidden="true">📝</span>
              <span className="stat-text">문항 {currentIndex + 1}/20</span>
            </div>

            <div className="stat-pill score" aria-label={`현재 득점: ${currentScore}점`}>
              <span className="stat-icon" aria-hidden="true">🏆</span>
              <span className="stat-text">{currentScore}점</span>
            </div>

            <div
              className={`stat-pill timer ${isTimerWarning ? 'warning' : ''}`}
              aria-label={
                remainingSeconds !== null
                  ? `남은 시간: ${formatSeconds(remainingSeconds)}`
                  : '시간 제한 없음'
              }
            >
              <span className="stat-icon" aria-hidden="true">⏱️</span>
              <span className="stat-text">
                {remainingSeconds !== null ? formatSeconds(remainingSeconds) : '무제한'}
              </span>
            </div>
          </div>

          <div className="status-action-group">
            <button
              type="button"
              className="quiz-quit-btn"
              onClick={handleConfirmQuit}
              aria-label="퀴즈 종료하고 나가기"
            >
              <span>✕</span>
              <span>퀴즈 나가기</span>
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="quiz-progress-track" aria-hidden="true">
          <div
            className="quiz-progress-fill"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Grid: Left Hangman & Right Question */}
      <div className="quiz-layout-grid">
        {/* Left: Hangman Component */}
        <aside>
          <HangmanFigure mistakeCount={mistakeCount} />
        </aside>

        {/* Right: Question Card & Options */}
        <main className="question-card" aria-label="문제 풀이 영역">
          <div className="question-meta-row">
            <span className="category-tag">{currentQuestion.categoryName}</span>
            <span className="difficulty-badge">난이도: {currentQuestion.difficulty}</span>
          </div>

          <h3 className="question-stem">{currentQuestion.question}</h3>

          {/* Option Buttons */}
          <div
            className={`options-container ${
              currentQuestion.type === 'ox' ? 'ox-layout' : ''
            }`}
          >
            {currentQuestion.options.map((optionText, idx) => {
              const isSelected = selectedOptionIndex === idx;
              let extraClass = '';

              if (isSubmitted) {
                if (idx === currentQuestion.correctIndex) {
                  extraClass = 'correct-highlight';
                } else if (isSelected && !answeredList[currentIndex]?.isCorrect) {
                  extraClass = 'wrong-highlight';
                }
              } else if (isSelected) {
                extraClass = 'selected';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isSubmitted}
                  className={`option-btn ${extraClass}`}
                  onClick={() => handleSelectOption(idx)}
                  aria-pressed={isSelected}
                >
                  {currentQuestion.type === 'multiple' && (
                    <span className="option-idx-circle">{idx + 1}</span>
                  )}
                  {currentQuestion.type === 'ox' ? (
                    <span className="ox-btn-text">{optionText}</span>
                  ) : (
                    <span>{optionText}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Submit Button (Before submission) */}
          {!isSubmitted && (
            <button
              type="button"
              className="submit-answer-btn"
              disabled={selectedOptionIndex === null}
              onClick={handleSubmitAnswer}
            >
              <span>답안 제출하기</span>
              <span aria-hidden="true">✓</span>
            </button>
          )}

          {/* Feedback & Explanation (After submission) */}
          {isSubmitted && (
            <AnswerFeedback
              question={currentQuestion}
              isCorrect={answeredList[currentIndex]?.isCorrect ?? false}
              userAnswerIndex={selectedOptionIndex ?? 0}
              isLastQuestion={isLastQuestion || isGameOverPending}
              onNextQuestion={handleNext}
            />
          )}
        </main>
      </div>
    </div>
  );
};
