import { Question } from './question';

export interface AnsweredQuestion extends Question {
  userAnswerIndex: number;
  isCorrect: boolean;
  timeSpentSeconds?: number;
}

export type TerminationReason = 'completed' | 'game_over' | 'time_over';

export interface CategoryStat {
  categoryId: string;
  categoryName: string;
  total: number;
  correct: number;
  accuracy: number; // 0 ~ 100
  isUnanswered: boolean;
}

export interface QuizResult {
  totalScore: number;
  isPass: boolean; // >= 65
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  reason: TerminationReason;
  categoryStats: CategoryStat[];
  answeredQuestions: AnsweredQuestion[];
  timeTakenSeconds: number;
}

export interface QuizSettings {
  timeLimitMinutes: number | null; // null means unlimited
}
