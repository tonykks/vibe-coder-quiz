import React from 'react';
import { CategoryLearningContent } from '../types/learning';
import '../styles/CategoryGrid.css';

interface CategoryGridProps {
  categories: CategoryLearningContent[];
  selectedCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
}) => {
  return (
    <section className="category-grid-section" aria-label="학습 카테고리 선택">
      <div className="category-grid-header">
        <h2 className="category-grid-title">
          <span>📚</span>
          <span>10대 핵심 기초지식 카테고리</span>
        </h2>
        <span className="category-grid-hint">카테고리를 클릭하여 핵심 이론을 학습하세요</span>
      </div>

      <div className="category-grid" role="tablist">
        {categories.map((cat, index) => {
          const isSelected = cat.categoryId === selectedCategoryId;
          const displayNum = String(index + 1).padStart(2, '0');

          return (
            <button
              key={cat.categoryId}
              id={`tab-${cat.categoryId}`}
              className={`category-btn ${isSelected ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat.categoryId)}
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${cat.categoryId}`}
              type="button"
            >
              <div className="category-btn-top">
                <span className="category-icon" aria-hidden="true">
                  {cat.icon}
                </span>
                <span className="category-badge">#{displayNum}</span>
              </div>
              <span className="category-name">{cat.categoryName}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
