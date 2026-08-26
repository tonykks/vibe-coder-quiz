import { Question } from '../types/question';
import { AnsweredQuestion, CategoryStat, QuizResult, TerminationReason } from '../types/quiz';

/**
 * Fisher-Yates shuffle algorithm for an array.
 */
export function shuffleArray<T>(array: readonly T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Generates 20 questions from the 100 question bank:
 * - Exactly 2 questions per category (10 categories = 20 questions)
 * - In each category: exactly 1 OX question and 1 Multiple choice question
 * - Shuffles the selected 20 questions
 * - Guaranteed zero duplicates
 */
export function generateQuizQuestions(questions: Question[]): Question[] {
  const categoryMap = new Map<string, Question[]>();

  questions.forEach((q) => {
    if (!categoryMap.has(q.categoryId)) {
      categoryMap.set(q.categoryId, []);
    }
    categoryMap.get(q.categoryId)!.push(q);
  });

  const selectedQuestions: Question[] = [];

  // Iterate over each category
  for (const [, catQuestions] of categoryMap.entries()) {
    const oxQuestions = catQuestions.filter((q) => q.type === 'ox');
    const multipleQuestions = catQuestions.filter((q) => q.type === 'multiple');

    // Pick 1 random OX question
    if (oxQuestions.length > 0) {
      const randomOx = oxQuestions[Math.floor(Math.random() * oxQuestions.length)];
      selectedQuestions.push(randomOx);
    }

    // Pick 1 random Multiple choice question
    if (multipleQuestions.length > 0) {
      const randomMulti = multipleQuestions[Math.floor(Math.random() * multipleQuestions.length)];
      selectedQuestions.push(randomMulti);
    }
  }

  // Shuffle the final 20 questions
  return shuffleArray(selectedQuestions);
}

export const DEFAULT_CATEGORIES: { id: string; name: string }[] = [
  { id: 'cat01', name: 'AI와 LLM 기초' },
  { id: 'cat02', name: '프롬프트 엔지니어링 기초' },
  { id: 'cat03', name: 'AI 코딩 어시스턴트 도구 생태계' },
  { id: 'cat04', name: '컨텍스트 엔지니어링 및 룰 파일' },
  { id: 'cat05', name: '사양 기반 개발 (SDD) 및 구조화' },
  { id: 'cat06', name: '풀스택 개발 워크플로우' },
  { id: 'cat07', name: 'AI 생성 코드의 검증, 테스트 및 디버깅' },
  { id: 'cat08', name: '보안, 윤리 및 라이선스' },
  { id: 'cat09', name: '실전 협업, Git 및 CI/CD' },
  { id: 'cat10', name: '바이브 코더의 미래 역량 및 실전 팁' },
];

/**
 * Computes the final quiz score and category breakdown.
 * - 5 points per correct answer (20 questions = 100 points maximum)
 * - Pass threshold is 65+ points (13 or more correct answers)
 * - Always includes all 10 categories (#01~#10) in fixed order
 */
export function evaluateQuizResult(
  answeredQuestions: AnsweredQuestion[],
  reason: TerminationReason,
  timeTakenSeconds: number,
  totalQuestions: number = 20
): QuizResult {
  const correctCount = answeredQuestions.filter((q) => q.isCorrect).length;
  const wrongCount = answeredQuestions.filter((q) => !q.isCorrect).length;
  const totalScore = correctCount * 5;
  const isPass = totalScore >= 65;

  // Category statistics calculation for all 10 categories in fixed order
  const categoryStats: CategoryStat[] = DEFAULT_CATEGORIES.map((cat) => {
    const catAnswered = answeredQuestions.filter((q) => q.categoryId === cat.id);
    const total = catAnswered.length;
    const correct = catAnswered.filter((q) => q.isCorrect).length;
    const isUnanswered = total === 0;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    return {
      categoryId: cat.id,
      categoryName: cat.name,
      total,
      correct,
      accuracy,
      isUnanswered,
    };
  });

  return {
    totalScore,
    isPass,
    correctCount,
    wrongCount,
    totalQuestions,
    reason,
    categoryStats,
    answeredQuestions,
    timeTakenSeconds,
  };
}
