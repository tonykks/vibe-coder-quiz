import React from 'react';
import { CategoryLearningContent } from '../types/learning';
import '../styles/TheoryPanel.css';

interface TheoryPanelProps {
  content: CategoryLearningContent;
}

export const TheoryPanel: React.FC<TheoryPanelProps> = ({ content }) => {
  return (
    <section
      id={`panel-${content.categoryId}`}
      className="theory-panel-container"
      role="tabpanel"
      aria-labelledby={`tab-${content.categoryId}`}
    >
      <article className="theory-card">
        {/* Header */}
        <div className="theory-header">
          <div className="theory-header-left">
            <div className="theory-header-icon" aria-hidden="true">
              {content.icon}
            </div>
            <div className="theory-header-text">
              <h3>{content.categoryName}</h3>
              <p>{content.subtitle}</p>
            </div>
          </div>
          <div className="source-ref-badge" title="공식 기술 문서 및 개발 표준 가이드라인 검증">
            <span>📑</span>
            <span>검증된 교육자료 기반</span>
          </div>
        </div>

        {/* Body Content */}
        <div className="theory-body">
          {/* 1. Learning Objectives */}
          <div className="theory-section">
            <h4 className="section-title">
              <span>🎯</span>
              <span>이번 카테고리 핵심 학습 목표</span>
            </h4>
            <ul className="objectives-list">
              {content.learningObjectives.map((obj, i) => (
                <li key={i} className="objective-item">
                  <span className="check-icon">✓</span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Teen-Friendly Easy Explanation */}
          <div className="easy-expl-box">
            <div className="easy-expl-header">
              <span>💡</span>
              <span>한눈에 이해하는 쉬운 설명</span>
            </div>
            <div className="easy-expl-content">{content.easyExplanation}</div>
          </div>

          {/* 3. Core Concepts */}
          <div className="theory-section">
            <h4 className="section-title">
              <span>🧠</span>
              <span>핵심 개념 다지기</span>
            </h4>
            <div className="concepts-grid">
              {content.coreConcepts.map((concept, i) => (
                <div key={i} className="concept-card">
                  <div className="concept-title">{concept.title}</div>
                  <div className="concept-desc">{concept.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Technical Terms */}
          <div className="theory-section">
            <h4 className="section-title">
              <span>📖</span>
              <span>주요 기술 용어사전</span>
            </h4>
            <div className="terms-grid">
              {content.technicalTerms.map((term, i) => (
                <div key={i} className="term-card">
                  <span className="term-tag">
                    {term.term} ({term.korean})
                  </span>
                  <p className="term-desc">{term.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Practical Examples */}
          <div className="theory-section">
            <h4 className="section-title">
              <span>💻</span>
              <span>실전 예시 및 경계 조건(Edge Case)</span>
            </h4>
            <div className="examples-list">
              {content.practicalExamples.map((ex, i) => (
                <div key={i} className="example-box">
                  <div className="example-box-title">{ex.title}</div>
                  <div className="example-row">
                    {ex.goodExample && (
                      <div className="example-good">
                        <strong>✅ 올바른 접근: </strong>
                        <code>{ex.goodExample}</code>
                      </div>
                    )}
                    {ex.badExample && (
                      <div className="example-bad">
                        <strong>❌ 주의할 접근: </strong>
                        <code>{ex.badExample}</code>
                      </div>
                    )}
                    {ex.edgeCase && (
                      <div className="example-edge">
                        <strong>⚠️ 경계 상황(Edge Case): </strong>
                        <span>{ex.edgeCase}</span>
                      </div>
                    )}
                  </div>
                  {ex.note && <div className="example-note">{ex.note}</div>}
                </div>
              ))}
            </div>
          </div>

          {/* 6. Mistakes and Warnings */}
          <div className="theory-section">
            <h4 className="section-title">
              <span>🚨</span>
              <span>자주 하는 실수와 주의사항</span>
            </h4>
            <ul className="mistakes-list">
              {content.commonMistakesAndWarnings.map((mistake, i) => (
                <li key={i} className="mistake-item">
                  <span>⚠️</span>
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 7. 3-Line Summary */}
          <div className="summary-box">
            <h4 className="section-title" style={{ color: '#312e81', marginBottom: '0.6rem' }}>
              <span>📌</span>
              <span>3줄 핵심 요약</span>
            </h4>
            <ul className="summary-list">
              {content.threeLineSummary.map((sum, i) => (
                <li key={i} className="summary-item">
                  {sum}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </section>
  );
};
