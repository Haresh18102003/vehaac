import React, { useState, useMemo, useEffect } from 'react';
import { ALL_TOPIC_NOTES } from '../data/topicNotesData';
import { getNoteImage } from '../data/noteImages';
import { Subject, NavTab } from '../types';
import {
  BookOpen,
  Search,
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  Printer,
  Copy,
  Check,
  Sparkles,
  FlaskConical,
  Activity,
  Layers,
  HelpCircle,
  AlertTriangle,
  Lightbulb,
  Clock,
  Award,
  Eye,
  ArrowLeft,
  ArrowRight,
  X,
} from 'lucide-react';

interface TopicNotesViewProps {
  onNavigate: (tab: NavTab) => void;
  onOpenLabTopic?: (topicId: string) => void;
  onOpen3DVideo?: (videoId: string) => void;
  onAskAIAboutTopic?: (topic: string) => void;
  initialTopicId?: string;
}

const SUBJECT_META: Record<
  Subject,
  { label: string; accentText: string; activeBg: string; softBg: string }
> = {
  biology: {
    label: 'Biology',
    accentText: 'text-emerald-700',
    activeBg: 'bg-emerald-700 text-white',
    softBg: 'bg-emerald-50 border-emerald-200 text-emerald-800',
  },
  chemistry: {
    label: 'Chemistry',
    accentText: 'text-teal-700',
    activeBg: 'bg-teal-700 text-white',
    softBg: 'bg-teal-50 border-teal-200 text-teal-800',
  },
  physics: {
    label: 'Physics',
    accentText: 'text-blue-700',
    activeBg: 'bg-blue-700 text-white',
    softBg: 'bg-blue-50 border-blue-200 text-blue-800',
  },
  mathematics: {
    label: 'Mathematics',
    accentText: 'text-amber-700',
    activeBg: 'bg-amber-700 text-white',
    softBg: 'bg-amber-50 border-amber-200 text-amber-800',
  },
};

export const TopicNotesView: React.FC<TopicNotesViewProps> = ({
  onNavigate,
  onOpenLabTopic,
  onOpen3DVideo,
  onAskAIAboutTopic,
  initialTopicId,
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialTopicId || ALL_TOPIC_NOTES[0].id
  );
  const [selectedSubject, setSelectedSubject] = useState<'all' | Subject>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSectionFilter, setActiveSectionFilter] = useState<string>('all');
  const [failedImageSrcs, setFailedImageSrcs] = useState<Record<string, boolean>>({});

  const markImageFailed = (src: string) => {
    setFailedImageSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const [bookmarkedTopics, setBookmarkedTopics] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('veha_bookmarked_notes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [reviewedTopics, setReviewedTopics] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('veha_reviewed_notes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (initialTopicId) {
      const found = ALL_TOPIC_NOTES.find(
        (n) =>
          n.id === initialTopicId ||
          n.relatedLabId === initialTopicId ||
          n.relatedVideoId === initialTopicId
      );
      if (found) {
        setSelectedTopicId(found.id);
      }
    }
  }, [initialTopicId]);

  useEffect(() => {
    setFlippedCards({});
    setRevealedHints({});
    setCopiedSummary(false);
  }, [selectedTopicId]);

  const toggleBookmark = (topicId: string) => {
    setBookmarkedTopics((prev) => {
      const updated = { ...prev, [topicId]: !prev[topicId] };
      try {
        localStorage.setItem('veha_bookmarked_notes', JSON.stringify(updated));
      } catch {
        // Ignore storage error
      }
      return updated;
    });
  };

  const toggleReviewed = (topicId: string) => {
    setReviewedTopics((prev) => {
      const updated = { ...prev, [topicId]: !prev[topicId] };
      try {
        localStorage.setItem('veha_reviewed_notes', JSON.stringify(updated));
      } catch {
        // Ignore storage error
      }
      return updated;
    });
  };

  // Accurate dynamic subject counts directly from data
  const subjectCounts = useMemo(() => {
    const counts: Record<Subject, number> = {
      biology: 0,
      chemistry: 0,
      physics: 0,
      mathematics: 0,
    };
    ALL_TOPIC_NOTES.forEach((n) => {
      counts[n.subject] += 1;
    });
    return counts;
  }, []);

  const filteredTopics = useMemo(() => {
    return ALL_TOPIC_NOTES.filter((note) => {
      const matchesSubject = selectedSubject === 'all' || note.subject === selectedSubject;
      const matchesGrade = selectedGrade === 'all' || note.grade.includes(selectedGrade);
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        query === '' ||
        note.title.toLowerCase().includes(query) ||
        note.shortTitle.toLowerCase().includes(query) ||
        note.summary.toLowerCase().includes(query) ||
        note.badge.toLowerCase().includes(query) ||
        note.vocabulary.some(
          (v) =>
            v.term.toLowerCase().includes(query) || v.definition.toLowerCase().includes(query)
        ) ||
        note.coreConcepts.some(
          (c) =>
            c.title.toLowerCase().includes(query) || c.explanation.toLowerCase().includes(query)
        );
      return matchesSubject && matchesGrade && matchesSearch;
    });
  }, [selectedSubject, selectedGrade, searchQuery]);

  const activeNote = useMemo(() => {
    return (
      ALL_TOPIC_NOTES.find((n) => n.id === selectedTopicId) ||
      filteredTopics[0] ||
      ALL_TOPIC_NOTES[0]
    );
  }, [selectedTopicId, filteredTopics]);

  const activeMeta = SUBJECT_META[activeNote.subject];
  const isBookmarked = Boolean(bookmarkedTopics[activeNote.id]);
  const isReviewed = Boolean(reviewedTopics[activeNote.id]);
  const masteredCount = Object.values(reviewedTopics).filter(Boolean).length;
  const bookmarkedCount = Object.values(bookmarkedTopics).filter(Boolean).length;

  const handleCopySummary = () => {
    const textToCopy = `VEHA STEM Notes: ${activeNote.title} (${activeNote.grade})\n\nSummary:\n${activeNote.summary}\n\nKey Concepts:\n${activeNote.coreConcepts.map((c, i) => `${i + 1}. ${c.title}: ${c.explanation}`).join('\n\n')}\n\nExam Tips:\n${activeNote.examTips.map((t) => `• ${t}`).join('\n')}`;
    navigator.clipboard?.writeText(textToCopy).catch(() => {});
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const currentIndex = ALL_TOPIC_NOTES.findIndex((n) => n.id === activeNote.id);
  const prevTopic = currentIndex > 0 ? ALL_TOPIC_NOTES[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < ALL_TOPIC_NOTES.length - 1
      ? ALL_TOPIC_NOTES[currentIndex + 1]
      : null;

  return (
    <div className="min-h-screen bg-[#F7F8F7] text-slate-900 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Clean Editorial Header */}
        <div className="pb-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-800 mb-2 tabular-nums">
              {ALL_TOPIC_NOTES.length} study guides · {masteredCount} mastered · {bookmarkedCount}{' '}
              saved
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Topic Study Notes
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              Clear summaries, vocabulary tips, formulas, common misconceptions, and interactive
              self-check cards linked straight to each virtual lab.
            </p>
          </div>

          {/* Search & Grade Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            <div className="relative sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search concepts, terms, formulas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search study notes"
                className="w-full pl-9 pr-8 py-2 rounded-lg bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              aria-label="Filter by grade"
              className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-sm text-slate-700 focus:outline-none focus:border-teal-600 cursor-pointer"
            >
              <option value="all">All grades</option>
              <option value="5">Grade 5</option>
              <option value="6">Grade 6</option>
              <option value="7">Grade 7</option>
              <option value="8">Grade 8</option>
              <option value="9">Grade 9</option>
            </select>
          </div>
        </div>

        {/* Subject Segmented Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto max-w-full w-fit print:hidden">
          <button
            type="button"
            onClick={() => setSelectedSubject('all')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              selectedSubject === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All ({ALL_TOPIC_NOTES.length})
          </button>
          {(['biology', 'chemistry', 'physics', 'mathematics'] as Subject[]).map((subj) => (
            <button
              key={subj}
              type="button"
              onClick={() => setSelectedSubject(subj)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                selectedSubject === subj
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {SUBJECT_META[subj].label} ({subjectCounts[subj]})
            </button>
          ))}
        </div>

        {/* Main Dual-Column Study Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Topic Picker List (4 Cols) */}
          <aside className="lg:col-span-4 space-y-2.5 lg:sticky lg:top-20 print:hidden">
            <div className="flex items-center justify-between px-1 text-xs text-slate-500">
              <span className="font-medium tabular-nums">
                {filteredTopics.length} {filteredTopics.length === 1 ? 'topic' : 'topics'}
              </span>
              <span>Select to read</span>
            </div>

            <div className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto pr-1">
              {filteredTopics.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-6 text-center text-sm text-slate-500">
                  No topics match your current filter.
                </div>
              ) : (
                filteredTopics.map((note) => {
                  const isSelected = note.id === activeNote.id;
                  const meta = SUBJECT_META[note.subject];
                  const isDone = Boolean(reviewedTopics[note.id]);
                  const isMarked = Boolean(bookmarkedTopics[note.id]);
                  const noteImg = getNoteImage(note.id, note.subject);
                  const imgFailed = Boolean(failedImageSrcs[noteImg.src]);

                  return (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => {
                        setSelectedTopicId(note.id);
                        if (window.innerWidth < 1024) {
                          document
                            .getElementById('note-detail-section')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer flex items-center gap-3 ${
                        isSelected
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div
                        className={`w-16 h-14 rounded-lg overflow-hidden shrink-0 flex items-center justify-center border ${
                          isSelected
                            ? 'bg-slate-800 border-slate-700'
                            : 'bg-slate-100 border-slate-200'
                        }`}
                      >
                        {!imgFailed ? (
                          <img
                            src={noteImg.src}
                            alt={note.shortTitle}
                            referrerPolicy="no-referrer"
                            onError={() => markImageFailed(noteImg.src)}
                            style={{ objectPosition: noteImg.objectPosition || 'center center' }}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <BookOpen
                            className={`w-5 h-5 ${
                              isSelected ? 'text-slate-400' : 'text-slate-400'
                            }`}
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span
                            className={`font-medium ${
                              isSelected ? 'text-teal-300' : meta.accentText
                            }`}
                          >
                            {meta.label}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {isDone && (
                              <CheckCircle2
                                className={`w-3.5 h-3.5 ${
                                  isSelected ? 'text-emerald-300' : 'text-emerald-700'
                                }`}
                              />
                            )}
                            {isMarked && (
                              <BookmarkCheck
                                className={`w-3.5 h-3.5 ${
                                  isSelected ? 'text-amber-300' : 'text-amber-700'
                                }`}
                              />
                            )}
                            <span
                              className={`tabular-nums ${
                                isSelected ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              {note.grade}
                            </span>
                          </div>
                        </div>

                        <h3 className="font-display text-sm font-semibold mt-0.5 leading-snug line-clamp-1">
                          {note.shortTitle}
                        </h3>

                        <div
                          className={`flex items-center justify-between text-[11px] mt-1 tabular-nums ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {note.readTimeMinutes} min read
                          </span>
                          <span>{isSelected ? 'Reading' : 'Open'}</span>
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          {/* Right Column: Active Study Guide (8 Cols) */}
          <div id="note-detail-section" className="lg:col-span-8 space-y-6 print:w-full">
            {/* Note Header */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              {(() => {
                const heroImg = getNoteImage(activeNote.id, activeNote.subject);
                const heroFailed = Boolean(failedImageSrcs[heroImg.src]);
                return (
                  <figure className="relative w-full h-48 sm:h-64 bg-slate-100 border-b border-slate-200 overflow-hidden">
                    {!heroFailed ? (
                      <img
                        src={heroImg.src}
                        alt={heroImg.alt}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(heroImg.src)}
                        style={{ objectPosition: heroImg.objectPosition || 'center center' }}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-500">
                        <BookOpen className="w-8 h-8" />
                        <span className="text-xs font-medium">{activeNote.shortTitle}</span>
                      </div>
                    )}
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/35 to-transparent px-5 pb-3 pt-10 text-xs text-slate-100 font-medium">
                      {heroImg.caption}
                    </figcaption>
                  </figure>
                );
              })()}

              <div className="p-6 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
                    <span className={`font-semibold ${activeMeta.accentText}`}>
                      {activeMeta.label}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeNote.grade}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeNote.readTimeMinutes} min read</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeNote.curriculumStandard}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight text-balance">
                    {activeNote.title}
                  </h2>
                </div>

                {/* Utility Controls */}
                <div className="flex flex-wrap items-center gap-1.5 print:hidden shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleBookmark(activeNote.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      isBookmarked
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {isBookmarked ? (
                      <BookmarkCheck className="w-3.5 h-3.5" />
                    ) : (
                      <Bookmark className="w-3.5 h-3.5" />
                    )}
                    {isBookmarked ? 'Saved' : 'Save'}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleReviewed(activeNote.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      isReviewed
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isReviewed ? 'Mastered' : 'Mark done'}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedSummary ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedSummary ? 'Copied' : 'Copy'}
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print
                  </button>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed pt-4 border-t border-slate-100">
                {activeNote.summary}
              </p>

              {/* Jump straight to interactive lab / 3D video / AI mentor */}
              <div className="flex flex-wrap items-center gap-2 pt-1 print:hidden">
                {activeNote.relatedLabId && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLabTopic
                        ? onOpenLabTopic(activeNote.relatedLabId!)
                        : onNavigate('heart-lab')
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    Open virtual lab
                  </button>
                )}

                {activeNote.relatedVideoId && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpen3DVideo
                        ? onOpen3DVideo(activeNote.relatedVideoId!)
                        : onNavigate('3d-videos')
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Activity className="w-3.5 h-3.5 text-teal-700" />
                    Watch 3D model
                  </button>
                )}

                {onAskAIAboutTopic && (
                  <button
                    type="button"
                    onClick={() =>
                      onAskAIAboutTopic(
                        `Explain the key concepts of "${activeNote.title}" simply with one practice question and step-by-step solution.`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-teal-700" />
                    Ask AI mentor
                  </button>
                )}
              </div>
              </div>
            </div>

            {/* Section Tabs */}
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto max-w-full w-fit print:hidden">
              {[
                { id: 'all', label: 'All sections' },
                { id: 'concepts', label: 'Concepts' },
                { id: 'vocab', label: 'Vocabulary' },
                { id: 'equations', label: 'Formulas' },
                { id: 'analogies', label: 'Analogies' },
                { id: 'misconceptions', label: 'Myths' },
                { id: 'flashcards', label: 'Flashcards' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSectionFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeSectionFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Core Concepts */}
            {(activeSectionFilter === 'all' || activeSectionFilter === 'concepts') && (
              <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                  <Layers className="w-4 h-4 text-teal-700" />
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    Core Concepts
                  </h3>
                </div>
                <div className="space-y-5 divide-y divide-slate-100">
                  {activeNote.coreConcepts.map((concept, idx) => (
                    <div key={idx} className={idx > 0 ? 'pt-5' : ''}>
                      <h4 className="text-sm font-semibold text-slate-900">
                        {String(idx + 1).padStart(2, '0')}. {concept.title}
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed mt-1.5">
                        {concept.explanation}
                      </p>
                      {concept.bulletPoints && concept.bulletPoints.length > 0 && (
                        <ul className="mt-2.5 space-y-1.5 list-disc list-inside text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {concept.bulletPoints.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Vocabulary */}
            {(activeSectionFilter === 'all' || activeSectionFilter === 'vocab') && (
              <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                  <BookOpen className="w-4 h-4 text-teal-700" />
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    Key Vocabulary
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeNote.vocabulary.map((vocab, idx) => (
                    <div key={idx} className="bg-[#F7F8F7] rounded-lg p-4 space-y-1.5">
                      <div className="text-sm font-semibold text-slate-900">{vocab.term}</div>
                      <p className="text-xs text-slate-600 leading-relaxed">{vocab.definition}</p>
                      {vocab.memoryAid && (
                        <p className="text-xs text-teal-800 pt-1">
                          <strong>Memory tip:</strong> {vocab.memoryAid}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Equations & Laws */}
            {(activeSectionFilter === 'all' || activeSectionFilter === 'equations') &&
              activeNote.equationsAndLaws &&
              activeNote.equationsAndLaws.length > 0 && (
                <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                    <Sparkles className="w-4 h-4 text-teal-700" />
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      Formulas & Laws
                    </h3>
                  </div>
                  <div className="space-y-4 divide-y divide-slate-100">
                    {activeNote.equationsAndLaws.map((eq, idx) => (
                      <div key={idx} className={idx > 0 ? 'pt-4 space-y-2' : 'space-y-2'}>
                        <div className="text-sm font-semibold text-slate-900">{eq.name}</div>
                        {eq.formula && (
                          <div className="bg-[#F7F8F7] rounded-lg px-4 py-2.5 font-mono text-sm sm:text-base font-semibold text-teal-800">
                            {eq.formula}
                          </div>
                        )}
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {eq.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            {/* Real-World Analogies */}
            {(activeSectionFilter === 'all' || activeSectionFilter === 'analogies') &&
              activeNote.realWorldAnalogies &&
              activeNote.realWorldAnalogies.length > 0 && (
                <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                    <Lightbulb className="w-4 h-4 text-amber-700" />
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      Real-World Analogies
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeNote.realWorldAnalogies.map((analogy, idx) => (
                      <div key={idx} className="bg-[#F7F8F7] rounded-lg p-4 space-y-1">
                        <div className="text-sm font-semibold text-slate-900">{analogy.title}</div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {analogy.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            {/* Common Misconceptions */}
            {(activeSectionFilter === 'all' || activeSectionFilter === 'misconceptions') &&
              activeNote.commonMisconceptions &&
              activeNote.commonMisconceptions.length > 0 && (
                <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                    <AlertTriangle className="w-4 h-4 text-amber-700" />
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      Common Misconceptions
                    </h3>
                  </div>
                  <div className="space-y-4 divide-y divide-slate-100">
                    {activeNote.commonMisconceptions.map((item, idx) => (
                      <div key={idx} className={idx > 0 ? 'pt-4 space-y-2' : 'space-y-2'}>
                        <p className="text-xs sm:text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-lg p-3">
                          <strong>Myth:</strong> “{item.myth}”
                        </p>
                        <p className="text-xs sm:text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                          <strong>Reality:</strong> {item.scientificReality}
                        </p>
                        <p className="text-xs text-slate-600">
                          <strong>Why it matters:</strong> {item.whyItMatters}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            {/* Exam Tips */}
            {activeNote.examTips && activeNote.examTips.length > 0 && (
              <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                  <Award className="w-4 h-4 text-teal-700" />
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    Quick Revision Tips
                  </h3>
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
                  {activeNote.examTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-[#F7F8F7] rounded-lg p-3">
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Interactive Active-Recall Flashcards */}
            {(activeSectionFilter === 'all' || activeSectionFilter === 'flashcards') &&
              activeNote.flashcards &&
              activeNote.flashcards.length > 0 && (
                <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-teal-700" />
                      <h3 className="font-display text-lg font-semibold text-slate-900">
                        Self-Check Flashcards
                      </h3>
                    </div>
                    <span className="text-xs text-slate-500 tabular-nums">
                      {activeNote.flashcards.length} cards
                    </span>
                  </div>

                  <div className="space-y-3">
                    {activeNote.flashcards.map((card, idx) => {
                      const isFlipped = Boolean(flippedCards[idx]);
                      const hintRevealed = Boolean(revealedHints[idx]);

                      return (
                        <div key={idx} className="bg-[#F7F8F7] rounded-lg p-4 space-y-2.5">
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-sm font-semibold text-slate-900 leading-snug">
                              {idx + 1}. {card.question}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                setFlippedCards((prev) => ({ ...prev, [idx]: !prev[idx] }))
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              {isFlipped ? 'Hide answer' : 'Reveal answer'}
                            </button>
                          </div>

                          {card.hint && (
                            <div>
                              {!hintRevealed ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setRevealedHints((prev) => ({ ...prev, [idx]: true }))
                                  }
                                  className="text-xs font-medium text-teal-800 hover:underline cursor-pointer"
                                >
                                  Show hint
                                </button>
                              ) : (
                                <p className="text-xs text-slate-600 italic">
                                  Hint: {card.hint}
                                </p>
                              )}
                            </div>
                          )}

                          {isFlipped && (
                            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-xs sm:text-sm text-emerald-900 leading-relaxed">
                              <strong className="block mb-0.5">Answer</strong>
                              {card.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

            {/* Next / Previous Topic */}
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 print:hidden">
              {prevTopic ? (
                <button
                  type="button"
                  onClick={() => setSelectedTopicId(prevTopic.id)}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-left text-xs sm:text-sm font-semibold text-slate-800 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="truncate">{prevTopic.shortTitle}</span>
                </button>
              ) : (
                <div />
              )}

              {nextTopic && (
                <button
                  type="button"
                  onClick={() => setSelectedTopicId(nextTopic.id)}
                  className="inline-flex items-center justify-end gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-right text-xs sm:text-sm font-semibold text-slate-800 transition-colors cursor-pointer"
                >
                  <span className="truncate">{nextTopic.shortTitle}</span>
                  <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
