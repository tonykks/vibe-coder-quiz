import { describe, it, expect } from 'vitest';
import questionsDataRaw from '../data/questions.json';
import { Question } from '../src/types/question';
import { generateQuizQuestions, shuffleArray } from '../src/utils/quizEngine';

const questions = questionsDataRaw as Question[];

describe('Quiz Engine - Question Selection & Randomization', () => {
  it('1. should select exactly 20 questions for a quiz', () => {
    const quiz = generateQuizQuestions(questions);
    expect(quiz).toHaveLength(20);
  });

  it('2. should select exactly 2 questions from each of the 10 categories', () => {
    const quiz = generateQuizQuestions(questions);
    const categoryCounts: Record<string, number> = {};

    quiz.forEach((q) => {
      categoryCounts[q.categoryId] = (categoryCounts[q.categoryId] || 0) + 1;
    });

    const categories = [
      'cat01', 'cat02', 'cat03', 'cat04', 'cat05',
      'cat06', 'cat07', 'cat08', 'cat09', 'cat10'
    ];

    expect(Object.keys(categoryCounts)).toHaveLength(10);
    categories.forEach((catId) => {
      expect(categoryCounts[catId]).toBe(2);
    });
  });

  it('3. should select exactly 1 OX and 1 Multiple choice question per category', () => {
    const quiz = generateQuizQuestions(questions);
    const categoryMap: Record<string, { ox: number; multiple: number }> = {};

    quiz.forEach((q) => {
      if (!categoryMap[q.categoryId]) {
        categoryMap[q.categoryId] = { ox: 0, multiple: 0 };
      }
      if (q.type === 'ox') categoryMap[q.categoryId].ox += 1;
      if (q.type === 'multiple') categoryMap[q.categoryId].multiple += 1;
    });

    Object.entries(categoryMap).forEach(([, counts]) => {
      expect(counts.ox).toBe(1);
      expect(counts.multiple).toBe(1);
    });
  });

  it('4. should not have duplicate questions within a single quiz run', () => {
    const quiz = generateQuizQuestions(questions);
    const ids = quiz.map((q) => q.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(20);
  });

  it('should generate different random sets across multiple invocations', () => {
    const quiz1 = generateQuizQuestions(questions);
    const quiz2 = generateQuizQuestions(questions);
    const ids1 = quiz1.map((q) => q.id).join(',');
    const ids2 = quiz2.map((q) => q.id).join(',');
    // Extremely low probability of being identical
    expect(ids1).not.toBe(ids2);
  });

  it('should correctly shuffle an array with shuffleArray', () => {
    const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const shuffled = shuffleArray(arr);
    expect(shuffled).toHaveLength(arr.length);
    expect(shuffled.sort((a, b) => a - b)).toEqual(arr);
  });
});
