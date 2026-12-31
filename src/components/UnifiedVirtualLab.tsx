import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ALL_TOPIC_LABS, LabTopicData, LabComponentItem, LabStep } from '../data/allLabsData';
import {
  SUBJECT_LAB_FOLDERS,
  getFolderContextForLab,
  getLabsInSubjectFolder,
  getLabsInTopicFolder,
  labFormatLabel,
} from '../data/labFolders';
import { ThreeVideoCanvas } from './three/ThreeVideoCanvas';
import { playHeartbeatSound } from '../utils/audioPulse';
import { TwoDimensionalTopicViewer } from './TwoDimensionalTopicViewer';
import { LabFolderLibrary, LabAudienceMode } from './LabFolderLibrary';
import { NavTab, Subject } from '../types';
import { getNoteByTopicId } from '../data/topicNotesData';
import {
  Folder,
  ChevronRight,
  Sparkles,
  Sliders,
  RotateCcw,
  Volume2,
  VolumeX,
  ArrowLeft,
  ArrowRight,
  HelpCircle,
  BookOpen,
  Layers,
  Activity,
  CheckCircle,
  CheckCircle2,
  Box,
  FileCode,
  Lightbulb,
  Share2,
  Check,
  GraduationCap,
  User,
  Compass,
  Zap,
  AlertCircle,
} from 'lucide-react';

interface UnifiedVirtualLabProps {
  onNavigate: (tab: NavTab) => void;
  onAskAIAboutTopic?: (topic: string) => void;
  onOpenTopicNotes?: (topicId: string) => void;
  onOpenQuizBySubject?: (subject: Subject) => void;
  onOpenLessonsBySubject?: (subject: Subject) => void;
  initialTopicId?: string;
  initialSubjectFolder?: Subject | null;
  initialViewMode?: 'library' | 'workspace';
  navToken?: number;
}

const AUDIENCE_STORAGE_KEY = 'veha_lab_audience_mode';
const VISITED_LABS_STORAGE_KEY = 'veha_visited_labs';

function readStoredAudienceMode(): LabAudienceMode {
  try {
    const val = window.localStorage.getItem(AUDIENCE_STORAGE_KEY);
    return val === 'teacher' ? 'teacher' : 'student';
  } catch {
    return 'student';
  }
}

function readVisitedLabs(): string[] {
  try {
    const raw = window.localStorage.getItem(VISITED_LABS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const UnifiedVirtualLab: React.FC<UnifiedVirtualLabProps> = ({
  onNavigate,
  onAskAIAboutTopic,
  onOpenTopicNotes,
  onOpenQuizBySubject,
  onOpenLessonsBySubject,
  initialTopicId = '',
  initialSubjectFolder = null,
  initialViewMode = 'library',
  navToken = 0,
}) => {
  const [viewMode, setViewMode] = useState<'library' | 'workspace'>(
    initialViewMode === 'workspace' && initialTopicId ? 'workspace' : 'library'
  );
  const [selectedFolderSubject, setSelectedFolderSubject] = useState<Subject | null>(
    initialSubjectFolder
  );
  const [currentTopicId, setCurrentTopicId] = useState<string>(
    initialTopicId || 'heart-exploration'
  );
  const [audienceMode, setAudienceMode] = useState<LabAudienceMode>(() => readStoredAudienceMode());
  const [visitedLabIds, setVisitedLabIds] = useState<string[]>(() => readVisitedLabs());
  const [copiedLink, setCopiedLink] = useState(false);

  const handleChangeAudienceMode = (mode: LabAudienceMode) => {
    setAudienceMode(mode);
    try {
      window.localStorage.setItem(AUDIENCE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  };

  const markLabVisited = (labId: string) => {
    setVisitedLabIds((prev) => {
      if (prev.includes(labId)) return prev;
      const updated = [...prev, labId];
      try {
        window.localStorage.setItem(VISITED_LABS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  const toggleLabCompleted = (labId: string) => {
    setVisitedLabIds((prev) => {
      const updated = prev.includes(labId)
        ? prev.filter((id) => id !== labId)
        : [...prev, labId];
      try {
        window.localStorage.setItem(VISITED_LABS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  // Sync incoming navigation requests strictly when navToken changes
  useEffect(() => {
    if (initialViewMode === 'workspace' && initialTopicId) {
      setCurrentTopicId(initialTopicId);
      setViewMode('workspace');
      const ctx = getFolderContextForLab(initialTopicId);
      if (ctx) {
        setSelectedFolderSubject(ctx.subjectFolder.subject);
      }
      markLabVisited(initialTopicId);
    } else {
      setViewMode('library');
      setSelectedFolderSubject(initialSubjectFolder ?? null);
    }
  }, [navToken]);

  const activeLab: LabTopicData =
    ALL_TOPIC_LABS.find((lab) => lab.id === currentTopicId) || ALL_TOPIC_LABS[0];

  const folderContext = useMemo(
    () => getFolderContextForLab(activeLab.id),
    [activeLab.id]
  );

  const subjectFolderLabs = useMemo(
    () =>
      folderContext
        ? getLabsInSubjectFolder(folderContext.subjectFolder.subject)
        : ALL_TOPIC_LABS,
    [folderContext]
  );

  const activeLabIndex = subjectFolderLabs.findIndex((l) => l.id === activeLab.id);
  const prevLab = activeLabIndex > 0 ? subjectFolderLabs[activeLabIndex - 1] : null;
  const nextLab =
    activeLabIndex >= 0 && activeLabIndex < subjectFolderLabs.length - 1
      ? subjectFolderLabs[activeLabIndex + 1]
      : null;

  const supports3D = activeLab.supports3D !== false && Boolean(activeLab.modelType);
  const supports2D = activeLab.supports2D !== false;

  const [renderMode, setRenderMode] = useState<'shaded' | 'sketch' | 'diagram2d'>(
    activeLab.defaultView ?? (supports3D ? 'shaded' : 'diagram2d')
  );
  const [cameraPreset, setCameraPreset] = useState<'cinematic' | 'front' | 'top' | 'closeup'>(
    'cinematic'
  );
  // Session guide tabs (components remain ALWAYS visible right beside the experiment)
  const [activeGuideTab, setActiveGuideTab] = useState<
    'walkthrough' | 'notes' | 'challenge' | 'teacher'
  >('walkthrough');

  const [stepIndex, setStepIndex] = useState<number>(0);
  const [sliderValue, setSliderValue] = useState<number>(activeLab.controls.sliderDefault ?? 50);
  const [secondarySliderValue, setSecondarySliderValue] = useState<number>(
    activeLab.controls.secondarySliderDefault ?? 0
  );
  const [toggleActive, setToggleActive] = useState<boolean>(
    activeLab.controls.toggleDefault ?? true
  );
  const [selectedComponentId, setSelectedComponentId] = useState<string>(
    activeLab.components[0]?.id || ''
  );
  const [challengeIndex, setChallengeIndex] = useState<number>(0);
  const [challengeFeedback, setChallengeFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);
  const [challengeScore, setChallengeScore] = useState<number>(0);

  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const soundIntervalRef = useRef<number | null>(null);

  // Reset controls & steps when active lab changes
  useEffect(() => {
    setStepIndex(0);
    setSliderValue(activeLab.controls.sliderDefault ?? 50);
    setSecondarySliderValue(activeLab.controls.secondarySliderDefault ?? 0);
    setToggleActive(activeLab.controls.toggleDefault ?? true);
    setSelectedComponentId(activeLab.components[0]?.id || '');
    setChallengeIndex(0);
    setChallengeFeedback(null);
    setChallengeScore(0);
    setCopiedLink(false);
    const labHas3D = activeLab.supports3D !== false && Boolean(activeLab.modelType);
    const preferredMode = activeLab.defaultView ?? (labHas3D ? 'shaded' : 'diagram2d');
    setRenderMode(preferredMode === 'diagram2d' || !labHas3D ? 'diagram2d' : 'shaded');
  }, [activeLab.id, activeLab.defaultView, activeLab.modelType, activeLab.supports3D]);

  useEffect(() => {
    if (audienceMode === 'student' && activeGuideTab === 'teacher') {
      setActiveGuideTab('walkthrough');
    }
  }, [audienceMode, activeGuideTab]);

  // Audio Pulse loop for Heart
  useEffect(() => {
    if (soundIntervalRef.current) {
      window.clearInterval(soundIntervalRef.current);
      soundIntervalRef.current = null;
    }

    if (viewMode === 'workspace' && soundEnabled && activeLab.id === 'heart-exploration') {
      const bpm = sliderValue || 72;
      const intervalMs = (60 / bpm) * 1000;
      soundIntervalRef.current = window.setInterval(() => {
        playHeartbeatSound(0.22);
      }, intervalMs);
    }

    return () => {
      if (soundIntervalRef.current) {
        window.clearInterval(soundIntervalRef.current);
      }
    };
  }, [soundEnabled, sliderValue, activeLab.id, viewMode]);

  const handleOpenLab = (labId: string) => {
    setCurrentTopicId(labId);
    const ctx = getFolderContextForLab(labId);
    if (ctx) {
      setSelectedFolderSubject(ctx.subjectFolder.subject);
    }
    markLabVisited(labId);
    setViewMode('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToFolder = (subject: Subject | null) => {
    setSelectedFolderSubject(subject);
    setViewMode('library');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyLabLink = () => {
    const url = `${window.location.origin}/?lab=${encodeURIComponent(activeLab.id)}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleSelectComponent = (comp: LabComponentItem) => {
    setSelectedComponentId(comp.id);
    if (activeGuideTab === 'challenge' && activeLab.challenges[challengeIndex]) {
      const target = activeLab.challenges[challengeIndex];
      if (comp.id === target.targetId) {
        setChallengeFeedback({
          isCorrect: true,
          message: `Correct — ${comp.name} is the right component.`,
        });
        setChallengeScore((s) => s + 1);
      } else {
        setChallengeFeedback({
          isCorrect: false,
          message: `Not quite. You picked ${comp.name}. Hint: ${target.hint}`,
        });
      }
    }
  };

  const handleNextChallenge = () => {
    setChallengeFeedback(null);
    if (challengeIndex < activeLab.challenges.length - 1) {
      setChallengeIndex((prev) => prev + 1);
    } else {
      setChallengeIndex(0);
    }
  };

  const handleAskAI = () => {
    if (onAskAIAboutTopic) {
      onAskAIAboutTopic(
        audienceMode === 'teacher'
          ? `Give me 3 classroom discussion questions and one quick prediction challenge for teaching "${activeLab.title}" (${activeLab.grade}).`
          : `Can you explain how the ${activeLab.title} works in simple terms for a student? Include an everyday example.`
      );
    } else {
      onNavigate('ai-mentor');
    }
  };

  // =========================================================
  // MODE 1: SUBJECT & TOPIC FOLDER BROWSER
  // =========================================================
  if (viewMode === 'library') {
    return (
      <LabFolderLibrary
        audienceMode={audienceMode}
        onChangeAudienceMode={handleChangeAudienceMode}
        selectedSubject={selectedFolderSubject}
        onSelectSubject={setSelectedFolderSubject}
        visitedLabIds={visitedLabIds}
        onOpenLab={handleOpenLab}
        onOpenTopicNotes={onOpenTopicNotes}
        onOpenQuizBySubject={onOpenQuizBySubject}
        onOpenLessonsBySubject={onOpenLessonsBySubject}
        onAskAIAboutTopic={onAskAIAboutTopic}
        onNavigate={onNavigate}
      />
    );
  }

  // =========================================================
  // MODE 2: SIMPLE EXPERIMENT SESSION (Stage + Side Components)
  // =========================================================
  const currentStep: LabStep | undefined = activeLab.steps[stepIndex];
  const activeComponent: LabComponentItem | undefined =
    activeLab.components.find((c) => c.id === selectedComponentId) || activeLab.components[0];
  const topicNote = getNoteByTopicId(activeLab.id);
  const subjectFolder = folderContext?.subjectFolder || SUBJECT_LAB_FOLDERS[0];
  const topicFolder = folderContext?.topicFolder;
  const isLabCompleted = visitedLabIds.includes(activeLab.id);

  const guideTabs: {
    id: 'walkthrough' | 'notes' | 'challenge' | 'teacher';
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] =
    audienceMode === 'teacher'
      ? [
          { id: 'teacher', label: 'Teaching guide', icon: GraduationCap },
          { id: 'walkthrough', label: 'Guided steps', icon: Compass },
          { id: 'notes', label: 'Study notes', icon: BookOpen },
          { id: 'challenge', label: 'Quick check', icon: Zap },
        ]
      : [
          { id: 'walkthrough', label: 'Guided steps', icon: Compass },
          { id: 'notes', label: 'Study notes', icon: BookOpen },
          { id: 'challenge', label: 'Quick check', icon: Zap },
        ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F7F8F7] text-slate-900 pb-16">
      {/* Compact Folder Breadcrumb & Quick-Switch Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <nav
            aria-label="Lab location"
            className="flex items-center gap-1.5 text-xs sm:text-sm min-w-0 overflow-x-auto"
          >
            <button
              type="button"
              onClick={() => handleBackToFolder(null)}
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <Folder className="w-4 h-4 text-teal-700" />
              All Labs
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <button
              type="button"
              onClick={() => handleBackToFolder(subjectFolder.subject)}
              className={`${subjectFolder.accentText} hover:underline font-medium whitespace-nowrap shrink-0 cursor-pointer`}
            >
              {subjectFolder.name}
            </button>
            {topicFolder && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 hidden sm:inline" />
                <button
                  type="button"
                  onClick={() => handleBackToFolder(subjectFolder.subject)}
                  className="text-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0 hidden sm:inline cursor-pointer"
                >
                  {topicFolder.label}
                </button>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="font-semibold text-slate-900 truncate">{activeLab.shortTitle}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <select
              aria-label={`Switch lab in ${subjectFolder.name}`}
              value={activeLab.id}
              onChange={(e) => handleOpenLab(e.target.value)}
              className="px-3 py-1.5 text-xs font-medium bg-[#F7F8F7] border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 max-w-[210px] cursor-pointer"
            >
              {subjectFolder.topics.map((topic) => (
                <optgroup key={topic.id} label={topic.label}>
                  {getLabsInTopicFolder(topic).map((lab) => (
                    <option key={lab.id} value={lab.id}>
                      {lab.shortTitle}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            <div className="flex items-center gap-0.5 p-0.5 bg-slate-200/70 rounded-lg">
              <button
                type="button"
                onClick={() => handleChangeAudienceMode('student')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  audienceMode === 'student'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <User className="w-3 h-3" />
                Student
              </button>
              <button
                type="button"
                onClick={() => handleChangeAudienceMode('teacher')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  audienceMode === 'teacher'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <GraduationCap className="w-3 h-3" />
                Teacher
              </button>
            </div>

            {audienceMode === 'teacher' && (
              <button
                type="button"
                onClick={handleCopyLabLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    Copied
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    Share link
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Container — full desktop presence for stage + components beside it */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Clean Editorial Lab Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-1.5 tabular-nums">
              <span className={`font-semibold ${subjectFolder.accentText}`}>
                {subjectFolder.name}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeLab.grade}</span>
              <span aria-hidden="true">·</span>
              <span>{labFormatLabel(activeLab)}</span>
              <span aria-hidden="true">·</span>
              <span>{activeLab.components.length} components</span>
              {audienceMode === 'teacher' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-700 font-medium">
                    {activeLab.curriculumStandard}
                  </span>
                </>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              {activeLab.title}
            </h1>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
              {activeLab.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start md:self-auto">
            {audienceMode === 'student' && (
              <button
                type="button"
                onClick={() => toggleLabCompleted(activeLab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isLabCompleted
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isLabCompleted ? 'Explored' : 'Mark done'}
              </button>
            )}
            <button
              type="button"
              onClick={handleAskAI}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-700" />
              {audienceMode === 'teacher' ? 'Discussion prompts' : 'Ask AI mentor'}
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenQuizBySubject
                  ? onOpenQuizBySubject(subjectFolder.subject)
                  : onNavigate('quiz')
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Take quiz
            </button>
          </div>
        </div>

        {/* ========================================================= */}
        {/* MAIN EXPERIMENT SESSION: STAGE (LEFT) + COMPONENTS (RIGHT) */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Live 2D/3D Experiment Stage + Simple Controls (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {/* Simple Mode & Camera Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto max-w-full">
                {supports3D && (
                  <>
                    <button
                      type="button"
                      onClick={() => setRenderMode('shaded')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        renderMode === 'shaded'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Box className="w-3.5 h-3.5" />
                      3D model
                    </button>
                    <button
                      type="button"
                      onClick={() => setRenderMode('sketch')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        renderMode === 'sketch'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <FileCode className="w-3.5 h-3.5" />
                      3D sketch
                    </button>
                  </>
                )}

                {supports2D && (
                  <button
                    type="button"
                    onClick={() => setRenderMode('diagram2d')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      renderMode === 'diagram2d' || !supports3D
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Activity className="w-3.5 h-3.5" />
                    {supports3D ? '2D simulation' : '2D interactive model'}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                {supports3D && renderMode !== 'diagram2d' && (
                  <div className="flex items-center gap-0.5 p-1 bg-slate-200/70 rounded-lg text-xs">
                    {(['cinematic', 'front', 'top', 'closeup'] as const).map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setCameraPreset(preset)}
                        className={`px-2 py-1 rounded-md capitalize font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          cameraPreset === preset
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                )}

                {activeLab.id === 'heart-exploration' && (
                  <button
                    type="button"
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      soundEnabled
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900'
                    }`}
                    title={soundEnabled ? 'Mute heartbeat audio' : 'Play heartbeat audio'}
                  >
                    {soundEnabled ? (
                      <Volume2 className="w-3.5 h-3.5" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5" />
                    )}
                    <span>{soundEnabled ? 'Audio on' : 'Audio'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Simulation Canvas Stage */}
            <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 p-2 sm:p-3 flex flex-col justify-center min-h-[440px] sm:min-h-[520px]">
              {renderMode === 'diagram2d' || !supports3D || !activeLab.modelType ? (
                <div className="w-full h-full min-h-[420px] sm:min-h-[500px] flex items-center justify-center">
                  <TwoDimensionalTopicViewer
                    topicId={activeLab.id}
                    sliderValue={sliderValue}
                    secondarySliderValue={secondarySliderValue}
                    toggleActive={toggleActive}
                    stepIndex={stepIndex}
                    selectedComponentId={selectedComponentId}
                    onSelectComponent={(id) => setSelectedComponentId(id)}
                  />
                </div>
              ) : (
                <div className="w-full h-full min-h-[420px] sm:min-h-[500px] relative">
                  <ThreeVideoCanvas
                    modelType={activeLab.modelType}
                    renderMode={renderMode === 'sketch' ? 'sketch' : 'shaded'}
                    cameraPreset={cameraPreset}
                    isPlaying={true}
                    sliderValue={sliderValue}
                    secondarySliderValue={secondarySliderValue}
                    toggleState={toggleActive}
                  />
                </div>
              )}
            </div>

            {/* Simple Controls Directly Below Canvas */}
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-teal-700" />
                  <h2 className="font-display text-sm font-semibold text-slate-900">
                    Experiment Controls
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSliderValue(activeLab.controls.sliderDefault ?? 50);
                    setSecondarySliderValue(activeLab.controls.secondarySliderDefault ?? 0);
                    setToggleActive(activeLab.controls.toggleDefault ?? true);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset values
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {activeLab.controls.sliderLabel && (
                  <div>
                    <div className="flex justify-between items-baseline text-xs mb-2">
                      <label htmlFor="primary-lab-slider" className="font-medium text-slate-700">
                        {activeLab.controls.sliderLabel}
                      </label>
                      <span className="font-mono font-semibold text-teal-800 tabular-nums">
                        {sliderValue} {activeLab.controls.sliderUnit}
                      </span>
                    </div>
                    <input
                      id="primary-lab-slider"
                      type="range"
                      min={activeLab.controls.sliderMin ?? 0}
                      max={activeLab.controls.sliderMax ?? 100}
                      step={activeLab.controls.sliderStep ?? 1}
                      value={sliderValue}
                      onChange={(e) => setSliderValue(Number(e.target.value))}
                      className="w-full accent-teal-700 cursor-pointer h-2 bg-slate-200 rounded-lg"
                    />
                    <div className="flex justify-between text-[11px] text-slate-500 font-mono tabular-nums mt-1">
                      <span>
                        {activeLab.controls.sliderMin} {activeLab.controls.sliderUnit}
                      </span>
                      <span>
                        {activeLab.controls.sliderMax} {activeLab.controls.sliderUnit}
                      </span>
                    </div>
                  </div>
                )}

                {activeLab.controls.secondarySliderLabel && (
                  <div>
                    <div className="flex justify-between items-baseline text-xs mb-2">
                      <label
                        htmlFor="secondary-lab-slider"
                        className="font-medium text-slate-700"
                      >
                        {activeLab.controls.secondarySliderLabel}
                      </label>
                      <span className="font-mono font-semibold text-teal-800 tabular-nums">
                        {secondarySliderValue} {activeLab.controls.secondarySliderUnit}
                      </span>
                    </div>
                    <input
                      id="secondary-lab-slider"
                      type="range"
                      min={activeLab.controls.secondarySliderMin ?? 0}
                      max={activeLab.controls.secondarySliderMax ?? 100}
                      value={secondarySliderValue}
                      onChange={(e) => setSecondarySliderValue(Number(e.target.value))}
                      className="w-full accent-teal-700 cursor-pointer h-2 bg-slate-200 rounded-lg"
                    />
                    <div className="flex justify-between text-[11px] text-slate-500 font-mono tabular-nums mt-1">
                      <span>
                        {activeLab.controls.secondarySliderMin}{' '}
                        {activeLab.controls.secondarySliderUnit}
                      </span>
                      <span>
                        {activeLab.controls.secondarySliderMax}{' '}
                        {activeLab.controls.secondarySliderUnit}
                      </span>
                    </div>
                  </div>
                )}

                {activeLab.controls.toggleLabel && (
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div>
                      <div className="text-xs font-medium text-slate-800">
                        {activeLab.controls.toggleLabel}
                      </div>
                      <div className="text-xs text-slate-500">
                        {toggleActive ? 'Active in simulation' : 'Paused in simulation'}
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={toggleActive}
                      onClick={() => setToggleActive(!toggleActive)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer shrink-0 ${
                        toggleActive ? 'bg-teal-700' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          toggleActive ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: ALWAYS-VISIBLE EXPERIMENT COMPONENTS BESIDE THE STAGE (4 Cols) */}
          <aside
            aria-label="Experiment components"
            className="lg:col-span-4 lg:sticky lg:top-20 bg-white border border-slate-200 rounded-xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Layers className={`w-4 h-4 shrink-0 ${subjectFolder.accentText}`} />
                <h2 className="font-display text-base font-semibold text-slate-900 truncate">
                  Experiment Components
                </h2>
              </div>
              <span className="text-xs text-slate-500 tabular-nums shrink-0">
                {activeLab.components.length} parts
              </span>
            </div>

            <div className="p-4 space-y-2 max-h-[340px] overflow-y-auto">
              <p className="text-xs text-slate-500 px-1 pb-1">
                {activeGuideTab === 'challenge'
                  ? 'Click the matching component below to answer the quick check.'
                  : 'Select any part to see its role and highlight it in the 2D model.'}
              </p>

              {activeLab.components.map((comp, idx) => {
                const isSelected = comp.id === selectedComponentId;
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => handleSelectComponent(comp)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-[#F7F8F7] border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span
                          className={`text-[11px] font-mono tabular-nums ${
                            isSelected ? 'text-teal-300' : 'text-slate-400'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm font-semibold truncate">{comp.name}</span>
                      </div>
                      <span
                        className={`text-xs block pl-6 ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {comp.category}
                      </span>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-teal-300' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Component Live Details */}
            {activeComponent && (
              <div className="p-5 border-t border-slate-200 bg-[#FAFBFA] space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {activeComponent.name}
                  </h3>
                  <span className={`text-xs font-medium ${subjectFolder.accentText}`}>
                    {activeComponent.category}
                  </span>
                </div>

                <div className="space-y-2 text-xs leading-relaxed">
                  <div>
                    <span className="font-semibold text-slate-900">Primary role: </span>
                    <span className="text-slate-600">{activeComponent.role}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">How it works: </span>
                    <span className="text-slate-600">{activeComponent.mechanism}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-200/80 flex items-start gap-2 text-slate-700">
                    <Lightbulb className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                    <span>{activeComponent.funFact}</span>
                  </div>
                </div>

                {supports3D && (
                  <button
                    type="button"
                    onClick={() =>
                      setRenderMode(renderMode === 'sketch' ? 'shaded' : 'sketch')
                    }
                    className="w-full mt-1 py-2 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-800 transition-colors cursor-pointer"
                  >
                    {renderMode === 'sketch'
                      ? 'Switch back to 3D model'
                      : 'Inspect in 3D sketch view'}
                  </button>
                )}
              </div>
            )}
          </aside>
        </div>

        {/* ========================================================= */}
        {/* SESSION COMPANION: GUIDED STEPS, NOTES, QUIZ & TEACHER GUIDE */}
        {/* (Placed cleanly below so side Components never get hidden) */}
        {/* ========================================================= */}
        <section className="space-y-4 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto max-w-full">
              {guideTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeGuideTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveGuideTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeGuideTab === 'walkthrough' && (
              <span className="text-xs text-slate-500 tabular-nums">
                Step {stepIndex + 1} of {activeLab.steps.length}
              </span>
            )}
          </div>

          {/* GUIDED STEPS */}
          {activeGuideTab === 'walkthrough' && currentStep && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="max-w-3xl space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span className={`font-semibold ${subjectFolder.accentText}`}>
                      Step {stepIndex + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{currentStep.title}</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-slate-900 leading-snug">
                    {currentStep.heading}
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed">{currentStep.summary}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-900">How it works:</strong>{' '}
                    {currentStep.mechanics}
                  </p>
                  <div className="pt-2 flex items-start gap-2 text-xs text-slate-700">
                    <Lightbulb className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">Key takeaway:</strong>{' '}
                      {currentStep.keyTakeaway}
                    </span>
                  </div>
                </div>

                {/* Step Selector Dots & Prev/Next */}
                <div className="flex flex-col items-start md:items-end gap-4 shrink-0">
                  <div className="flex items-center gap-1.5">
                    {activeLab.steps.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setStepIndex(idx)}
                        aria-label={`Go to step ${idx + 1}`}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          idx === stepIndex
                            ? 'bg-teal-700 w-6'
                            : idx < stepIndex
                            ? 'bg-teal-300 w-2.5'
                            : 'bg-slate-200 w-2.5'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setStepIndex((s) => Math.max(0, s - 1))}
                      disabled={stepIndex === 0}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (stepIndex < activeLab.steps.length - 1) {
                          setStepIndex((s) => s + 1);
                        } else {
                          setActiveGuideTab('challenge');
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 hover:bg-teal-800 text-white cursor-pointer transition-colors"
                    >
                      {stepIndex === activeLab.steps.length - 1 ? 'Try quick check' : 'Next step'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STUDY NOTES */}
          {activeGuideTab === 'notes' && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
              {!topicNote ? (
                <p className="text-sm text-slate-500 text-center py-4">
                  No study notes are linked to this lab yet.
                </p>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <div>
                      <h2 className="font-display text-lg font-semibold text-slate-900">
                        {topicNote.shortTitle}
                      </h2>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {topicNote.readTimeMinutes} min read · {topicNote.grade}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenTopicNotes
                          ? onOpenTopicNotes(topicNote.id)
                          : onNavigate('notes')
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Open full notes & flashcards
                    </button>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
                    {topicNote.summary}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {topicNote.coreConcepts.slice(0, 2).map((concept, idx) => (
                      <div key={idx} className="bg-[#F7F8F7] rounded-lg p-4 space-y-1">
                        <h3 className="text-sm font-semibold text-slate-900">{concept.title}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {concept.explanation}
                        </p>
                      </div>
                    ))}
                  </div>

                  {topicNote.equationsAndLaws && topicNote.equationsAndLaws.length > 0 && (
                    <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs">
                      <span className="font-semibold text-slate-900">
                        {topicNote.equationsAndLaws[0].name}:
                      </span>
                      {topicNote.equationsAndLaws[0].formula && (
                        <code className="font-mono font-semibold text-teal-800">
                          {topicNote.equationsAndLaws[0].formula}
                        </code>
                      )}
                      <span className="text-slate-600">
                        {topicNote.equationsAndLaws[0].explanation}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* QUICK CHECK (linked directly to side Components panel!) */}
          {activeGuideTab === 'challenge' && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900">
                    Quick Identify Check
                  </h2>
                  <p className="text-xs text-slate-500">
                    Click the matching part in the Experiment Components panel beside the lab (or
                    below).
                  </p>
                </div>
                <span className="text-xs font-mono font-semibold text-teal-800 tabular-nums">
                  Score: {challengeScore}
                </span>
              </div>

              {activeLab.challenges[challengeIndex] ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-slate-500 tabular-nums">
                      Question {challengeIndex + 1} of {activeLab.challenges.length}
                    </p>
                    <p className="text-base font-semibold text-slate-900 mt-1 leading-snug">
                      {activeLab.challenges[challengeIndex].prompt}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {activeLab.components.map((comp) => (
                      <button
                        key={comp.id}
                        type="button"
                        onClick={() => handleSelectComponent(comp)}
                        className="px-3.5 py-2 rounded-lg bg-[#F7F8F7] hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-900 transition-colors cursor-pointer"
                      >
                        {comp.name}
                      </button>
                    ))}
                  </div>

                  {challengeFeedback && (
                    <div
                      className={`p-3.5 rounded-lg border text-xs flex items-start gap-2 ${
                        challengeFeedback.isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-rose-50 border-rose-200 text-rose-900'
                      }`}
                    >
                      {challengeFeedback.isCorrect ? (
                        <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <HelpCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                      )}
                      <span>{challengeFeedback.message}</span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuizBySubject
                          ? onOpenQuizBySubject(subjectFolder.subject)
                          : onNavigate('quiz')
                      }
                      className="text-xs font-medium text-teal-800 hover:underline cursor-pointer"
                    >
                      Open full {subjectFolder.name} quiz
                    </button>
                    <button
                      type="button"
                      onClick={handleNextChallenge}
                      className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Next question
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-600 py-4">
                  No quick check questions for this lab yet. Try the full subject quiz!
                </p>
              )}
            </div>
          )}

          {/* TEACHER GUIDE */}
          {activeGuideTab === 'teacher' && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900">
                    Classroom Teaching Guide — {activeLab.shortTitle}
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">{activeLab.curriculumStandard}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLabLink}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                    {copiedLink ? 'Direct link copied' : 'Copy student link'}
                  </button>
                  <button
                    type="button"
                    onClick={handleAskAI}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Generate prompts
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-semibold text-slate-900 mb-2">
                    Suggested 4-Step Class Flow
                  </h3>
                  <ol className="space-y-2 text-xs text-slate-700 leading-relaxed list-decimal list-inside">
                    <li>
                      Ask students to predict what happens when adjusting{' '}
                      <strong className="text-slate-900">
                        {activeLab.controls.sliderLabel || 'the main variable'}
                      </strong>
                      .
                    </li>
                    <li>
                      Walk through all <strong className="text-slate-900">{activeLab.steps.length} guided steps</strong>{' '}
                      while clicking matching parts in the Components panel beside the stage.
                    </li>
                    <li>
                      Compare 2D and 3D views (where available) so learners link structure to graphs.
                    </li>
                    <li>
                      Finish with the quick check or the full {subjectFolder.name} quiz.
                    </li>
                  </ol>
                </div>

                {topicNote?.commonMisconceptions && topicNote.commonMisconceptions.length > 0 && (
                  <div className="bg-[#F7F8F7] rounded-lg p-4 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      Common Misconception to Address
                    </div>
                    <p className="text-xs text-slate-700 italic">
                      “{topicNote.commonMisconceptions[0].myth}”
                    </p>
                    <p className="text-xs text-emerald-800 leading-relaxed">
                      <strong>Reality:</strong> {topicNote.commonMisconceptions[0].scientificReality}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Previous / Next Lab within the Same Subject Folder */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {prevLab ? (
            <button
              type="button"
              onClick={() => handleOpenLab(prevLab.id)}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-left transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500 shrink-0" />
              <div>
                <span className="text-xs text-slate-500 block">
                  Previous in {subjectFolder.name}
                </span>
                <span className="text-sm font-semibold text-slate-900">{prevLab.shortTitle}</span>
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleBackToFolder(subjectFolder.subject)}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-left transition-colors cursor-pointer"
            >
              <Folder className={`w-4 h-4 shrink-0 ${subjectFolder.accentText}`} />
              <div>
                <span className="text-xs text-slate-500 block">Back to folder</span>
                <span className="text-sm font-semibold text-slate-900">
                  All {subjectFolder.name} labs
                </span>
              </div>
            </button>
          )}

          {nextLab ? (
            <button
              type="button"
              onClick={() => handleOpenLab(nextLab.id)}
              className="flex items-center justify-end gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-right transition-colors cursor-pointer"
            >
              <div>
                <span className="text-xs text-slate-500 block">Next in {subjectFolder.name}</span>
                <span className="text-sm font-semibold text-slate-900">{nextLab.shortTitle}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleBackToFolder(null)}
              className="flex items-center justify-end gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-right transition-colors cursor-pointer"
            >
              <div>
                <span className="text-xs text-slate-500 block">Browse more subjects</span>
                <span className="text-sm font-semibold text-slate-900">All subject folders</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
