import React, { useState } from 'react';
import questionsDataRaw from '../data/questions.json';
import learningDataRaw from './data/learning-content.json';
import { Question } from './types/question';
import { CategoryLearningContent } from './types/learning';
import { AnsweredQuestion, QuizResult, TerminationReason } from './types/quiz';
import { generateQuizQuestions, evaluateQuizResult } from './utils/quizEngine';
import { AuthProvider } from './auth/AuthContext';
import { Header } from './components/Header';
import { CategoryGrid } from './components/CategoryGrid';
import { TheoryPanel } from './components/TheoryPanel';
import { QuizStartCard } from './components/QuizStartCard';
import { QuizSetupModal } from './components/QuizSetupModal';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { HelpModal } from './components/HelpModal';
import { AuthModal } from './components/auth/AuthModal';
import { getStoredTimerPreference } from './utils/timer';

const questionsData = questionsDataRaw as Question[];
const learningData = learningDataRaw as CategoryLearningContent[];

const AppContent: React.FC = () => {
  const [view, setView] = useState<'learning' | 'quiz' | 'result'>('learning');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('cat01');
  const [isQuizSetupOpen, setIsQuizSetupOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'signup'>('login');

  // Active quiz session states
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number | null>(() => getStoredTimerPreference());
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);

  const selectedContent =
    learningData.find((c) => c.categoryId === selectedCategoryId) || learningData[0];

  const handleStartQuiz = (mins: number | null) => {
    setTimeLimitMinutes(mins);
    const newQuiz = generateQuizQuestions(questionsData);
    setActiveQuestions(newQuiz);
    setIsQuizSetupOpen(false);
    setView('quiz');
  };

  const handleFinishQuiz = (
    answeredQuestions: AnsweredQuestion[],
    reason: TerminationReason,
    timeTakenSeconds: number
  ) => {
    const result = evaluateQuizResult(answeredQuestions, reason, timeTakenSeconds, 20);
    setQuizResult(result);
    setView('result');
  };

  const handleRestartQuiz = () => {
    const storedMins = getStoredTimerPreference();
    handleStartQuiz(storedMins);
  };

  const handleNavigateHome = () => {
    setView('learning');
  };

  const handleOpenAuth = (mode: 'login' | 'signup' = 'login') => {
    setAuthInitialMode(mode);
    setIsAuthOpen(true);
  };

  return (
    <div className="app-container">
      <Header
        currentView={view}
        onNavigateHome={handleNavigateHome}
        onToggleHelp={() => setIsHelpOpen(true)}
        onOpenAuthModal={() => handleOpenAuth('login')}
      />

      <main className="main-content">
        {view === 'learning' && (
          <>
            {/* Prominent Quiz Start Card */}
            <QuizStartCard onOpenQuizSetup={() => setIsQuizSetupOpen(true)} />

            {/* 10-Category Button Grid */}
            <CategoryGrid
              categories={learningData}
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={setSelectedCategoryId}
            />

            {/* Theory Card for Selected Category */}
            <TheoryPanel content={selectedContent} />
          </>
        )}

        {view === 'quiz' && (
          <QuizScreen
            questions={activeQuestions}
            timeLimitMinutes={timeLimitMinutes}
            onFinishQuiz={handleFinishQuiz}
            onQuitToHome={handleNavigateHome}
          />
        )}

        {view === 'result' && quizResult && (
          <ResultScreen
            result={quizResult}
            onRestartQuiz={handleRestartQuiz}
            onNavigateHome={handleNavigateHome}
          />
        )}
      </main>

      {/* Modals */}
      <QuizSetupModal
        isOpen={isQuizSetupOpen}
        onClose={() => setIsQuizSetupOpen(false)}
        onStartQuiz={handleStartQuiz}
      />

      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      <AuthModal
        isOpen={isAuthOpen}
        initialMode={authInitialMode}
        onClose={() => setIsAuthOpen(false)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
