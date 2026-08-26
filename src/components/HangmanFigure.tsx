import React from 'react';
import '../styles/HangmanFigure.css';

interface HangmanFigureProps {
  mistakeCount: number; // 0 to 8
}

export const HangmanFigure: React.FC<HangmanFigureProps> = ({ mistakeCount }) => {
  const isDanger = mistakeCount >= 6;
  const isGameOver = mistakeCount >= 8;

  return (
    <div className="hangman-container" aria-label={`행맨 오답 현황: 8단계 중 ${mistakeCount}단계`}>
      <div className="hangman-header">
        <span className="hangman-title">
          <span>🪵</span>
          <span>행맨 위기 단계</span>
        </span>
        <span className={`hangman-mistakes-badge ${isDanger ? 'danger' : ''}`}>
          오답 {mistakeCount} / 8
        </span>
      </div>

      <div className="hangman-svg-wrapper">
        <svg
          viewBox="0 0 200 200"
          className="hangman-svg"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Ground Base Line (Always visible) */}
          <line x1="20" y1="180" x2="180" y2="180" stroke="#94a3b8" strokeWidth="4" />

          {/* Step 1: Base stand (바닥 지지대) */}
          {mistakeCount >= 1 && (
            <line
              x1="30"
              y1="180"
              x2="90"
              y2="180"
              stroke="#475569"
              strokeWidth="6"
              className="hangman-step"
            />
          )}

          {/* Step 2: Upright post (세로 기둥) */}
          {mistakeCount >= 2 && (
            <line
              x1="60"
              y1="180"
              x2="60"
              y2="25"
              stroke="#475569"
              strokeWidth="6"
              className="hangman-step"
            />
          )}

          {/* Step 3: Top horizontal beam & diagonal strut (상단 가로 빔 및 대각선 보강목) */}
          {mistakeCount >= 3 && (
            <>
              <line
                x1="57"
                y1="25"
                x2="145"
                y2="25"
                stroke="#475569"
                strokeWidth="6"
                className="hangman-step"
              />
              <line
                x1="60"
                y1="55"
                x2="90"
                y2="25"
                stroke="#475569"
                strokeWidth="4"
                className="hangman-step"
              />
            </>
          )}

          {/* Step 4: Hanging rope (매달린 밧줄) */}
          {mistakeCount >= 4 && (
            <line
              x1="140"
              y1="25"
              x2="140"
              y2="55"
              stroke="#d97706"
              strokeWidth="3"
              strokeDasharray="2 2"
              className="hangman-step"
            />
          )}

          {/* Step 5: Head (머리) */}
          {mistakeCount >= 5 && (
            <g className="hangman-step">
              <circle
                cx="140"
                cy="70"
                r="15"
                stroke={isGameOver ? '#e11d48' : '#334155'}
                strokeWidth="3.5"
                fill={isGameOver ? '#fee2e2' : '#ffffff'}
              />
              {/* Face expression */}
              {isGameOver ? (
                <>
                  {/* Left eye X */}
                  <line x1="133" y1="65" x2="137" y2="69" stroke="#e11d48" strokeWidth="2" />
                  <line x1="137" y1="65" x2="133" y2="69" stroke="#e11d48" strokeWidth="2" />
                  {/* Right eye X */}
                  <line x1="143" y1="65" x2="147" y2="69" stroke="#e11d48" strokeWidth="2" />
                  <line x1="147" y1="65" x2="143" y2="69" stroke="#e11d48" strokeWidth="2" />
                  {/* Sad mouth */}
                  <path d="M 134 78 Q 140 73 146 78" stroke="#e11d48" strokeWidth="2" fill="none" />
                </>
              ) : mistakeCount >= 7 ? (
                <>
                  {/* Worried eyes */}
                  <circle cx="135" cy="67" r="1.5" fill="#334155" />
                  <circle cx="145" cy="67" r="1.5" fill="#334155" />
                  {/* Wavy mouth */}
                  <path d="M 135 76 Q 140 73 145 76" stroke="#334155" strokeWidth="1.5" fill="none" />
                </>
              ) : (
                <>
                  {/* Normal face */}
                  <circle cx="135" cy="67" r="1.5" fill="#334155" />
                  <circle cx="145" cy="67" r="1.5" fill="#334155" />
                  <line x1="136" y1="75" x2="144" y2="75" stroke="#334155" strokeWidth="1.5" />
                </>
              )}
            </g>
          )}

          {/* Step 6: Torso (몸통) */}
          {mistakeCount >= 6 && (
            <line
              x1="140"
              y1="85"
              x2="140"
              y2="125"
              stroke={isGameOver ? '#e11d48' : '#334155'}
              strokeWidth="3.5"
              className="hangman-step"
            />
          )}

          {/* Step 7: Arms (양팔: 왼팔 + 오른팔) */}
          {mistakeCount >= 7 && (
            <g className="hangman-step">
              <line
                x1="140"
                y1="95"
                x2="120"
                y2="110"
                stroke={isGameOver ? '#e11d48' : '#334155'}
                strokeWidth="3.5"
              />
              <line
                x1="140"
                y1="95"
                x2="160"
                y2="110"
                stroke={isGameOver ? '#e11d48' : '#334155'}
                strokeWidth="3.5"
              />
            </g>
          )}

          {/* Step 8: Legs (양다리: 왼다리 + 오른다리) */}
          {mistakeCount >= 8 && (
            <g className="hangman-step">
              <line x1="140" y1="125" x2="122" y2="155" stroke="#e11d48" strokeWidth="3.5" />
              <line x1="140" y1="125" x2="158" y2="155" stroke="#e11d48" strokeWidth="3.5" />
            </g>
          )}
        </svg>
      </div>

      {isGameOver && (
        <div className="hangman-game-over-alert" role="alert">
          💀 8개 오답으로 행맨이 완성되었습니다!
        </div>
      )}
    </div>
  );
};
