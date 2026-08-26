import React, { useState } from 'react';
import { getStoredTimerPreference, saveTimerPreference } from '../utils/timer';
import '../styles/QuizSetupModal.css';

interface QuizSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartQuiz: (timeLimitMinutes: number | null) => void;
}

export const QuizSetupModal: React.FC<QuizSetupModalProps> = ({ isOpen, onClose, onStartQuiz }) => {
  const [selectedMinutes, setSelectedMinutes] = useState<number | null>(() => getStoredTimerPreference());
  const [customInput, setCustomInput] = useState<string>('20');
  const [isUnlimited, setIsUnlimited] = useState<boolean>(() => getStoredTimerPreference() === null);

  if (!isOpen) return null;

  const handleSelectPreset = (mins: number) => {
    setIsUnlimited(false);
    setSelectedMinutes(mins);
    setCustomInput(String(mins));
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsUnlimited(false);
    const val = e.target.value.replace(/[^0-9]/g, '');
    setCustomInput(val);
    const num = parseInt(val, 10);
    if (!isNaN(num) && num >= 1 && num <= 120) {
      setSelectedMinutes(num);
    } else {
      setSelectedMinutes(20);
    }
  };

  const handleToggleUnlimited = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setIsUnlimited(checked);
    if (checked) {
      setSelectedMinutes(null);
    } else {
      const num = parseInt(customInput, 10) || 20;
      setSelectedMinutes(num);
    }
  };

  const handleStart = () => {
    const finalMinutes = isUnlimited ? null : selectedMinutes ?? 20;
    saveTimerPreference(finalMinutes);
    onStartQuiz(finalMinutes);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card">
        <div className="modal-header">
          <h3 id="modal-title">
            <span>⏱️</span>
            <span>퀴즈 제한 시간 설정</span>
          </h3>
          <button className="modal-close-btn" onClick={onClose} aria-label="닫기" type="button">
            ✕
          </button>
        </div>

        <div className="modal-section">
          <label className="modal-label">추천 제한 시간 선택</label>
          <div className="presets-grid">
            {[10, 15, 20, 30].map((mins) => (
              <button
                key={mins}
                type="button"
                className={`preset-btn ${!isUnlimited && selectedMinutes === mins ? 'active' : ''}`}
                onClick={() => handleSelectPreset(mins)}
              >
                {mins}분
              </button>
            ))}
          </div>

          <div className="custom-time-row">
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
              직접 입력 (1~120분):
            </span>
            <input
              type="number"
              min="1"
              max="120"
              disabled={isUnlimited}
              value={isUnlimited ? '' : customInput}
              onChange={handleCustomChange}
              className="custom-time-input"
              aria-label="직접 제한 시간 분 입력"
            />
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>분</span>
          </div>

          <label className="unlimited-row">
            <input
              type="checkbox"
              checked={isUnlimited}
              onChange={handleToggleUnlimited}
              className="unlimited-checkbox"
            />
            <span>시간 제한 없이 풀기 (학습용)</span>
          </label>
        </div>

        <div className="modal-rules-box">
          <p>
            <span>📌</span>
            <span><strong>20문항</strong>이 카테고리별로 골고루 출제됩니다.</span>
          </p>
          <p>
            <span>📌</span>
            <span>오답이 <strong>8개</strong> 쌓이면 즉시 Game Over 처리됩니다.</span>
          </p>
          <p>
            <span>📌</span>
            <span>퀴즈 시작 후 타이머는 일시정지 없이 진행됩니다.</span>
          </p>
        </div>

        <div className="modal-actions">
          <button type="button" className="modal-btn-cancel" onClick={onClose}>
            취소
          </button>
          <button type="button" className="modal-btn-start" onClick={handleStart}>
            🚀 퀴즈 시작!
          </button>
        </div>
      </div>
    </div>
  );
};
