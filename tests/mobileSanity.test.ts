import { describe, it, expect } from 'vitest';
import learningDataRaw from '../src/data/learning-content.json';
import { CategoryLearningContent } from '../src/types/learning';

const learningContentList = learningDataRaw as CategoryLearningContent[];

describe('Mobile UI & Public Content Sanity Tests', () => {
  it('should have learning content for all 10 categories', () => {
    expect(learningContentList.length).toBe(10);
    learningContentList.forEach((cat) => {
      expect(cat.categoryId).toMatch(/^cat\d{2}$/);
      expect(cat.categoryName.length).toBeGreaterThan(0);
      expect(cat.subtitle.length).toBeGreaterThan(0);
      expect(cat.learningObjectives.length).toBeGreaterThanOrEqual(3);
      expect(cat.coreConcepts.length).toBeGreaterThanOrEqual(2);
      expect(cat.threeLineSummary.length).toBe(3);
    });
  });

  it('should have valid source references in data layer', () => {
    learningContentList.forEach((cat) => {
      expect(cat.sourceRefs).toBeDefined();
      expect(cat.sourceRefs.sourceFile).toBeDefined();
      expect(cat.sourceRefs.section).toBeDefined();
    });
  });
});
