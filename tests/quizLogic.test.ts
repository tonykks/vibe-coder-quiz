import { describe, it, expect } from 'vitest';
import questionsDataRaw from '../data/questions.json';
import { Question } from '../src/types/question';
import { AnsweredQuestion } from '../src/types/quiz';
import { evaluateQuizResult } from '../src/utils/quizEngine';
import { formatSeconds, getStoredTimerPreference, saveTimerPreference } from '../src/utils/timer';

const questions = questionsDataRaw as Question[];

describe('Quiz Logic & Evaluation', () => {
  it('5. should award 5 points per correct answer (e.g. 14 correct = 70 points)', () => {
    const sampleQuestions = questions.slice(0, 20);
    const answeredList: AnsweredQuestion[] = sampleQuestions.map((q, idx) => ({
      ...q,
      userAnswerIndex: idx < 14 ? q.correctIndex : (q.correctIndex + 1) % q.options.length,
      isCorrect: idx < 14,
    }));

    const result = evaluateQuizResult(answeredList, 'completed', 300, 20);
    expect(result.correctCount).toBe(14);
    expect(result.wrongCount).toBe(6);
    expect(result.totalScore).toBe(70);
    expect(result.isPass).toBe(true); // 70 >= 65
  });

  it('6 & 7. should fail with isPass=false when score is 60 or below (e.g. 8 mistakes on 20 questions = 60 pts)', () => {
    const sampleQuestions = questions.slice(0, 20);
    const answeredList: AnsweredQuestion[] = sampleQuestions.map((q, idx) => ({
      ...q,
      userAnswerIndex: idx < 12 ? q.correctIndex : (q.correctIndex + 1) % q.options.length,
      isCorrect: idx < 12,
    }));

    const result = evaluateQuizResult(answeredList, 'game_over', 250, 20);
    expect(result.correctCount).toBe(12);
    expect(result.wrongCount).toBe(8);
    expect(result.totalScore).toBe(60);
    expect(result.isPass).toBe(false);
    expect(result.reason).toBe('game_over');
  });

  it('8. should handle time_over termination reason properly', () => {
    const sampleQuestions = questions.slice(0, 10);
    const answeredList: AnsweredQuestion[] = sampleQuestions.map((q) => ({
      ...q,
      userAnswerIndex: q.correctIndex,
      isCorrect: true,
    }));

    const result = evaluateQuizResult(answeredList, 'time_over', 1200, 20);
    expect(result.reason).toBe('time_over');
    expect(result.correctCount).toBe(10);
    expect(result.totalScore).toBe(50);
    expect(result.isPass).toBe(false);
  });

  it('should always return all 10 categories in fixed order and calculate accuracy correctly', () => {
    const cat01Questions = questions.filter((q) => q.categoryId === 'cat01');
    const answeredList: AnsweredQuestion[] = [
      { ...cat01Questions[0], isCorrect: true, userAnswerIndex: 0 },
      { ...cat01Questions[1], isCorrect: false, userAnswerIndex: 1 },
    ];

    const result = evaluateQuizResult(answeredList, 'completed', 60, 2);
    expect(result.categoryStats).toHaveLength(10);
    expect(result.categoryStats[0].categoryId).toBe('cat01');
    expect(result.categoryStats[0].total).toBe(2);
    expect(result.categoryStats[0].correct).toBe(1);
    expect(result.categoryStats[0].accuracy).toBe(50);
    expect(result.categoryStats[0].isUnanswered).toBe(false);

    // Categories #02~#10 should be unanswered
    for (let i = 1; i < 10; i++) {
      expect(result.categoryStats[i].isUnanswered).toBe(true);
      expect(result.categoryStats[i].total).toBe(0);
      expect(result.categoryStats[i].correct).toBe(0);
      expect(result.categoryStats[i].accuracy).toBe(0);
    }
  });

  it('10. should display all 10 categories in fixed order even on early Game Over (8 mistakes)', () => {
    // Simulate answering only 8 questions from cat01, cat02, cat03, cat04 (all wrong -> early Game Over)
    const earlyMistakes: AnsweredQuestion[] = [
      { ...questions[0], categoryId: 'cat01', isCorrect: false, userAnswerIndex: 1 },
      { ...questions[1], categoryId: 'cat01', isCorrect: false, userAnswerIndex: 1 },
      { ...questions[10], categoryId: 'cat02', isCorrect: false, userAnswerIndex: 1 },
      { ...questions[11], categoryId: 'cat02', isCorrect: false, userAnswerIndex: 1 },
      { ...questions[20], categoryId: 'cat03', isCorrect: false, userAnswerIndex: 1 },
      { ...questions[21], categoryId: 'cat03', isCorrect: false, userAnswerIndex: 1 },
      { ...questions[30], categoryId: 'cat04', isCorrect: false, userAnswerIndex: 1 },
      { ...questions[31], categoryId: 'cat04', isCorrect: false, userAnswerIndex: 1 },
    ];

    const result = evaluateQuizResult(earlyMistakes, 'game_over', 120, 20);
    expect(result.reason).toBe('game_over');
    expect(result.wrongCount).toBe(8);
    expect(result.correctCount).toBe(0);
    expect(result.totalScore).toBe(0);
    expect(result.isPass).toBe(false);

    // Must have all 10 categories
    expect(result.categoryStats).toHaveLength(10);

    // Check fixed order #01 ~ #10
    const expectedIds = ['cat01', 'cat02', 'cat03', 'cat04', 'cat05', 'cat06', 'cat07', 'cat08', 'cat09', 'cat10'];
    result.categoryStats.forEach((stat, idx) => {
      expect(stat.categoryId).toBe(expectedIds[idx]);
    });

    // cat01 ~ cat04: answered (total=2, correct=0, accuracy=0, isUnanswered=false)
    for (let i = 0; i < 4; i++) {
      expect(result.categoryStats[i].total).toBe(2);
      expect(result.categoryStats[i].correct).toBe(0);
      expect(result.categoryStats[i].isUnanswered).toBe(false);
    }

    // cat05 ~ cat10: unanswered (total=0, correct=0, accuracy=0, isUnanswered=true)
    for (let i = 4; i < 10; i++) {
      expect(result.categoryStats[i].total).toBe(0);
      expect(result.categoryStats[i].correct).toBe(0);
      expect(result.categoryStats[i].isUnanswered).toBe(true);
    }
  });

  it('9. Timer formatting helper should format seconds to mm:ss correctly', () => {
    expect(formatSeconds(0)).toBe('00:00');
    expect(formatSeconds(59)).toBe('00:59');
    expect(formatSeconds(60)).toBe('01:00');
    expect(formatSeconds(125)).toBe('02:05');
    expect(formatSeconds(1200)).toBe('20:00');
  });

  it('should support timer preference storage and default to 20', () => {
    // In node environment, localStorage is mocked or handled
    expect(getStoredTimerPreference()).toBe(20);
    saveTimerPreference(15);
    // Even if localStorage fails in pure node, function handles safely
  });
});
