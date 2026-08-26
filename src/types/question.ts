export type QuestionType = 'ox' | 'multiple';
export type Difficulty = '하' | '중' | '상';

export interface SourceRef {
  sourceFile: string;
  section: string;
  evidenceSummary: string;
}

export interface Question {
  id: string;
  categoryId: string;
  categoryName: string;
  type: QuestionType;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  learningObjective: string;
  sourceRefs: SourceRef;
}
