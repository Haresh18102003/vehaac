import React, { useEffect, useState, useMemo, useCallback } from 'react';
import {
  Search,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Cloud,
  CloudUpload,
  Plus,
  X,
  FlaskConical,
  BookOpen,
  PlayCircle,
  Bot,
  Trash2,
  RefreshCw,
  Loader2,
  Check,
  AlertCircle,
  LogIn,
} from 'lucide-react';
import {
  CloudLesson,
  LessonDifficulty,
  NavTab,
  Subject,
  UserLessonProgress,
} from '../types';
import { useFirebase } from '../contexts/FirebaseContext';
import {
  fetchPublishedCloudLessons,
  fetchUserLessonProgress,
  upsertUserLessonProgress,
  publishCloudLesson,
  deleteCloudLesson,
  seedOfficialCatalogToCloud,
  getBundledCatalogAsCloudLessons,
} from '../services/cloudLessonsService';
import { OFFICIAL_CLOUD_LESSONS } from '../data/cloudLessonsCatalog';

interface StudentDashboardProps {
  onNavigate: (tab: NavTab) => void;
  onOpen3DVideo: (videoId: string) => void;
  onOpenLabTopic: (topicId: string) => void;
  onOpenTopicNotes: (topicId: string) => void;
  onAskAIAboutTopic?: (prompt: string) => void;
  initialSubjectFilter?: Subject | 'all';
  onConsumeSubjectFilter?: () => void;
}

const SUBJECT_TABS: { id: Subject | 'all'; label: string }[] = [
  { id: 'all', label: 'All Subjects' },
  { id: 'biology', label: 'Biology' },
  { id: 'chemistry', label: 'Chemistry' },
  { id: 'physics', label: 'Physics' },
  { id: 'mathematics', label: 'Mathematics' },
];

const DIFFICULTY_OPTIONS: (LessonDifficulty | 'all')[] = [
  'all',
  'Foundation',
  'Intermediate',
  'Advanced',
];

function renderInlineFormatted(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\$[^$]+\$)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('$') && token.endsWith('$')) {
      const cleaned = token
        .slice(1, -1)
        .replace(/\\text\{([^}]*)\}/g, '$1')
        .replace(/\\rightarrow/g, '→')
        .replace(/\\implies/g, '⇒')
        .replace(/\\approx/g, '≈')
        .replace(/\\propto/g, '∝')
        .replace(/\\cdot/g, '·')
        .replace(/\\circ/g, '°')
        .replace(/\\lambda/g, 'λ')
        .replace(/\\Delta/g, 'Δ')
        .replace(/\\delta/g, 'δ')
        .replace(/\\sqrt\{([^}]*)\}/g, '√($1)')
        .replace(/\\langle/g, '⟨')
        .replace(/\\rangle/g, '⟩')
        .replace(/\\vec\{([^}]*)\}/g, '$1⃗');
      return (
        <code
          key={idx}
          className="font-mono text-[0.9em] text-teal-900 bg-teal-50/70 px-1.5 py-0.5 rounded"
        >
          {cleaned}
        </code>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

function SafeMarkdownContent({ content }: { content: string }) {
  const blocks = content.split(/\n\n+/);
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith('## ')) {
          return (
            <h3
              key={i}
              className="font-display text-xl font-bold text-slate-900 pt-2 first:pt-0"
            >
              {trimmed.slice(3)}
            </h3>
          );
        }

        if (trimmed.startsWith('$$') && trimmed.endsWith('$$')) {
          const eq = trimmed
            .slice(2, -2)
            .replace(/\\text\{([^}]*)\}/g, '$1')
            .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1) / ($2)')
            .replace(/\\rightarrow/g, '→')
            .replace(/\\implies/g, '⇒')
            .replace(/\\approx/g, '≈')
            .replace(/\\propto/g, '∝')
            .replace(/\\cdot/g, '×')
            .replace(/\\lambda/g, 'λ')
            .replace(/\\Delta/g, 'Δ')
            .replace(/\\sqrt\{([^}]*)\}/g, '√($1)')
            .replace(/\\langle/g, '⟨')
            .replace(/\\rangle/g, '⟩')
            .replace(/\\vec\{([^}]*)\}/g, '$1⃗');
          return (
            <div
              key={i}
              className="py-3.5 px-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm sm:text-base text-slate-900 text-center overflow-x-auto"
            >
              {eq}
            </div>
          );
        }

        const lines = trimmed.split('\n');
        const isBulletList = lines.every((l) => l.trim().startsWith('- '));
        const isNumberList = lines.every((l) => /^\d+\.\s/.test(l.trim()));

        if (isBulletList) {
          return (
            <ul key={i} className="space-y-2 pl-5 list-disc text-slate-700 text-[15px] leading-relaxed">
              {lines.map((line, j) => (
                <li key={j}>{renderInlineFormatted(line.trim().slice(2))}</li>
              ))}
            </ul>
          );
        }

        if (isNumberList) {
          return (
            <ol key={i} className="space-y-2 pl-5 list-decimal text-slate-700 text-[15px] leading-relaxed">
              {lines.map((line, j) => (
                <li key={j}>
                  {renderInlineFormatted(line.trim().replace(/^\d+\.\s/, ''))}
                </li>
              ))}
            </ol>
          );
        }

        // Mixed heading + paragraph block
        if (lines[0].startsWith('## ')) {
          return (
            <div key={i} className="space-y-2 pt-2 first:pt-0">
              <h3 className="font-display text-xl font-bold text-slate-900">
                {lines[0].slice(3)}
              </h3>
              <p className="text-[15px] text-slate-700 leading-relaxed">
                {renderInlineFormatted(lines.slice(1).join(' '))}
              </p>
            </div>
          );
        }

        return (
          <p key={i} className="text-[15px] text-slate-700 leading-relaxed">
            {renderInlineFormatted(lines.join(' '))}
          </p>
        );
      })}
    </div>
  );
}

function getFriendlyError(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error);
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.error === 'string') {
      const lower = parsed.error.toLowerCase();
      if (lower.includes('permission') || lower.includes('insufficient')) {
        return 'Permission denied. Please sign in with a verified Google account authorized for this action.';
      }
      if (lower.includes('quota') || lower.includes('resource-exhausted')) {
        return 'Cloud daily limit reached. You can keep reading all bundled lessons offline.';
      }
      return parsed.error;
    }
  } catch {
    // Plain error string
  }
  return raw;
}

export function StudentDashboard({
  onNavigate,
  onOpen3DVideo,
  onOpenLabTopic,
  onOpenTopicNotes,
  onAskAIAboutTopic,
  initialSubjectFilter,
  onConsumeSubjectFilter,
}: StudentDashboardProps) {
  const { user, isAdmin, signInWithGoogle, isSigningIn } = useFirebase();

  const [cloudLessons, setCloudLessons] = useState<CloudLesson[]>([]);
  const [cloudLoaded, setCloudLoaded] = useState(false);
  const [loadingLessons, setLoadingLessons] = useState(true);
  const [cloudReachable, setCloudReachable] = useState(true);

  const [progressMap, setProgressMap] = useState<Record<string, UserLessonProgress>>({});
  const [activeLesson, setActiveLesson] = useState<CloudLesson | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [savingProgress, setSavingProgress] = useState(false);

  const [subjectFilter, setSubjectFilter] = useState<Subject | 'all'>(
    initialSubjectFilter || 'all'
  );
  const [difficultyFilter, setDifficultyFilter] = useState<LessonDifficulty | 'all'>('all');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [showPublishModal, setShowPublishModal] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSyncingCatalog, setIsSyncingCatalog] = useState(false);
  const [syncProgress, setSyncProgress] = useState<{ done: number; total: number } | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  // Publish form state
  const [formTitle, setFormTitle] = useState('');
  const [formSubject, setFormSubject] = useState<Subject>('biology');
  const [formGrade, setFormGrade] = useState('7–9');
  const [formDifficulty, setFormDifficulty] = useState<LessonDifficulty>('Intermediate');
  const [formDuration, setFormDuration] = useState(12);
  const [formSummary, setFormSummary] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formObjectives, setFormObjectives] = useState('');
  const [formKeyPoints, setFormKeyPoints] = useState('');
  const [formTags, setFormTags] = useState('');

  useEffect(() => {
    if (initialSubjectFilter) {
      setSubjectFilter(initialSubjectFilter);
      onConsumeSubjectFilter?.();
    }
  }, [initialSubjectFilter, onConsumeSubjectFilter]);

  const loadCloudCatalog = useCallback(async () => {
    setLoadingLessons(true);
    const result = await fetchPublishedCloudLessons();
    setCloudLessons(result.lessons);
    setCloudReachable(result.fromCloud);
    setCloudLoaded(true);
    setLoadingLessons(false);
  }, []);

  useEffect(() => {
    loadCloudCatalog();
  }, [loadCloudCatalog]);

  useEffect(() => {
    let active = true;
    if (!user) {
      setProgressMap({});
      return;
    }
    fetchUserLessonProgress(user.uid).then((map) => {
      if (active) setProgressMap(map);
    });
    return () => {
      active = false;
    };
  }, [user]);

  // Merge cloud lessons with bundled official catalog so all 24+ lessons are always free & readable
  const displayedLessons = useMemo(() => {
    const map = new Map<string, CloudLesson>();
    for (const bundled of getBundledCatalogAsCloudLessons()) {
      map.set(bundled.id, bundled);
    }
    for (const cloud of cloudLessons) {
      map.set(cloud.id, cloud);
    }
    return Array.from(map.values());
  }, [cloudLessons]);

  const missingOfficialCount = useMemo(() => {
    const cloudIds = new Set(cloudLessons.map((l) => l.id));
    return OFFICIAL_CLOUD_LESSONS.filter((l) => !cloudIds.has(l.id)).length;
  }, [cloudLessons]);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return displayedLessons.filter((lesson) => {
      if (subjectFilter !== 'all' && lesson.subject !== subjectFilter) return false;
      if (difficultyFilter !== 'all' && lesson.difficulty !== difficultyFilter) return false;
      if (bookmarkedOnly && !progressMap[lesson.id]?.bookmarked) return false;
      if (!q) return true;
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.summary.toLowerCase().includes(q) ||
        lesson.tags.some((t) => t.toLowerCase().includes(q)) ||
        lesson.subject.toLowerCase().includes(q)
      );
    });
  }, [displayedLessons, subjectFilter, difficultyFilter, bookmarkedOnly, searchQuery, progressMap]);

  const completedCount = useMemo(
    () => Object.values(progressMap).filter((p) => p.status === 'completed').length,
    [progressMap]
  );

  const bookmarkedCount = useMemo(
    () => Object.values(progressMap).filter((p) => p.bookmarked).length,
    [progressMap]
  );

  const openLessonReader = (lesson: CloudLesson) => {
    setActiveLesson(lesson);
    setNoteDraft(progressMap[lesson.id]?.personalNote || '');
    setFeedback(null);
  };

  const handleToggleBookmark = async (lesson: CloudLesson, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!user) {
      setFeedback({ type: 'error', text: 'Sign in with Google to save bookmarks to your free cloud account.' });
      return;
    }
    const existing = progressMap[lesson.id];
    const next = {
      status: existing?.status || ('in_progress' as const),
      progressPercentage: existing?.progressPercentage ?? 25,
      bookmarked: !existing?.bookmarked,
      personalNote: existing?.personalNote || '',
    };
    setProgressMap((prev) => ({
      ...prev,
      [lesson.id]: { userId: user.uid, lessonId: lesson.id, ...next },
    }));
    try {
      await upsertUserLessonProgress(user.uid, lesson.id, next);
    } catch (err) {
      setFeedback({ type: 'error', text: getFriendlyError(err) });
      setProgressMap((prev) => {
        const clone = { ...prev };
        if (existing) clone[lesson.id] = existing;
        else delete clone[lesson.id];
        return clone;
      });
    }
  };

  const handleToggleComplete = async (lesson: CloudLesson) => {
    if (!user) {
      setFeedback({ type: 'error', text: 'Sign in with Google to track completion across devices.' });
      return;
    }
    setSavingProgress(true);
    const existing = progressMap[lesson.id];
    const isNowComplete = existing?.status !== 'completed';
    const next = {
      status: isNowComplete ? ('completed' as const) : ('in_progress' as const),
      progressPercentage: isNowComplete ? 100 : 50,
      bookmarked: existing?.bookmarked || false,
      personalNote: noteDraft,
    };
    try {
      await upsertUserLessonProgress(user.uid, lesson.id, next);
      setProgressMap((prev) => ({
        ...prev,
        [lesson.id]: { userId: user.uid, lessonId: lesson.id, ...next },
      }));
      setFeedback({
        type: 'success',
        text: isNowComplete ? 'Marked as complete and synced to cloud.' : 'Status updated to in progress.',
      });
    } catch (err) {
      setFeedback({ type: 'error', text: getFriendlyError(err) });
    } finally {
      setSavingProgress(false);
    }
  };

  const handleSaveNote = async (lesson: CloudLesson) => {
    if (!user) {
      setFeedback({ type: 'error', text: 'Sign in with Google to save private study notes to the cloud.' });
      return;
    }
    setSavingProgress(true);
    const existing = progressMap[lesson.id];
    const next = {
      status: existing?.status || ('in_progress' as const),
      progressPercentage: existing?.progressPercentage ?? 50,
      bookmarked: existing?.bookmarked || false,
      personalNote: noteDraft,
    };
    try {
      await upsertUserLessonProgress(user.uid, lesson.id, next);
      setProgressMap((prev) => ({
        ...prev,
        [lesson.id]: { userId: user.uid, lessonId: lesson.id, ...next },
      }));
      setFeedback({ type: 'success', text: 'Personal note saved privately to your cloud account.' });
    } catch (err) {
      setFeedback({ type: 'error', text: getFriendlyError(err) });
    } finally {
      setSavingProgress(false);
    }
  };

  const handleSeedCatalog = async () => {
    if (!user) {
      await signInWithGoogle();
      return;
    }
    setIsSyncingCatalog(true);
    setFeedback(null);
    setSyncProgress({ done: 0, total: missingOfficialCount || OFFICIAL_CLOUD_LESSONS.length });
    try {
      const count = await seedOfficialCatalogToCloud(user, isAdmin, (done, total) => {
        setSyncProgress({ done, total });
      });
      await loadCloudCatalog();
      setFeedback({
        type: 'success',
        text:
          count === 0
            ? 'All official curriculum lessons are already stored in the cloud.'
            : `Synced ${count} free STEM lessons to Firestore for public access.`,
      });
    } catch (err) {
      setFeedback({ type: 'error', text: getFriendlyError(err) });
    } finally {
      setIsSyncingCatalog(false);
      setSyncProgress(null);
    }
  };

  const handlePublishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsPublishing(true);
    setFeedback(null);
    try {
      const created = await publishCloudLesson(user, isAdmin, {
        title: formTitle,
        subject: formSubject,
        grade: formGrade,
        difficulty: formDifficulty,
        durationMinutes: formDuration,
        summary: formSummary,
        contentMarkdown: formContent,
        objectives: formObjectives.split('\n').filter((l) => l.trim().length > 0),
        keyPoints: formKeyPoints.split('\n').filter((l) => l.trim().length > 0),
        tags: formTags.split(',').filter((t) => t.trim().length > 0),
      });
      setCloudLessons((prev) => [created, ...prev]);
      setShowPublishModal(false);
      setFormTitle('');
      setFormSummary('');
      setFormContent('');
      setFormObjectives('');
      setFormKeyPoints('');
      setFormTags('');
      setFeedback({
        type: 'success',
        text: `Published "${created.title}" to the free cloud library.`,
      });
    } catch (err) {
      setFeedback({ type: 'error', text: getFriendlyError(err) });
    } finally {
      setIsPublishing(false);
    }
  };

  const handleDeleteLesson = async (lesson: CloudLesson) => {
    try {
      await deleteCloudLesson(lesson.id);
      setCloudLessons((prev) => prev.filter((l) => l.id !== lesson.id));
      if (activeLesson?.id === lesson.id) setActiveLesson(null);
      setFeedback({ type: 'success', text: 'Lesson removed from cloud library.' });
    } catch (err) {
      setFeedback({ type: 'error', text: getFriendlyError(err) });
    }
  };

  const cloudSyncedIds = useMemo(() => new Set(cloudLessons.map((l) => l.id)), [cloudLessons]);

  return (
    <div className="bg-[#F7F8F7] min-h-screen">
      {/* Header Band */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700 mb-2">
                Free Cloud STEM Library
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-3">
                {user
                  ? `Welcome back, ${user.displayName?.split(' ')[0] || 'Learner'}.`
                  : 'Explore free STEM lessons.'}
              </h1>
              <p className="text-slate-600 text-base leading-relaxed">
                Read every lesson across Biology, Chemistry, Physics, and Math for free. Sign in with Google to sync bookmarks, personal notes, and publish new lessons to the cloud.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {user && missingOfficialCount > 0 && (
                <button
                  type="button"
                  onClick={handleSeedCatalog}
                  disabled={isSyncingCatalog}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-900 text-sm font-semibold transition-colors disabled:opacity-60"
                >
                  {isSyncingCatalog ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <CloudUpload className="w-4 h-4" />
                  )}
                  {isSyncingCatalog && syncProgress
                    ? `Syncing ${syncProgress.done}/${syncProgress.total}`
                    : `Sync ${missingOfficialCount} to Cloud`}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  if (!user) {
                    signInWithGoogle();
                  } else {
                    setShowPublishModal(true);
                  }
                }}
                disabled={isSigningIn}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-sm font-semibold transition-colors"
              >
                {user ? <Plus className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
                {user ? 'Publish Lesson' : 'Sign in to Publish'}
              </button>

              <button
                type="button"
                onClick={loadCloudCatalog}
                disabled={loadingLessons}
                title="Refresh cloud library"
                className="p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${loadingLessons ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Quiet Summary Stats Strip */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-600">
            <span className="tabular-nums">
              <strong className="font-semibold text-slate-900">{displayedLessons.length}</strong>{' '}
              lessons available
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Cloud className="w-4 h-4 text-teal-700" />
              <strong className="font-semibold text-slate-900">{cloudLessons.length}</strong>{' '}
              {cloudReachable ? 'stored in cloud' : 'offline ready'}
            </span>
            {user && (
              <>
                <span className="tabular-nums">
                  <strong className="font-semibold text-slate-900">{completedCount}</strong>{' '}
                  completed
                </span>
                <span className="tabular-nums">
                  <strong className="font-semibold text-slate-900">{bookmarkedCount}</strong>{' '}
                  bookmarked
                </span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Inline Feedback Banner */}
      {feedback && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
          <div
            className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-sm ${
              feedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            <span className="flex items-center gap-2">
              {feedback.type === 'success' ? (
                <Check className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              {feedback.text}
            </span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="p-1 hover:opacity-70"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
          {/* Subject underline tabs */}
          <div className="flex items-center gap-5 overflow-x-auto pb-1 lg:pb-0">
            {SUBJECT_TABS.map((tab) => {
              const active = subjectFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubjectFilter(tab.id)}
                  className={`relative whitespace-nowrap pb-2 text-sm font-medium transition-colors ${
                    active ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-teal-700" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search + Difficulty + Bookmark Filter */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search lessons or topics..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600"
              />
            </div>

            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as LessonDifficulty | 'all')}
              aria-label="Filter by difficulty"
              className="py-2 px-3 text-sm rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-teal-600"
            >
              {DIFFICULTY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'all' ? 'All Levels' : opt}
                </option>
              ))}
            </select>

            {user && (
              <button
                type="button"
                onClick={() => setBookmarkedOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border transition-colors ${
                  bookmarkedOnly
                    ? 'bg-teal-700 border-teal-700 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                Saved
              </button>
            )}
          </div>
        </div>

        {/* Lesson Grid */}
        {loadingLessons && !cloudLoaded ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-56 rounded-2xl border border-slate-200 bg-white animate-pulse p-6"
              />
            ))}
          </div>
        ) : filteredLessons.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-display text-xl font-bold text-slate-900 mb-2">
              No lessons match your filters
            </p>
            <p className="text-sm text-slate-500 mb-5">
              Try clearing your search term or switching back to all subjects.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSubjectFilter('all');
                setDifficultyFilter('all');
                setBookmarkedOnly(false);
              }}
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
            {filteredLessons.map((lesson) => {
              const progress = progressMap[lesson.id];
              const isCompleted = progress?.status === 'completed';
              const isBookmarked = Boolean(progress?.bookmarked);
              const isSynced = cloudSyncedIds.has(lesson.id);

              return (
                <article
                  key={lesson.id}
                  onClick={() => openLessonReader(lesson)}
                  className="group cursor-pointer bg-white border border-slate-200 hover:border-teal-400 rounded-2xl p-6 flex flex-col transition-colors"
                >
                  {/* Unboxed Metadata Row */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <p className="text-xs font-medium text-slate-500 capitalize">
                      {lesson.subject} · Grades {lesson.grade} · {lesson.difficulty}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => handleToggleBookmark(lesson, e)}
                      aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
                      className={`p-1 -m-1 rounded transition-colors ${
                        isBookmarked
                          ? 'text-teal-700'
                          : 'text-slate-300 hover:text-slate-600'
                      }`}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4.5 h-4.5" />
                      ) : (
                        <Bookmark className="w-4.5 h-4.5" />
                      )}
                    </button>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-teal-800 leading-snug mb-2 transition-colors">
                    {lesson.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-5 flex-1">
                    {lesson.summary}
                  </p>

                  {/* Footer Metadata */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-3 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {lesson.durationMinutes} min
                      </span>
                      {isSynced && (
                        <span className="inline-flex items-center gap-1 text-teal-700">
                          <Cloud className="w-3.5 h-3.5" />
                          Cloud
                        </span>
                      )}
                    </span>

                    {isCompleted ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Done
                      </span>
                    ) : (
                      <span className="font-semibold text-slate-700 group-hover:text-teal-700 transition-colors">
                        Read lesson
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Lesson Reader Modal */}
      {activeLesson && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-start justify-center p-0 sm:p-6 overflow-y-auto"
          onClick={() => setActiveLesson(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-white sm:rounded-2xl border border-slate-200 shadow-2xl my-auto overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Reader Header */}
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 capitalize truncate">
                {activeLesson.subject} · Grades {activeLesson.grade} · {activeLesson.difficulty}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={(e) => handleToggleBookmark(activeLesson, e)}
                  className={`p-2 rounded-lg border text-sm transition-colors ${
                    progressMap[activeLesson.id]?.bookmarked
                      ? 'border-teal-200 bg-teal-50 text-teal-700'
                      : 'border-slate-200 text-slate-500 hover:text-slate-900'
                  }`}
                  aria-label="Toggle bookmark"
                >
                  {progressMap[activeLesson.id]?.bookmarked ? (
                    <BookmarkCheck className="w-4 h-4" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLesson(null)}
                  className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
                  aria-label="Close lesson reader"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="px-6 sm:px-8 py-8 space-y-8">
              {/* Title & Summary */}
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-3">
                  {activeLesson.title}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed mb-4">
                  {activeLesson.summary}
                </p>
                <p className="text-xs text-slate-500">
                  By {activeLesson.authorName} · {activeLesson.durationMinutes} min read
                  {cloudSyncedIds.has(activeLesson.id) ? ' · Stored in Cloud' : ' · Local Preview'}
                </p>
              </div>

              {/* Objectives */}
              {activeLesson.objectives.length > 0 && (
                <div className="p-5 rounded-xl bg-teal-50/60 border border-teal-100">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-teal-800 mb-3">
                    Learning Objectives
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-800 list-disc pl-5">
                    {activeLesson.objectives.map((obj, idx) => (
                      <li key={idx}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Lesson Prose Body */}
              <SafeMarkdownContent content={activeLesson.contentMarkdown} />

              {/* Key Takeaways */}
              {activeLesson.keyPoints.length > 0 && (
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 mb-3">
                    Key Takeaways
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                    {activeLesson.keyPoints.map((kp, idx) => (
                      <li key={idx}>{kp}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Connected Interactive Tools */}
              <div className="pt-6 border-t border-slate-200">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Explore Further
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {activeLesson.relatedLabId && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveLesson(null);
                          onOpenLabTopic(activeLesson.relatedLabId!);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-sm font-medium transition-colors"
                      >
                        <FlaskConical className="w-4 h-4" />
                        Open 2D / 3D Lab
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveLesson(null);
                          onOpenTopicNotes(activeLesson.relatedLabId!);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:border-teal-400 text-slate-800 text-sm font-medium transition-colors"
                      >
                        <BookOpen className="w-4 h-4" />
                        Full Study Notes
                      </button>
                    </>
                  )}
                  {activeLesson.relatedVideoId && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveLesson(null);
                        onOpen3DVideo(activeLesson.relatedVideoId!);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:border-teal-400 text-slate-800 text-sm font-medium transition-colors"
                    >
                      <PlayCircle className="w-4 h-4" />
                      3D Video Demo
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const prompt = `Explain "${activeLesson.title}" simply for Grade ${activeLesson.grade} students and give me one quick check-in question.`;
                      setActiveLesson(null);
                      if (onAskAIAboutTopic) {
                        onAskAIAboutTopic(prompt);
                      } else {
                        onNavigate('ai-mentor');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:border-teal-400 text-slate-800 text-sm font-medium transition-colors"
                  >
                    <Bot className="w-4 h-4" />
                    Ask AI Mentor
                  </button>
                </div>
              </div>

              {/* Personal Private Study Note */}
              <div className="pt-6 border-t border-slate-200">
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="personal-lesson-note"
                    className="text-sm font-semibold text-slate-900"
                  >
                    My Private Study Note
                  </label>
                  <span className="text-xs text-slate-500">
                    {user ? 'Saved privately to your account' : 'Sign in to save notes'}
                  </span>
                </div>
                <textarea
                  id="personal-lesson-note"
                  rows={3}
                  maxLength={1000}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Jot down your own summary, questions, or mnemonic..."
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleSaveNote(activeLesson)}
                    disabled={savingProgress || !user}
                    className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-800 disabled:opacity-50"
                  >
                    Save Note
                  </button>

                  <div className="flex items-center gap-2.5">
                    {user &&
                      cloudSyncedIds.has(activeLesson.id) &&
                      (isAdmin || activeLesson.authorId === user.uid) && (
                        <button
                          type="button"
                          onClick={() => handleDeleteLesson(activeLesson)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      )}

                    <button
                      type="button"
                      onClick={() => handleToggleComplete(activeLesson)}
                      disabled={savingProgress}
                      className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                        progressMap[activeLesson.id]?.status === 'completed'
                          ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                          : 'bg-teal-700 hover:bg-teal-800 text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {progressMap[activeLesson.id]?.status === 'completed'
                        ? 'Completed'
                        : 'Mark Complete'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Publish Free Lesson Modal */}
      {showPublishModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-start justify-center p-4 overflow-y-auto"
          onClick={() => setShowPublishModal(false)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl my-auto overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Publish Free Cloud Lesson
                </h3>
                <p className="text-xs text-slate-500">
                  Stored in Firestore for free public reading across all devices.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPublishModal(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handlePublishSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1">
                  Lesson Title *
                </label>
                <input
                  required
                  minLength={4}
                  maxLength={140}
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g., Sound Waves, Pitch & Amplitude"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:border-teal-600"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Subject
                  </label>
                  <select
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value as Subject)}
                    className="w-full px-2.5 py-2 text-sm rounded-lg border border-slate-200 bg-white"
                  >
                    <option value="biology">Biology</option>
                    <option value="chemistry">Chemistry</option>
                    <option value="physics">Physics</option>
                    <option value="mathematics">Mathematics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Grade Band
                  </label>
                  <input
                    required
                    maxLength={16}
                    value={formGrade}
                    onChange={(e) => setFormGrade(e.target.value)}
                    placeholder="7–9"
                    className="w-full px-2.5 py-2 text-sm rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Level
                  </label>
                  <select
                    value={formDifficulty}
                    onChange={(e) => setFormDifficulty(e.target.value as LessonDifficulty)}
                    className="w-full px-2.5 py-2 text-sm rounded-lg border border-slate-200 bg-white"
                  >
                    <option value="Foundation">Foundation</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Minutes
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={120}
                    value={formDuration}
                    onChange={(e) => setFormDuration(Number(e.target.value))}
                    className="w-full px-2.5 py-2 text-sm rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1">
                  Short Summary *
                </label>
                <textarea
                  required
                  minLength={10}
                  maxLength={600}
                  rows={2}
                  value={formSummary}
                  onChange={(e) => setFormSummary(e.target.value)}
                  placeholder="Concise overview displayed on the lesson catalog card..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1">
                  Lesson Content * (supports ## Headings, **bold**, and - bullet points)
                </label>
                <textarea
                  required
                  minLength={20}
                  maxLength={8000}
                  rows={6}
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder="## Core Idea&#10;Write a clear explanation for Grades 5–9 learners..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 font-mono focus:outline-none focus:border-teal-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Learning Objectives (one per line, max 6)
                  </label>
                  <textarea
                    rows={3}
                    value={formObjectives}
                    onChange={(e) => setFormObjectives(e.target.value)}
                    placeholder="Define frequency and amplitude..."
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Key Takeaways (one per line, max 10)
                  </label>
                  <textarea
                    rows={3}
                    value={formKeyPoints}
                    onChange={(e) => setFormKeyPoints(e.target.value)}
                    placeholder="Higher frequency creates higher pitch..."
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Tags (comma-separated, max 8)
                </label>
                <input
                  value={formTags}
                  onChange={(e) => setFormTags(e.target.value)}
                  placeholder="Waves, Sound, Acoustics"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowPublishModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPublishing}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold disabled:opacity-60"
                >
                  {isPublishing && <Loader2 className="w-4 h-4 animate-spin" />}
                  Publish Free Lesson
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
