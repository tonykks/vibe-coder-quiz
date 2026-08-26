import React from 'react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="help-title">
      <div className="modal-card" style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <h3 id="help-title">
            <span>ℹ️</span>
            <span>Vibe Coder 학습 & 퀴즈 이용 가이드</span>
          </h3>
          <button className="modal-close-btn" onClick={onClose} aria-label="닫기" type="button">
            ✕
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.92rem', lineHeight: '1.6' }}>
          <div>
            <strong>1. 카테고리별 이론 학습</strong>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>
              상단 10개 카테고리 버튼을 눌러 각 분야의 핵심 개념, 쉬운 설명, 실전 예시, 경계 조건, 3줄 요약을 학습할 수 있습니다.
            </p>
          </div>

          <div>
            <strong>2. 20문항 실전 퀴즈</strong>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>
              10개 카테고리에서 각각 OX 1문항과 4지선다 1문항씩 총 20문항이 무작위 출제됩니다. 문항당 5점이며 65점 이상(13문항 이상) 득점 시 합격(PASS)입니다.
            </p>
          </div>

          <div>
            <strong>3. 행맨 및 제한 시간 규칙</strong>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>
              오답이 1개 발생할 때마다 행맨이 1단계씩 그려지며, 8번째 오답 시 즉시 Game Over 처리됩니다. 설정한 제한 시간이 만료되면 Time Over로 마감됩니다.
            </p>
          </div>
        </div>

        <div className="modal-actions" style={{ marginTop: '0.5rem' }}>
          <button type="button" className="modal-btn-start" onClick={onClose} style={{ width: '100%' }}>
            확인 및 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
