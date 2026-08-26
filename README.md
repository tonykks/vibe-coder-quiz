# Vibe Coder 기초지식 & Quiz (Vibe Coder Quiz)

AI 코딩 어시스턴트와 함께 소프트웨어를 기획·설계·개발하는 **바이브 코더(Vibe Coder)**를 위한 종합 이론 학습 및 20문항 실전 퀴즈 웹 애플리케이션입니다.

---

## 📌 주요 기능

### 1. 10개 핵심 카테고리 이론 학습
- **#01 AI와 LLM 기초**: LLM의 확률적 생성 메커니즘, Temperature, Top-p, Hallucination
- **#02 프롬프트 엔지니어링 기초**: Zero/Few-shot, CoT, System/User/Assistant 역할
- **#03 AI 코딩 도구 생태계**: Cursor, Windsurf, GitHub Copilot, Claude Dev/Roo Code
- **#04 컨텍스트 엔지니어링 & 룰 파일**: `.cursorrules`, `.windsurfrules`, `@` 멘션 및 토큰 최적화
- **#05 사양 기반 개발 (SDD) & 구조화**: Product Spec, Architecture Design, Task Breakdown
- **#06 풀스택 개발 워크플로우**: UI/UX 목업, API 설계, Frontend-Backend 연동
- **#07 검증, 테스트 & 디버깅**: 단위 테스트 작성, 에러 로그 분석, 회귀 테스트
- **#08 보안, 윤리 & 라이선스**: API Key 노출 방지, 오픈소스 라이선스, 개인정보 보호
- **#09 실전 협업, Git & CI/CD**: 브랜치 전략, PR 리뷰, CI/CD 자동화 파이프라인
- **#10 미래 역량 & 실전 팁**: 바이브 코더의 메타인지, 코드 검토 안목, 지속적 학습

### 2. 20문항 실전 퀴즈 챌린지
- 10개 카테고리에서 난이도(하 6, 중 8, 상 6) 및 문항 유형(O/X 10, 4지선다 10)을 균형 있게 자동 추출
- **채점 기준**: 문항당 5점 (총점 100점 만점), **65점 이상 Pass** (13문제 이상 정답)
- **Hangman 서바이벌**: 8번째 오답 발생 시 행맨 그림 완성 및 즉시 **Game Over**
- **타이머 옵션**: 15분, 20분(기본값), 30분, 시간제한 없음 중 선택 가능
- **성취도 분석 & 오답 노트**: 10개 카테고리별 정답률 분석 및 틀린 문제 해설/학습 가이드 제공

### 3. 반응형 웹 인터페이스 (Responsive Web UI)
- 모바일(360px, 390px, 412px), 태블릿, 데스크톱 전 기기 완벽 대응
- 직관적인 카드 기반 UI와 다크 슬레이트/인디고 포인트 테마 적용

### 4. 사용자 계정 인증 (Firebase Authentication)
- 이메일/비밀번호(Email/Password) 회원가입, 로그인, 로그아웃
- 공용 PC 및 학교 환경을 고려한 안전한 세션 관리 (`browserSessionPersistence`)
- **비로그인 사용자도 이론 학습과 퀴즈 기능을 자유롭게 이용 가능**

---

## 🛠 기술 스택

- **Frontend**: React 19, TypeScript
- **Build Tool & Bundler**: Vite
- **Styling**: Modern Pure CSS (CSS Variables, Responsive Flex/Grid)
- **Authentication**: Firebase Authentication (Modular SDK v11+)
- **Testing**: Vitest

---

## 🚀 시작하기

### 1. 패키지 설치
```bash
npm install
```

### 2. 환경 변수 설정
프로젝트 루트의 `.env.example` 파일을 참고하여 `.env.local` 파일을 생성하고 Firebase 웹 앱 설정값을 입력합니다.

```bash
# .env.example 템플릿 복사
cp .env.example .env.local
```

> **보안 주의사항**:
> - `.env.example`에는 변수명 템플릿만 포함되어 있습니다.
> - 실제 Firebase API Key 및 프로젝트 설정값은 `.env.local`에만 작성하며, Git 저장소에 절대 커밋하거나 공개하지 않습니다.

### 3. 로컬 개발 서버 실행
```bash
npm run dev
```
브라우저에서 `http://localhost:5173/`으로 접속합니다.

### 4. 테스트 및 문제은행 검증
```bash
# 문제은행 100문항 무결성 검증
npm run validate:questions

# 단위 테스트 실행
npm run test

# TypeScript 타입 체크
npm run typecheck
```

### 5. 프로덕션 빌드
```bash
npm run build
```
빌드 산출물은 `dist/` 디렉터리에 생성됩니다.
