import React, { useMemo, useState, useEffect } from 'react';
import {
  Folder,
  FolderOpen,
  ChevronRight,
  ChevronDown,
  Search,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Sparkles,
  Check,
  Share2,
  X,
  RotateCcw,
  GraduationCap,
  User,
  FlaskConical,
} from 'lucide-react';
import { NavTab, Subject } from '../types';
import { LabTopicData } from '../data/allLabsData';
import {
  SUBJECT_LAB_FOLDERS,
  SubjectLabFolder,
  getLabsInSubjectFolder,
  getLabsInTopicFolder,
  labFormatLabel,
  matchesGradeFilter,
} from '../data/labFolders';
import { getNoteByTopicId } from '../data/topicNotesData';

export type LabAudienceMode = 'student' | 'teacher';

interface LabFolderLibraryProps {
  audienceMode: LabAudienceMode;
  onChangeAudienceMode: (mode: LabAudienceMode) => void;
  selectedSubject: Subject | null;
  onSelectSubject: (subject: Subject | null) => void;
  visitedLabIds: string[];
  onOpenLab: (labId: string) => void;
  onOpenTopicNotes?: (topicId: string) => void;
  onOpenQuizBySubject?: (subject: Subject) => void;
  onOpenLessonsBySubject?: (subject: Subject) => void;
  onAskAIAboutTopic?: (prompt: string) => void;
  onNavigate: (tab: NavTab) => void;
}

type GradeFilter = 'all' | '5-6' | '7-8' | '8-9';

export const LabFolderLibrary: React.FC<LabFolderLibraryProps> = ({
  audienceMode,
  onChangeAudienceMode,
  selectedSubject,
  onSelectSubject,
  visitedLabIds,
  onOpenLab,
  onOpenTopicNotes,
  onOpenQuizBySubject,
  onOpenLessonsBySubject,
  onAskAIAboutTopic,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [openTopicIds, setOpenTopicIds] = useState<Record<string, boolean>>({});
  const [copiedLabId, setCopiedLabId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeFolder: SubjectLabFolder | null = selectedSubject
    ? SUBJECT_LAB_FOLDERS.find((f) => f.subject === selectedSubject) || null
    : null;

  // Auto-expand every topic folder when entering a subject folder
  useEffect(() => {
    if (activeFolder) {
      const next: Record<string, boolean> = {};
      activeFolder.topics.forEach((t) => {
        next[t.id] = true;
      });
      setOpenTopicIds(next);
    }
  }, [activeFolder?.subject]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltering = normalizedQuery.length > 0 || gradeFilter !== 'all';

  const matchesLab = (lab: LabTopicData, topicLabel: string, subjectName: string): boolean => {
    if (!matchesGradeFilter(lab.grade, gradeFilter)) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      lab.title,
      lab.shortTitle,
      lab.description,
      lab.badge,
      lab.curriculumStandard,
      topicLabel,
      subjectName,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  };

  // Filtered global search results (when browsing root with search or grade filter)
  const filteredRootSubjects = useMemo(() => {
    return SUBJECT_LAB_FOLDERS.map((folder) => {
      const matchedTopics = folder.topics
        .map((topic) => ({
          topic,
          labs: getLabsInTopicFolder(topic).filter((lab) =>
            matchesLab(lab, topic.label, folder.name)
          ),
        }))
        .filter((entry) => entry.labs.length > 0);
      return {
        folder,
        matchedTopics,
        totalLabs: matchedTopics.reduce((sum, entry) => sum + entry.labs.length, 0),
      };
    });
  }, [normalizedQuery, gradeFilter]);

  const activeSubjectTopics = useMemo(() => {
    if (!activeFolder) return [];
    return activeFolder.topics
      .map((topic) => ({
        topic,
        labs: getLabsInTopicFolder(topic).filter((lab) =>
          matchesLab(lab, topic.label, activeFolder.name)
        ),
      }))
      .filter((entry) => entry.labs.length > 0);
  }, [activeFolder, normalizedQuery, gradeFilter]);

  const totalLabCount = SUBJECT_LAB_FOLDERS.reduce(
    (acc, f) => acc + getLabsInSubjectFolder(f.subject).length,
    0
  );
  const visitedSet = useMemo(() => new Set(visitedLabIds), [visitedLabIds]);

  const handleToggleTopic = (topicId: string) => {
    setOpenTopicIds((prev) => ({
      ...prev,
      [topicId]: prev[topicId] === false ? true : false,
    }));
  };

  const handleSetAllTopics = (expanded: boolean) => {
    if (!activeFolder) return;
    const next: Record<string, boolean> = {};
    activeFolder.topics.forEach((t) => {
      next[t.id] = expanded;
    });
    setOpenTopicIds(next);
  };

  const handleCopyLabLink = (labId: string) => {
    const url = `${window.location.origin}/?lab=${encodeURIComponent(labId)}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLabId(labId);
    window.setTimeout(() => {
      setCopiedLabId((curr) => (curr === labId ? null : curr));
    }, 2000);
  };

  const handleOpenQuiz = (subject: Subject) => {
    if (onOpenQuizBySubject) {
      onOpenQuizBySubject(subject);
    } else {
      onNavigate('quiz');
    }
  };

  const handleOpenLessons = (subject: Subject) => {
    if (onOpenLessonsBySubject) {
      onOpenLessonsBySubject(subject);
    } else {
      onNavigate('dashboard');
    }
  };

  const handleOpenNotes = (labId: string) => {
    if (onOpenTopicNotes) {
      onOpenTopicNotes(labId);
    } else {
      onNavigate('notes');
    }
  };

  const handleAskAI = (lab: LabTopicData) => {
    if (onAskAIAboutTopic) {
      onAskAIAboutTopic(
        audienceMode === 'teacher'
          ? `Give me 3 engaging classroom discussion questions and one quick hands-on prompt for teaching "${lab.title}" (${lab.grade}, ${lab.curriculumStandard}).`
          : `Explain "${lab.title}" in simple language with a real-life analogy and one tip for using the virtual lab.`
      );
    } else {
      onNavigate('ai-mentor');
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setGradeFilter('all');
  };

  const renderLabRow = (lab: LabTopicData, folder: SubjectLabFolder) => {
    const isVisited = visitedSet.has(lab.id);
    const hasNotes = Boolean(getNoteByTopicId(lab.id));
    const isCopied = copiedLabId === lab.id;

    return (
      <div
        key={lab.id}
        className="group py-4 px-4 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/90 transition-colors"
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() => onOpenLab(lab.id)}
              className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-sm cursor-pointer min-w-0"
            >
              <h4 className="text-[15px] font-semibold text-slate-900 group-hover:text-teal-800 transition-colors leading-snug">
                {lab.title}
              </h4>
            </button>
            {audienceMode === 'student' && isVisited && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5" />
                Explored
              </span>
            )}
          </div>

          <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            {lab.description}
          </p>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mt-2 tabular-nums">
            <span className={`font-medium ${folder.accentText}`}>{lab.shortTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{lab.grade}</span>
            <span aria-hidden="true">·</span>
            <span>{labFormatLabel(lab)}</span>
            <span aria-hidden="true">·</span>
            <span>{lab.steps.length} guided steps</span>
            {audienceMode === 'teacher' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-slate-700 font-medium">{lab.curriculumStandard}</span>
              </>
            )}
          </div>
        </div>

        {/* Single-line actions tailored to Student or Teacher mode */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {hasNotes && (
            <button
              type="button"
              onClick={() => handleOpenNotes(lab.id)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Notes
            </button>
          )}

          {audienceMode === 'teacher' ? (
            <>
              <button
                type="button"
                onClick={() => handleCopyLabLink(lab.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    Link copied
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    Share link
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleAskAI(lab)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title="Generate classroom discussion prompts"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Prompts
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => handleOpenQuiz(folder.subject)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Quiz
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenLab(lab.id)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            {audienceMode === 'teacher' ? 'Launch demo' : 'Open lab'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  };

  const renderTopicAccordion = (
    folder: SubjectLabFolder,
    topic: SubjectLabFolder['topics'][number],
    labs: LabTopicData[],
    index: number
  ) => {
    const isExpanded = isFiltering ? true : openTopicIds[topic.id] !== false;
    const topicVisitedCount = labs.filter((l) => visitedSet.has(l.id)).length;

    return (
      <div
        key={topic.id}
        className="bg-white border border-slate-200 rounded-xl overflow-hidden"
      >
        <button
          type="button"
          onClick={() => handleToggleTopic(topic.id)}
          aria-expanded={isExpanded}
          className="w-full px-4 sm:px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          <div className="flex items-start gap-3 min-w-0">
            <span className={`mt-0.5 shrink-0 ${folder.accentText}`}>
              {isExpanded ? (
                <FolderOpen className="w-5 h-5" />
              ) : (
                <Folder className="w-5 h-5" />
              )}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
                  {String(index + 1).padStart(2, '0')}. {topic.label}
                </h3>
                <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
                  {labs.length} {labs.length === 1 ? 'lab' : 'labs'}
                  {audienceMode === 'student' && topicVisitedCount > 0
                    ? ` · ${topicVisitedCount} explored`
                    : ''}
                </span>
              </div>
              <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                {topic.description}
              </p>
            </div>
          </div>

          <ChevronDown
            className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isExpanded && (
          <div className="border-t border-slate-200 divide-y divide-slate-100">
            {labs.map((lab) => renderLabRow(lab, folder))}
          </div>
        )}
      </div>
    );
  };

  const anyFilteredResults = activeFolder
    ? activeSubjectTopics.length > 0
    : filteredRootSubjects.some((s) => s.totalLabs > 0);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F7F8F7] text-slate-900 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-800 mb-2 tabular-nums">
              {SUBJECT_LAB_FOLDERS.length} subject folders · {totalLabCount} interactive labs
              {audienceMode === 'student' && visitedSet.size > 0
                ? ` · ${visitedSet.size} explored`
                : ''}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Virtual Lab Folders
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              {audienceMode === 'teacher'
                ? 'Browse labs by subject and topic folder to launch live demos, view curriculum standards, and share direct links with students.'
                : 'Open a subject folder to explore topic-wise 2D and 3D experiments, guided walkthroughs, study notes, and quick quizzes.'}
            </p>
          </div>

          {/* Interactive Student / Teacher Mode Toggle */}
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => onChangeAudienceMode('student')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                audienceMode === 'student'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              Student view
            </button>
            <button
              type="button"
              onClick={() => onChangeAudienceMode('teacher')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                audienceMode === 'teacher'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              Teacher view
            </button>
          </div>
        </div>

        {/* Breadcrumb & Search / Filter Toolbar */}
        <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Folder Breadcrumb */}
          <nav aria-label="Lab folder path" className="flex items-center gap-1.5 text-sm min-w-0">
            <button
              type="button"
              onClick={() => onSelectSubject(null)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                activeFolder
                  ? 'text-slate-500 hover:text-slate-900 font-medium'
                  : 'text-slate-900 font-semibold'
              }`}
            >
              <Folder className="w-4 h-4 text-teal-700" />
              All Subjects
            </button>
            {activeFolder && (
              <>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-semibold text-slate-900 truncate">
                  {activeFolder.name}
                </span>
              </>
            )}
          </nav>

          {/* Search + Grade Segmented Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search labs, topics, or standards..."
                aria-label="Search virtual labs"
                className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto">
              {(
                [
                  { id: 'all', label: 'All grades' },
                  { id: '5-6', label: 'Grades 5–6' },
                  { id: '7-8', label: 'Grades 7–8' },
                  { id: '8-9', label: 'Grades 8–9' },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setGradeFilter(option.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    gradeFilter === option.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Empty State */}
        {!anyFilteredResults && (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center my-4">
            <FlaskConical className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <h2 className="font-display text-lg font-semibold text-slate-900">
              No matching labs found
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Try a broader search term or switch back to all grades.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset filters
            </button>
          </div>
        )}

        {/* VIEW 1: ALL SUBJECT FOLDERS (Root Directory) */}
        {!activeFolder && anyFilteredResults && !isFiltering && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {SUBJECT_LAB_FOLDERS.map((folder) => {
                const folderLabs = getLabsInSubjectFolder(folder.subject);
                const visitedCount = folderLabs.filter((l) => visitedSet.has(l.id)).length;
                const imgFailed = failedImages[folder.subject];

                return (
                  <div
                    key={folder.subject}
                    className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-slate-300 transition-colors"
                  >
                    {/* Folder Cover Image */}
                    <button
                      type="button"
                      onClick={() => onSelectSubject(folder.subject)}
                      className="relative h-44 sm:h-48 w-full overflow-hidden text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-600"
                    >
                      {!imgFailed ? (
                        <img
                          src={folder.coverImage}
                          alt={`${folder.name} virtual laboratory folder`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [folder.subject]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className={`w-full h-full flex items-center justify-center ${folder.accentBg}`}>
                          <Folder className={`w-12 h-12 ${folder.accentText}`} />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium text-white/85 tabular-nums mb-1">
                            {folder.topics.length} topic folders · {folderLabs.length} labs ·{' '}
                            {folder.gradeRange}
                          </p>
                          <h2 className="font-display text-2xl font-bold text-white tracking-tight leading-none flex items-center gap-2">
                            <Folder className="w-5 h-5 text-white/90" />
                            {folder.name}
                          </h2>
                        </div>
                        {audienceMode === 'student' && visitedCount > 0 && (
                          <span className="text-xs font-medium text-white/90 tabular-nums shrink-0">
                            {visitedCount}/{folderLabs.length} explored
                          </span>
                        )}
                      </div>
                    </button>

                    {/* Topic Sub-Folder Directory Preview */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">
                          {folder.summary}
                        </p>

                        <div className="border-t border-slate-100 divide-y divide-slate-100">
                          {folder.topics.map((topic) => (
                            <button
                              key={topic.id}
                              type="button"
                              onClick={() => onSelectSubject(folder.subject)}
                              className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:text-teal-800 transition-colors cursor-pointer"
                            >
                              <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-800 min-w-0">
                                <Folder className={`w-4 h-4 shrink-0 ${folder.accentText}`} />
                                <span className="truncate">{topic.label}</span>
                              </span>
                              <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                                {topic.labIds.length}{' '}
                                {topic.labIds.length === 1 ? 'lab' : 'labs'}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Folder Actions */}
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
                          <button
                            type="button"
                            onClick={() => handleOpenLessons(folder.subject)}
                            className="hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Lessons
                          </button>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <button
                            type="button"
                            onClick={() => handleOpenQuiz(folder.subject)}
                            className="hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Quiz
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectSubject(folder.subject)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Open folder
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quiet Teacher Quick Tip Strip */}
            {audienceMode === 'teacher' && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    Need classroom progress and misconception reports?
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Open the Teacher Insights view to review sample student completion and lesson guides.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('teacher')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
                >
                  Open Teacher Insights
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* VIEW 2: GLOBAL SEARCH / GRADE FILTER RESULTS ACROSS SUBJECT FOLDERS */}
        {!activeFolder && anyFilteredResults && isFiltering && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-slate-600 tabular-nums">
                Showing{' '}
                <strong className="text-slate-900">
                  {filteredRootSubjects.reduce((sum, s) => sum + s.totalLabs, 0)}
                </strong>{' '}
                matching labs across subject folders
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-medium text-teal-800 hover:underline whitespace-nowrap cursor-pointer"
              >
                Clear filters
              </button>
            </div>

            {filteredRootSubjects
              .filter((entry) => entry.totalLabs > 0)
              .map(({ folder, matchedTopics }) => (
                <section key={folder.subject} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
                      <FolderOpen className={`w-5 h-5 ${folder.accentText}`} />
                      {folder.name}
                    </h2>
                    <button
                      type="button"
                      onClick={() => onSelectSubject(folder.subject)}
                      className="text-xs font-medium text-teal-800 hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Open {folder.name} folder
                    </button>
                  </div>
                  <div className="space-y-3">
                    {matchedTopics.map(({ topic, labs }, idx) =>
                      renderTopicAccordion(folder, topic, labs, idx)
                    )}
                  </div>
                </section>
              ))}
          </div>
        )}

        {/* VIEW 3: INSIDE A SUBJECT FOLDER (Topic Sub-Folders & Labs) */}
        {activeFolder && anyFilteredResults && (
          <div className="space-y-6">
            {/* Subject Folder Quick Header */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex items-start gap-4 min-w-0">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${activeFolder.accentBg} ${activeFolder.accentText}`}
                >
                  <FolderOpen className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums mb-1">
                    <span>{activeFolder.gradeRange}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeFolder.topics.length} topic folders</span>
                    <span aria-hidden="true">·</span>
                    <span>{getLabsInSubjectFolder(activeFolder.subject).length} experiments</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
                    {activeFolder.name} Lab Folder
                  </h2>
                  <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                    {activeFolder.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleOpenLessons(activeFolder.subject)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {activeFolder.name} lessons
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenQuiz(activeFolder.subject)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {activeFolder.name} quiz
                </button>
              </div>
            </div>

            {/* Subject Switcher + Expand/Collapse Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto max-w-full">
                {SUBJECT_LAB_FOLDERS.map((folder) => {
                  const isCurrent = folder.subject === activeFolder.subject;
                  return (
                    <button
                      key={folder.subject}
                      type="button"
                      onClick={() => onSelectSubject(folder.subject)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isCurrent
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {folder.name}
                    </button>
                  );
                })}
              </div>

              {!isFiltering && (
                <div className="flex items-center gap-3 text-xs font-medium text-slate-600 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => handleSetAllTopics(true)}
                    className="hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Expand all
                  </button>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSetAllTopics(false)}
                    className="hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Collapse all
                  </button>
                </div>
              )}
            </div>

            {/* Topic Sub-Folders */}
            <div className="space-y-4">
              {activeSubjectTopics.map(({ topic, labs }, index) =>
                renderTopicAccordion(activeFolder, topic, labs, index)
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
