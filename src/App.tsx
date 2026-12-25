import React, { useState, useEffect } from 'react';
import { NavTab, Subject } from './types';
import { getFolderContextForLab } from './data/labFolders';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { StudentDashboard } from './components/StudentDashboard';
import { UnifiedVirtualLab } from './components/UnifiedVirtualLab';
import { ThreeVideoStudio } from './components/ThreeVideoStudio';
import { AIAssistant } from './components/AIAssistant';
import { QuizView } from './components/QuizView';
import { TeacherDashboard } from './components/TeacherDashboard';
import { TopicNotesView } from './components/TopicNotesView';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FirebaseProvider } from './contexts/FirebaseContext';

const VALID_SUBJECTS: Subject[] = ['biology', 'chemistry', 'physics', 'mathematics'];

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('home');
  const [pendingAIPrompt, setPendingAIPrompt] = useState<string>('');
  const [selected3DVideoId, setSelected3DVideoId] = useState<string>('');
  const [selectedLabTopicId, setSelectedLabTopicId] = useState<string>('');
  const [selectedLabFolderSubject, setSelectedLabFolderSubject] = useState<Subject | null>(null);
  const [labViewMode, setLabViewMode] = useState<'library' | 'workspace'>('library');
  const [labNavToken, setLabNavToken] = useState<number>(0);
  const [selectedNoteTopicId, setSelectedNoteTopicId] = useState<string>('heart-exploration');
  const [initialLessonSubject, setInitialLessonSubject] = useState<Subject | 'all' | undefined>(
    undefined
  );
  const [initialQuizSubject, setInitialQuizSubject] = useState<Subject | 'all' | undefined>(
    undefined
  );
  const [, setUserQuizScore] = useState<{ score: number; total: number } | null>(null);

  // Support direct shared links: ?lab=<labId> or ?subject=<biology|chemistry|physics|mathematics>
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const sharedLabId = params.get('lab');
      const sharedSubject = params.get('subject') as Subject | null;

      if (sharedLabId && getFolderContextForLab(sharedLabId)) {
        const ctx = getFolderContextForLab(sharedLabId)!;
        setSelectedLabTopicId(sharedLabId);
        setSelectedLabFolderSubject(ctx.subjectFolder.subject);
        setLabViewMode('workspace');
        setLabNavToken((n) => n + 1);
        setCurrentTab('heart-lab');
      } else if (sharedSubject && VALID_SUBJECTS.includes(sharedSubject)) {
        setSelectedLabFolderSubject(sharedSubject);
        setSelectedLabTopicId('');
        setLabViewMode('library');
        setLabNavToken((n) => n + 1);
        setCurrentTab('heart-lab');
      }
    } catch {
      // Ignore URL parsing errors
    }
  }, []);

  const handleNavigate = (tab: NavTab) => {
    if (tab === 'heart-lab' || tab === 'virtual-labs') {
      setSelectedLabTopicId('');
      setSelectedLabFolderSubject(null);
      setLabViewMode('library');
      setLabNavToken((n) => n + 1);
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLabFolder = (subject: Subject) => {
    setSelectedLabTopicId('');
    setSelectedLabFolderSubject(subject);
    setLabViewMode('library');
    setLabNavToken((n) => n + 1);
    setCurrentTab('heart-lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLessonsBySubject = (subject: Subject) => {
    setInitialLessonSubject(subject);
    setCurrentTab('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuizBySubject = (subject: Subject) => {
    setInitialQuizSubject(subject);
    setCurrentTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpen3DVideo = (videoId: string) => {
    setSelected3DVideoId(videoId);
    setCurrentTab('3d-videos');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLabTopic = (topicId: string) => {
    const ctx = getFolderContextForLab(topicId);
    setSelectedLabTopicId(topicId);
    setSelectedLabFolderSubject(ctx ? ctx.subjectFolder.subject : null);
    setLabViewMode('workspace');
    setLabNavToken((n) => n + 1);
    setCurrentTab('heart-lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTopicNotes = (topicId: string) => {
    setSelectedNoteTopicId(topicId);
    setCurrentTab('notes');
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
    <ErrorBoundary>
      <FirebaseProvider>
        <div className="min-h-screen flex flex-col bg-[#F7F8F7] text-slate-900 font-sans selection:bg-teal-600 selection:text-white">
          <Navbar currentTab={currentTab} onNavigate={handleNavigate} />

          <main className="flex-1 pb-16 md:pb-0">
            {currentTab === 'home' && (
              <LandingPage
                onNavigate={handleNavigate}
                onOpenLabTopic={handleOpenLabTopic}
                onOpenLessonsBySubject={handleOpenLessonsBySubject}
                onOpenQuizBySubject={handleOpenQuizBySubject}
              />
            )}

            {currentTab === 'dashboard' && (
              <StudentDashboard
                onNavigate={handleNavigate}
                onOpen3DVideo={handleOpen3DVideo}
                onOpenLabTopic={handleOpenLabTopic}
                onOpenTopicNotes={handleOpenTopicNotes}
                onAskAIAboutTopic={handleAskAIAboutTopic}
                initialSubjectFilter={initialLessonSubject}
                onConsumeSubjectFilter={() => setInitialLessonSubject(undefined)}
              />
            )}

            {(currentTab === 'heart-lab' || currentTab === 'virtual-labs') && (
              <UnifiedVirtualLab
                onNavigate={handleNavigate}
                onAskAIAboutTopic={handleAskAIAboutTopic}
                onOpenTopicNotes={handleOpenTopicNotes}
                onOpenQuizBySubject={handleOpenQuizBySubject}
                onOpenLessonsBySubject={handleOpenLessonsBySubject}
                initialTopicId={selectedLabTopicId}
                initialSubjectFolder={selectedLabFolderSubject}
                initialViewMode={labViewMode}
                navToken={labNavToken}
              />
            )}

            {currentTab === '3d-videos' && (
              <ThreeVideoStudio
                onNavigate={handleNavigate}
                onAskAIAboutTopic={handleAskAIAboutTopic}
                onOpenTopicNotes={handleOpenTopicNotes}
                initialVideoId={selected3DVideoId}
              />
            )}

            {currentTab === 'notes' && (
              <TopicNotesView
                onNavigate={handleNavigate}
                onOpenLabTopic={handleOpenLabTopic}
                onOpen3DVideo={handleOpen3DVideo}
                onAskAIAboutTopic={handleAskAIAboutTopic}
                initialTopicId={selectedNoteTopicId}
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
                onOpenTopicNotes={handleOpenTopicNotes}
                onOpenLabTopic={handleOpenLabTopic}
                onAskAIAboutTopic={handleAskAIAboutTopic}
                initialSubject={initialQuizSubject}
                onConsumeInitialSubject={() => setInitialQuizSubject(undefined)}
              />
            )}

            {currentTab === 'teacher' && (
              <TeacherDashboard
                onNavigate={handleNavigate}
                onOpenLabFolder={handleOpenLabFolder}
              />
            )}
          </main>

          <Footer onNavigate={handleNavigate} />

          <MobileBottomNav currentTab={currentTab} onNavigate={handleNavigate} />
        </div>
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
