import React, { useState, useMemo, useEffect } from 'react';
import { ALL_TOPIC_NOTES } from '../data/topicNotesData';
import { TopicNote, Subject, NavTab } from '../types';
import {
  BookOpen,
  Search,
  Filter,
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  Printer,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  FlaskConical,
  Activity,
  Layers,
  HelpCircle,
  AlertTriangle,
  Lightbulb,
  FileText,
  Clock,
  Award,
  ChevronRight,
  ChevronDown,
  RotateCcw,
  Eye,
  Share2
} from 'lucide-react';

interface TopicNotesViewProps {
  onNavigate: (tab: NavTab) => void;
  onOpenLabTopic?: (topicId: string) => void;
  onOpen3DVideo?: (videoId: string) => void;
  onAskAIAboutTopic?: (topic: string) => void;
  initialTopicId?: string;
}

export const TopicNotesView: React.FC<TopicNotesViewProps> = ({
  onNavigate,
  onOpenLabTopic,
  onOpen3DVideo,
  onAskAIAboutTopic,
  initialTopicId
}) => {
  // Topic selection state
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialTopicId || ALL_TOPIC_NOTES[0].id
  );

  // Subject and grade filtering
  const [selectedSubject, setSelectedSubject] = useState<'all' | Subject>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Active section tab within the note view: 'all' | 'concepts' | 'vocab' | 'equations' | 'misconceptions' | 'flashcards'
  const [activeSectionFilter, setActiveSectionFilter] = useState<string>('all');

  // Bookmarking & Completed tracking in localStorage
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

  // Flashcards flip state
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});

  // Copy notification state
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Update selected topic if initialTopicId prop changes
  useEffect(() => {
    if (initialTopicId) {
      const found = ALL_TOPIC_NOTES.find(
        (n) => n.id === initialTopicId || n.relatedLabId === initialTopicId || n.relatedVideoId === initialTopicId
      );
      if (found) {
        setSelectedTopicId(found.id);
      }
    }
  }, [initialTopicId]);

  // Reset flashcards state when changing topics
  useEffect(() => {
    setFlippedCards({});
    setRevealedHints({});
    setCopiedSummary(false);
  }, [selectedTopicId]);

  // Toggle bookmark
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

  // Toggle reviewed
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

  // Filtered topics list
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
        note.vocabulary.some((v) => v.term.toLowerCase().includes(query) || v.definition.toLowerCase().includes(query)) ||
        note.coreConcepts.some((c) => c.title.toLowerCase().includes(query) || c.explanation.toLowerCase().includes(query));

      return matchesSubject && matchesGrade && matchesSearch;
    });
  }, [selectedSubject, selectedGrade, searchQuery]);

  // Current active topic note
  const activeNote = useMemo(() => {
    return ALL_TOPIC_NOTES.find((n) => n.id === selectedTopicId) || filteredTopics[0] || ALL_TOPIC_NOTES[0];
  }, [selectedTopicId, filteredTopics]);

  // Copy note summary to clipboard
  const handleCopySummary = () => {
    if (!activeNote) return;
    const textToCopy = `VEHA STEM Notes: ${activeNote.title} (${activeNote.grade})\n\nSummary:\n${activeNote.summary}\n\nKey Concepts:\n${activeNote.coreConcepts.map((c, i) => `${i + 1}. ${c.title}: ${c.explanation}`).join('\n\n')}\n\nExam Tips:\n${activeNote.examTips.map((t) => `• ${t}`).join('\n')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  // Print function
  const handlePrint = () => {
    window.print();
  };

  // Subject color badges
  const getSubjectColor = (subject: Subject) => {
    switch (subject) {
      case 'biology':
        return {
          pill: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          badge: 'bg-emerald-600 text-white',
          accent: 'text-emerald-400',
          border: 'border-emerald-500/40',
          ring: 'focus:ring-emerald-500',
          bgLight: 'bg-emerald-950/30'
        };
      case 'chemistry':
        return {
          pill: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
          badge: 'bg-purple-600 text-white',
          accent: 'text-purple-400',
          border: 'border-purple-500/40',
          ring: 'focus:ring-purple-500',
          bgLight: 'bg-purple-950/30'
        };
      case 'physics':
        return {
          pill: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          badge: 'bg-amber-600 text-slate-950',
          accent: 'text-amber-400',
          border: 'border-amber-500/40',
          ring: 'focus:ring-amber-500',
          bgLight: 'bg-amber-950/30'
        };
      case 'mathematics':
        return {
          pill: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
          badge: 'bg-sky-600 text-white',
          accent: 'text-sky-400',
          border: 'border-sky-500/40',
          ring: 'focus:ring-sky-500',
          bgLight: 'bg-sky-950/30'
        };
    }
  };

  const activeColors = getSubjectColor(activeNote.subject);
  const isBookmarked = !!bookmarkedTopics[activeNote.id];
  const isReviewed = !!reviewedTopics[activeNote.id];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8 selection:bg-teal-500 selection:text-white">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* ========================================================= */}
        {/* TOP HERO BANNER & SEARCH HEADER                           */}
        {/* ========================================================= */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-teal-950/40 to-slate-900 border border-teal-500/30 p-6 md:p-8 shadow-2xl">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-500/20 text-teal-300 border border-teal-400/30">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Complete STEM Curriculum Revision Guide</span>
                <span className="bg-teal-400 text-slate-950 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                  18 Topics
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
                Academic Topic Study Notes
              </h1>
              <p className="text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
                Comprehensive, curriculum-aligned study guides for Biology, Chemistry, Physics, and Mathematics (Grades 5–9). Master core concepts, scientific laws, key terms, real-world models, and active recall flashcards.
              </p>
            </div>

            {/* Quick Summary Stats */}
            <div className="flex flex-wrap md:flex-nowrap items-center gap-3 w-full md:w-auto">
              <div className="flex-1 md:flex-initial bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 text-center min-w-[110px]">
                <div className="text-2xl font-black text-teal-400">18</div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Total Topics</div>
              </div>
              <div className="flex-1 md:flex-initial bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 text-center min-w-[110px]">
                <div className="text-2xl font-black text-emerald-400">
                  {Object.values(reviewedTopics).filter(Boolean).length}
                </div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Mastered</div>
              </div>
              <div className="flex-1 md:flex-initial bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 text-center min-w-[110px]">
                <div className="text-2xl font-black text-amber-400">
                  {Object.values(bookmarkedTopics).filter(Boolean).length}
                </div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Bookmarked</div>
              </div>
            </div>
          </div>

          {/* Search & Filter Controls Bar */}
          <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search notes by concept, term (e.g. Alveoli, Ohm's Law, Platonic), or formula..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Subject Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              <button
                onClick={() => setSelectedSubject('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedSubject === 'all'
                    ? 'bg-teal-500 text-slate-950 font-black shadow-md'
                    : 'bg-slate-900/90 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                All Subjects (18)
              </button>
              <button
                onClick={() => setSelectedSubject('biology')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedSubject === 'biology'
                    ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
                    : 'bg-slate-900/90 text-emerald-400 hover:bg-slate-800 border border-emerald-500/20'
                }`}
              >
                Biology (5)
              </button>
              <button
                onClick={() => setSelectedSubject('chemistry')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedSubject === 'chemistry'
                    ? 'bg-purple-500 text-white font-black shadow-md'
                    : 'bg-slate-900/90 text-purple-400 hover:bg-slate-800 border border-purple-500/20'
                }`}
              >
                Chemistry (4)
              </button>
              <button
                onClick={() => setSelectedSubject('physics')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedSubject === 'physics'
                    ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                    : 'bg-slate-900/90 text-amber-400 hover:bg-slate-800 border border-amber-500/20'
                }`}
              >
                Physics (5)
              </button>
              <button
                onClick={() => setSelectedSubject('mathematics')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedSubject === 'mathematics'
                    ? 'bg-sky-500 text-slate-950 font-black shadow-md'
                    : 'bg-slate-900/90 text-sky-400 hover:bg-slate-800 border border-sky-500/20'
                }`}
              >
                Mathematics (4)
              </button>
            </div>

            {/* Grade Filter Dropdown */}
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="bg-slate-900 border border-slate-700/80 text-xs font-bold text-slate-300 rounded-xl px-3 py-2.5 focus:outline-none focus:border-teal-400 cursor-pointer"
            >
              <option value="all">All Grades (5–9)</option>
              <option value="5">Grade 5</option>
              <option value="6">Grade 6</option>
              <option value="7">Grade 7</option>
              <option value="8">Grade 8</option>
              <option value="9">Grade 9</option>
            </select>
          </div>
        </div>

        {/* ========================================================= */}
        {/* MAIN DUAL-COLUMN CONTENT LAYOUT                           */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ======================================================= */}
          {/* LEFT COLUMN: TOPIC SELECTION LIST (4 cols on lg)       */}
          {/* ======================================================= */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-black text-slate-400 uppercase tracking-wider">
                Topics ({filteredTopics.length})
              </span>
              <span className="text-[11px] text-teal-400 font-medium">Click to study</span>
            </div>

            <div className="space-y-2 max-h-[820px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900">
              {filteredTopics.length === 0 ? (
                <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 text-center text-slate-400 text-sm">
                  No topics found matching your query.
                </div>
              ) : (
                filteredTopics.map((note) => {
                  const isSelected = note.id === activeNote.id;
                  const colors = getSubjectColor(note.subject);
                  const isDone = !!reviewedTopics[note.id];
                  const isMarked = !!bookmarkedTopics[note.id];

                  return (
                    <button
                      key={note.id}
                      onClick={() => {
                        setSelectedTopicId(note.id);
                        // On mobile, scroll smoothly to note content
                        if (window.innerWidth < 1024) {
                          document.getElementById('note-detail-section')?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer relative border ${
                        isSelected
                          ? 'bg-slate-900 border-teal-400/80 shadow-lg shadow-teal-950/40 ring-1 ring-teal-400/50'
                          : 'bg-slate-900/60 hover:bg-slate-900 border-slate-800/80 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      {/* Active indicator bar */}
                      {isSelected && (
                        <div className="absolute left-0 top-3 bottom-3 w-1.5 rounded-r bg-teal-400" />
                      )}

                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${colors.pill}`}
                        >
                          {note.subject}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {isDone && (
                            <span title="Topic Mastered">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            </span>
                          )}
                          {isMarked && (
                            <span title="Bookmarked">
                              <BookmarkCheck className="w-3.5 h-3.5 text-amber-400" />
                            </span>
                          )}
                          <span className="text-[11px] font-semibold text-slate-400">{note.grade}</span>
                        </div>
                      </div>

                      <h3
                        className={`text-sm font-bold mt-2 leading-snug line-clamp-2 ${
                          isSelected ? 'text-white' : 'text-slate-200'
                        }`}
                      >
                        {note.shortTitle}
                      </h3>

                      <p className="text-xs text-slate-400 line-clamp-1 mt-1">{note.summary}</p>

                      <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2.5 pt-2 border-t border-slate-800/60">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {note.readTimeMinutes} min read
                        </span>
                        <span className="text-teal-400 font-semibold group-hover:translate-x-0.5 transition-transform">
                          Read Notes →
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* ======================================================= */}
          {/* RIGHT COLUMN: ACTIVE TOPIC FULL NOTE (8 cols on lg)     */}
          {/* ======================================================= */}
          <div id="note-detail-section" className="lg:col-span-8 space-y-6 print:w-full print:m-0">
            
            {/* Note Header Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
              
              {/* Meta tags & Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${activeColors.pill}`}
                  >
                    {activeNote.subject}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {activeNote.grade}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-800/80 text-teal-300 border border-teal-500/30">
                    {activeNote.curriculumStandard}
                  </span>
                </div>

                {/* Right utility buttons */}
                <div className="flex items-center gap-2 print:hidden">
                  {/* Bookmark Button */}
                  <button
                    onClick={() => toggleBookmark(activeNote.id)}
                    className={`p-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                      isBookmarked
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-slate-800 text-slate-400 hover:text-white border-slate-700'
                    }`}
                    title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Topic'}
                  >
                    {isBookmarked ? <BookmarkCheck className="w-4 h-4 text-amber-400" /> : <Bookmark className="w-4 h-4" />}
                    <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
                  </button>

                  {/* Mark as Mastered Button */}
                  <button
                    onClick={() => toggleReviewed(activeNote.id)}
                    className={`p-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                      isReviewed
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-slate-800 text-slate-400 hover:text-white border-slate-700'
                    }`}
                    title={isReviewed ? 'Mark as In-Progress' : 'Mark as Mastered'}
                  >
                    <CheckCircle2 className={`w-4 h-4 ${isReviewed ? 'text-emerald-400' : 'text-slate-400'}`} />
                    <span className="hidden sm:inline">{isReviewed ? 'Mastered' : 'Mark Mastered'}</span>
                  </button>

                  {/* Copy Summary */}
                  <button
                    onClick={handleCopySummary}
                    className="p-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all cursor-pointer flex items-center gap-1.5"
                    title="Copy Revision Summary"
                  >
                    {copiedSummary ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span className="hidden sm:inline">{copiedSummary ? 'Copied!' : 'Copy'}</span>
                  </button>

                  {/* Print / Save PDF */}
                  <button
                    onClick={handlePrint}
                    className="p-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all cursor-pointer flex items-center gap-1.5"
                    title="Print / Save Notes as PDF"
                  >
                    <Printer className="w-4 h-4" />
                    <span className="hidden sm:inline">Print</span>
                  </button>
                </div>
              </div>

              {/* Title & Badge */}
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-teal-400 uppercase tracking-widest">
                  {activeNote.badge}
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white leading-tight">
                  {activeNote.title}
                </h2>
              </div>

              {/* Executive Summary Box */}
              <div className="bg-slate-950/80 border border-slate-800/90 rounded-2xl p-5 text-sm md:text-base text-slate-300 leading-relaxed">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-teal-400 mb-2">
                  <FileText className="w-4 h-4" />
                  <span>Big Picture Summary</span>
                </div>
                {activeNote.summary}
              </div>

              {/* Direct Interactive Jump Links to 3D Virtual Lab & 3D Video Studio */}
              <div className="flex flex-wrap items-center gap-3 pt-2 print:hidden">
                {activeNote.relatedLabId && (
                  <button
                    onClick={() => {
                      if (onOpenLabTopic) {
                        onOpenLabTopic(activeNote.relatedLabId!);
                      } else {
                        onNavigate('heart-lab');
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-black text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <FlaskConical className="w-4 h-4 fill-slate-950" />
                    <span>Launch 3D Virtual Lab</span>
                  </button>
                )}

                {activeNote.relatedVideoId && (
                  <button
                    onClick={() => {
                      if (onOpen3DVideo) {
                        onOpen3DVideo(activeNote.relatedVideoId!);
                      } else {
                        onNavigate('3d-videos');
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Activity className="w-4 h-4 text-teal-400" />
                    <span>Watch 3D Subject Simulation</span>
                  </button>
                )}

                {onAskAIAboutTopic && (
                  <button
                    onClick={() =>
                      onAskAIAboutTopic(
                        `Can you explain the key concepts of "${activeNote.title}" with a practice exam problem and detailed step-by-step solution?`
                      )
                    }
                    className="px-4 py-2.5 rounded-xl bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 font-bold text-xs border border-teal-500/30 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-teal-400" />
                    <span>Ask AI Mentor About Topic</span>
                  </button>
                )}
              </div>
            </div>

            {/* Note Section Quick Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none print:hidden">
              {[
                { id: 'all', label: 'All Sections' },
                { id: 'concepts', label: 'Core Concepts' },
                { id: 'vocab', label: 'Key Vocabulary' },
                { id: 'equations', label: 'Formulas & Laws' },
                { id: 'analogies', label: 'Mental Models' },
                { id: 'misconceptions', label: 'Misconceptions' },
                { id: 'flashcards', label: 'Self-Check Cards' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSectionFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeSectionFilter === tab.id
                      ? 'bg-teal-400 text-slate-950 font-black shadow-sm'
                      : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* ===================================================== */}
            {/* 1. CORE CONCEPTS SECTION                             */}
            {/* ===================================================== */}
            {(activeSectionFilter === 'all' || activeSectionFilter === 'concepts') && (
              <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg space-y-6">
                <div className="flex items-center gap-2.5 text-base md:text-lg font-black text-white border-b border-slate-800 pb-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center text-teal-400">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h3>Core Scientific Principles & Mechanisms</h3>
                </div>

                <div className="space-y-6">
                  {activeNote.coreConcepts.map((concept, index) => (
                    <div
                      key={index}
                      className="bg-slate-950/70 border border-slate-800/80 rounded-2xl p-5 space-y-3"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 text-xs font-black flex items-center justify-center">
                          {index + 1}
                        </span>
                        <h4 className="text-base font-extrabold text-white">{concept.title}</h4>
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed pl-8">
                        {concept.explanation}
                      </p>

                      {concept.bulletPoints && concept.bulletPoints.length > 0 && (
                        <ul className="space-y-2 pl-8 pt-1">
                          {concept.bulletPoints.map((bullet, bIdx) => (
                            <li key={bIdx} className="text-xs md:text-sm text-slate-300 flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 shrink-0" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ===================================================== */}
            {/* 2. KEY VOCABULARY GLOSSARY SECTION                   */}
            {/* ===================================================== */}
            {(activeSectionFilter === 'all' || activeSectionFilter === 'vocab') && (
              <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg space-y-6">
                <div className="flex items-center gap-2.5 text-base md:text-lg font-black text-white border-b border-slate-800 pb-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <h3>Essential Scientific Vocabulary & Glossary</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeNote.vocabulary.map((vocab, index) => (
                    <div
                      key={index}
                      className="bg-slate-950/70 border border-slate-800/80 rounded-2xl p-4 space-y-2 hover:border-slate-700 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-black text-teal-300 tracking-wide">
                          {vocab.term}
                        </span>
                        {vocab.memoryAid && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-950/80 text-teal-300 border border-teal-500/30">
                            Memory Aid
                          </span>
                        )}
                      </div>
                      <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                        {vocab.definition}
                      </p>
                      {vocab.memoryAid && (
                        <div className="text-[11px] font-medium text-teal-400/90 italic pt-1 border-t border-slate-800/50">
                          💡 Tip: {vocab.memoryAid}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ===================================================== */}
            {/* 3. FORMULAS, EQUATIONS & LAWS SECTION                */}
            {/* ===================================================== */}
            {(activeSectionFilter === 'all' || activeSectionFilter === 'equations') &&
              activeNote.equationsAndLaws &&
              activeNote.equationsAndLaws.length > 0 && (
                <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg space-y-6">
                  <div className="flex items-center gap-2.5 text-base md:text-lg font-black text-white border-b border-slate-800 pb-3">
                    <div className="w-8 h-8 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-400">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <h3>Formulas, Equations & Governing Scientific Laws</h3>
                  </div>

                  <div className="space-y-4">
                    {activeNote.equationsAndLaws.map((eq, index) => (
                      <div
                        key={index}
                        className="bg-slate-950/70 border border-slate-800/80 rounded-2xl p-5 space-y-2"
                      >
                        <div className="text-xs font-black text-slate-400 uppercase tracking-wider">
                          {eq.name}
                        </div>
                        {eq.formula && (
                          <div className="bg-slate-900 border border-teal-500/30 rounded-xl px-4 py-2.5 text-base md:text-lg font-mono font-bold text-teal-300">
                            {eq.formula}
                          </div>
                        )}
                        <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                          {eq.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            {/* ===================================================== */}
            {/* 4. REAL-WORLD ANALOGIES & MENTAL MODELS              */}
            {/* ===================================================== */}
            {(activeSectionFilter === 'all' || activeSectionFilter === 'analogies') &&
              activeNote.realWorldAnalogies &&
              activeNote.realWorldAnalogies.length > 0 && (
                <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg space-y-6">
                  <div className="flex items-center gap-2.5 text-base md:text-lg font-black text-white border-b border-slate-800 pb-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400">
                      <Lightbulb className="w-4 h-4" />
                    </div>
                    <h3>Real-World Mental Models & Analogies</h3>
                  </div>

                  <div className="space-y-4">
                    {activeNote.realWorldAnalogies.map((analogy, index) => (
                      <div
                        key={index}
                        className="bg-slate-950/70 border border-amber-500/20 rounded-2xl p-5 space-y-2"
                      >
                        <div className="text-sm font-extrabold text-amber-300 flex items-center gap-2">
                          <span>{analogy.title}</span>
                        </div>
                        <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                          {analogy.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            {/* ===================================================== */}
            {/* 5. COMMON MISCONCEPTIONS (MYTH VS FACT)              */}
            {/* ===================================================== */}
            {(activeSectionFilter === 'all' || activeSectionFilter === 'misconceptions') &&
              activeNote.commonMisconceptions &&
              activeNote.commonMisconceptions.length > 0 && (
                <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg space-y-6">
                  <div className="flex items-center gap-2.5 text-base md:text-lg font-black text-white border-b border-slate-800 pb-3">
                    <div className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center text-rose-400">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <h3>Common Student Misconceptions vs. Scientific Reality</h3>
                  </div>

                  <div className="space-y-4">
                    {activeNote.commonMisconceptions.map((item, index) => (
                      <div
                        key={index}
                        className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 space-y-3"
                      >
                        {/* Myth Header */}
                        <div className="flex items-start gap-2 bg-rose-950/40 border border-rose-500/30 rounded-xl p-3 text-xs md:text-sm text-rose-300 font-semibold">
                          <span className="font-black uppercase tracking-wider text-[10px] px-1.5 py-0.5 rounded bg-rose-500 text-slate-950 shrink-0">
                            Myth
                          </span>
                          <span>"{item.myth}"</span>
                        </div>

                        {/* Scientific Reality */}
                        <div className="flex items-start gap-2 bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-3 text-xs md:text-sm text-emerald-300">
                          <span className="font-black uppercase tracking-wider text-[10px] px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950 shrink-0">
                            Reality
                          </span>
                          <span className="leading-relaxed">{item.scientificReality}</span>
                        </div>

                        {/* Why it matters */}
                        <div className="text-[11px] text-slate-400 pl-2">
                          <span className="font-bold text-slate-300">Pedagogical Insight:</span> {item.whyItMatters}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            {/* ===================================================== */}
            {/* 6. EXAM TIPS & HIGH-YIELD MNEMONICS                  */}
            {/* ===================================================== */}
            {activeNote.examTips && activeNote.examTips.length > 0 && (
              <section className="bg-gradient-to-br from-slate-900 to-teal-950/30 border border-teal-500/30 rounded-3xl p-6 md:p-8 shadow-lg space-y-4">
                <div className="flex items-center gap-2.5 text-base md:text-lg font-black text-white border-b border-slate-800 pb-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center text-teal-400">
                    <Award className="w-4 h-4" />
                  </div>
                  <h3>High-Yield Exam Tips & Memory Mnemonics</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  {activeNote.examTips.map((tip, index) => (
                    <div
                      key={index}
                      className="bg-slate-950/80 border border-teal-500/20 rounded-xl p-3.5 flex items-start gap-2.5 text-xs md:text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{tip}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ===================================================== */}
            {/* 7. ACTIVE RECALL SELF-CHECK FLASHCARDS                */}
            {/* ===================================================== */}
            {(activeSectionFilter === 'all' || activeSectionFilter === 'flashcards') &&
              activeNote.flashcards &&
              activeNote.flashcards.length > 0 && (
                <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-lg space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2.5 text-base md:text-lg font-black text-white">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                        <HelpCircle className="w-4 h-4" />
                      </div>
                      <h3>Active Recall Self-Check Flashcards</h3>
                    </div>
                    <span className="text-xs font-semibold text-slate-400">
                      Test your knowledge
                    </span>
                  </div>

                  <div className="space-y-4">
                    {activeNote.flashcards.map((card, idx) => {
                      const isFlipped = !!flippedCards[idx];
                      const hintRevealed = !!revealedHints[idx];

                      return (
                        <div
                          key={idx}
                          className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 space-y-3 transition-all"
                        >
                          {/* Question header */}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-2.5">
                              <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 text-xs font-black flex items-center justify-center shrink-0">
                                Q{idx + 1}
                              </span>
                              <h4 className="text-sm md:text-base font-bold text-white leading-snug">
                                {card.question}
                              </h4>
                            </div>

                            <button
                              onClick={() =>
                                setFlippedCards((prev) => ({ ...prev, [idx]: !prev[idx] }))
                              }
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                                isFlipped
                                  ? 'bg-purple-600 text-white'
                                  : 'bg-slate-800 hover:bg-slate-700 text-purple-300 border border-purple-500/30'
                              }`}
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>{isFlipped ? 'Hide Answer' : 'Reveal Answer'}</span>
                            </button>
                          </div>

                          {/* Optional Hint */}
                          {card.hint && (
                            <div className="pl-8">
                              {!hintRevealed ? (
                                <button
                                  onClick={() =>
                                    setRevealedHints((prev) => ({ ...prev, [idx]: true }))
                                  }
                                  className="text-[11px] font-semibold text-amber-400 hover:text-amber-300 underline cursor-pointer"
                                >
                                  Need a hint?
                                </button>
                              ) : (
                                <div className="text-xs text-amber-300/90 italic bg-amber-950/30 border border-amber-500/20 rounded-lg p-2.5">
                                  💡 Hint: {card.hint}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Revealed Answer Box */}
                          {isFlipped && (
                            <div className="pl-8 pt-2">
                              <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-xs md:text-sm text-emerald-200 leading-relaxed animate-in fade-in duration-200">
                                <div className="font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
                                  <Check className="w-4 h-4" /> Correct Answer & Explanation:
                                </div>
                                {card.answer}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

            {/* Bottom Next / Previous Topic Navigator */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 print:hidden">
              {(() => {
                const currentIndex = ALL_TOPIC_NOTES.findIndex((n) => n.id === activeNote.id);
                const prevTopic = currentIndex > 0 ? ALL_TOPIC_NOTES[currentIndex - 1] : null;
                const nextTopic =
                  currentIndex < ALL_TOPIC_NOTES.length - 1 ? ALL_TOPIC_NOTES[currentIndex + 1] : null;

                return (
                  <>
                    {prevTopic ? (
                      <button
                        onClick={() => setSelectedTopicId(prevTopic.id)}
                        className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold transition-all cursor-pointer flex items-center gap-2"
                      >
                        ← Previous: {prevTopic.shortTitle}
                      </button>
                    ) : (
                      <div />
                    )}

                    {nextTopic && (
                      <button
                        onClick={() => setSelectedTopicId(nextTopic.id)}
                        className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold transition-all cursor-pointer flex items-center gap-2"
                      >
                        Next: {nextTopic.shortTitle} →
                      </button>
                    )}
                  </>
                );
              })()}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
