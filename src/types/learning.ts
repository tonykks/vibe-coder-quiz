import { SourceRef } from './question';

export interface TechnicalTerm {
  term: string; // e.g. "Hallucination"
  korean: string; // e.g. "환각 현상"
  description: string;
}

export interface CoreConcept {
  title: string;
  description: string;
}

export interface PracticalExample {
  title: string;
  goodExample?: string;
  badExample?: string;
  edgeCase?: string;
  note: string;
}

export interface CategoryLearningContent {
  categoryId: string; // 'cat01' ~ 'cat10'
  categoryName: string;
  icon: string;
  subtitle: string;
  learningObjectives: string[]; // 2~3 items
  coreConcepts: CoreConcept[];
  technicalTerms: TechnicalTerm[]; // English(한국어 뜻)
  easyExplanation: string; // teen-friendly explanation
  practicalExamples: PracticalExample[];
  commonMistakesAndWarnings: string[];
  threeLineSummary: string[]; // exactly 3 items
  sourceRefs: SourceRef;
}
