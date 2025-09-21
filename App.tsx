import React, { useState, useCallback, useMemo, useEffect } from 'react';
import Header from './components/Header.tsx';
import TopicSelector from './components/TopicSelector.tsx';
import ExplanationView from './components/ExplanationView.tsx';
import QuizView from './components/QuizView.tsx';
import ProblemSolverView from './components/ProblemSolverView.tsx';
import ApiKeyModal from './components/ApiKeyModal.tsx';
import type { ViewState, Topic } from './types.ts';

type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>({ view: 'topicSelector', topic: null });
  const [theme, setTheme] = useState<Theme>('dark');
  const [apiKey, setApiKey] = useState<string | null>(null);

  useEffect(() => {
    // Check session storage for an existing key when the app loads
    const storedKey = sessionStorage.getItem('gemini-api-key');
    if (storedKey) {
      setApiKey(storedKey);
    }
  }, []);

  const handleApiKeySubmit = (key: string) => {
    sessionStorage.setItem('gemini-api-key', key);
    setApiKey(key);
  };

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  const handleSelectTopic = useCallback((topic: Topic, mode: 'explain' | 'quiz') => {
    if (mode === 'explain') {
      setViewState({ view: 'explanation', topic });
    } else {
      setViewState({ view: 'quiz', topic });
    }
  }, []);
  
  const handleGoToProblemSolver = useCallback(() => {
    setViewState({ view: 'problemSolver', topic: null });
  }, []);

  const handleBack = useCallback(() => {
    setViewState({ view: 'topicSelector', topic: null });
  }, []);

  const renderContent = () => {
    if (!apiKey) {
      return <ApiKeyModal onSubmit={handleApiKeySubmit} />;
    }

    const { view, topic } = viewState;
    switch (view) {
      case 'explanation':
        return <ExplanationView topic={topic!} onBack={handleBack} />;
      case 'quiz':
        return <QuizView topic={topic!} onBack={handleBack} apiKey={apiKey} />;
      case 'problemSolver':
        return <ProblemSolverView onBack={handleBack} apiKey={apiKey} />;
      case 'topicSelector':
      default:
        return <TopicSelector onSelectTopic={handleSelectTopic} onSelectProblemSolver={handleGoToProblemSolver} />;
    }
  };

  const appClasses = useMemo(() => `min-h-screen font-sans ${theme}`, [theme]);

  return (
    <div className={appClasses}>
      <Header onToggleTheme={toggleTheme} theme={theme} />
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-slate-600 dark:text-slate-400 text-sm">
        <p>Powered by Google Gemini API for Dynamic Quizzes</p>
      </footer>
    </div>
  );
};

export default App;
