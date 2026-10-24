import React, { useState } from 'react';
import { NavTab } from './types';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { StudentDashboard } from './components/StudentDashboard';
import { HeartLab } from './components/HeartLab';
import { AIAssistant } from './components/AIAssistant';
import { QuizView } from './components/QuizView';
import { TeacherDashboard } from './components/TeacherDashboard';
import { Footer } from './components/Footer';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('home');
  const [pendingAIPrompt, setPendingAIPrompt] = useState<string>('');
  const [userQuizScore, setUserQuizScore] = useState<{ score: number; total: number } | null>(null);

  const handleNavigate = (tab: NavTab) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskAIAboutTopic = (topicPrompt: string) => {
    setPendingAIPrompt(topicPrompt);
    setCurrentTab('ai-mentor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizComplete = (score: number, total: number) => {
    setUserQuizScore({ score, total });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-teal-500 selection:text-white">
      {/* Sticky Header Navigation */}
      <Navbar currentTab={currentTab} onNavigate={handleNavigate} />

      {/* Main Content Area based on Active Tab */}
      <main className="flex-1">
        {currentTab === 'home' && <LandingPage onNavigate={handleNavigate} />}

        {currentTab === 'dashboard' && <StudentDashboard onNavigate={handleNavigate} />}

        {currentTab === 'heart-lab' && (
          <HeartLab
            onNavigate={handleNavigate}
            onAskAIAboutTopic={handleAskAIAboutTopic}
          />
        )}

        {currentTab === 'ai-mentor' && (
          <AIAssistant
            initialPrompt={pendingAIPrompt}
            onClearInitialPrompt={() => setPendingAIPrompt('')}
          />
        )}

        {currentTab === 'quiz' && (
          <QuizView
            onNavigate={handleNavigate}
            onQuizComplete={handleQuizComplete}
          />
        )}

        {currentTab === 'teacher' && <TeacherDashboard onNavigate={handleNavigate} />}
      </main>

      {/* Persistent Educational Platform Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
