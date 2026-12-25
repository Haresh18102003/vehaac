import React, { useState, useMemo, useEffect } from 'react';
import { ALL_SUBJECTS_QUIZ_QUESTIONS } from '../data/quizData';
import { ALL_TOPIC_LABS } from '../data/allLabsData';
import { NavTab, Subject, QuizQuestion } from '../types';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  FlaskConical,
  Bot,
  HelpCircle,
  Zap,
  Leaf,
  Atom,
  Calculator,
  Compass,
} from 'lucide-react';

interface QuizViewProps {
  onNavigate: (tab: NavTab) => void;
  onQuizComplete?: (score: number, total: number) => void;
  onOpenTopicNotes?: (topicId: string) => void;
  onOpenLabTopic?: (topicId: string) => void;
  onAskAIAboutTopic?: (topic: string) => void;
  initialSubject?: Subject | 'all';
  onConsumeInitialSubject?: () => void;
}

type SubjectFilter = 'all' | Subject;
type DifficultyFilter = 'all' | 'Foundation' | 'Intermediate' | 'Advanced';

const SUBJECT_META: Record<
  Subject,
  {
    label: string;
    short: string;
    accentText: string;
    accentBg: string;
    accentBorder: string;
    barColor: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  biology: {
    label: 'Bio Science',
    short: 'Bio Science',
    accentText: 'text-emerald-700',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200',
    barColor: 'bg-emerald-600',
    icon: Leaf,
  },
  chemistry: {
    label: 'Chemistry',
    short: 'Chemistry',
    accentText: 'text-teal-700',
    accentBg: 'bg-teal-50',
    accentBorder: 'border-teal-200',
    barColor: 'bg-teal-600',
    icon: FlaskConical,
  },
  physics: {
    label: 'Physics',
    short: 'Physics',
    accentText: 'text-blue-700',
    accentBg: 'bg-blue-50',
    accentBorder: 'border-blue-200',
    barColor: 'bg-blue-600',
    icon: Atom,
  },
  mathematics: {
    label: 'Mathematics',
    short: 'Math',
    accentText: 'text-amber-700',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-200',
    barColor: 'bg-amber-600',
    icon: Calculator,
  },
};

export const QuizView: React.FC<QuizViewProps> = ({
  onNavigate,
  onQuizComplete,
  onOpenTopicNotes,
  onOpenLabTopic,
  onAskAIAboutTopic,
  initialSubject,
  onConsumeInitialSubject,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectFilter>(initialSubject || 'all');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyFilter>('all');

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [instantFeedback, setInstantFeedback] = useState<boolean>(true);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'mistakes'>('all');

  useEffect(() => {
    if (initialSubject) {
      setSelectedSubject(initialSubject);
      setSelectedTopicId('all');
      setCurrentQuestionIndex(0);
      setSelectedAnswers({});
      setIsSubmitted(false);
      onConsumeInitialSubject?.();
    }
  }, [initialSubject, onConsumeInitialSubject]);

  // Topic options derived cleanly for the chosen discipline
  const availableTopics = useMemo(() => {
    const pool =
      selectedSubject === 'all'
        ? ALL_SUBJECTS_QUIZ_QUESTIONS
        : ALL_SUBJECTS_QUIZ_QUESTIONS.filter((q) => q.subject === selectedSubject);

    const counts = new Map<string, number>();
    pool.forEach((q) => {
      if (q.topicId) counts.set(q.topicId, (counts.get(q.topicId) || 0) + 1);
    });

    return Array.from(counts.entries()).map(([topicId, count]) => {
      const lab = ALL_TOPIC_LABS.find((l) => l.id === topicId);
      return {
        id: topicId,
        label: lab ? lab.shortTitle.replace(' Lab', '') : topicId,
        subject: lab?.subject || 'biology',
        count,
      };
    });
  }, [selectedSubject]);

  const filteredQuestions: QuizQuestion[] = useMemo(() => {
    return ALL_SUBJECTS_QUIZ_QUESTIONS.filter((q) => {
      if (selectedSubject !== 'all' && q.subject !== selectedSubject) return false;
      if (selectedTopicId !== 'all' && q.topicId !== selectedTopicId) return false;
      if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;
      return true;
    });
  }, [selectedSubject, selectedTopicId, selectedDifficulty]);

  const totalQuestions = filteredQuestions.length;
  const currentQ = filteredQuestions[currentQuestionIndex] || filteredQuestions[0];

  const resetAttempt = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setReviewFilter('all');
  };

  const handleSelectSubject = (subj: SubjectFilter) => {
    setSelectedSubject(subj);
    setSelectedTopicId('all');
    resetAttempt();
  };

  const handleSelectTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    resetAttempt();
  };

  const handleSelectDifficulty = (diff: DifficultyFilter) => {
    setSelectedDifficulty(diff);
    resetAttempt();
  };

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: optionIndex,
    }));
  };

  const handleSubmitQuiz = () => {
    setIsSubmitted(true);
    let calculatedScore = 0;
    filteredQuestions.forEach((q, idx) => {
      const sel = selectedAnswers[idx];
      if (sel !== undefined && q.options[sel]?.isCorrect) {
        calculatedScore += 1;
      }
    });
    onQuizComplete?.(calculatedScore, totalQuestions);
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((i) => i + 1);
    } else {
      handleSubmitQuiz();
    }
  };

  const score = useMemo(
    () =>
      filteredQuestions.reduce((acc, q, idx) => {
        const sel = selectedAnswers[idx];
        return sel !== undefined && q.options[sel]?.isCorrect ? acc + 1 : acc;
      }, 0),
    [filteredQuestions, selectedAnswers]
  );

  // Active correct streak for instant retrieval motivation
  const currentStreak = useMemo(() => {
    let streak = 0;
    for (let i = currentQuestionIndex; i >= 0; i--) {
      const sel = selectedAnswers[i];
      if (sel === undefined) continue;
      if (filteredQuestions[i]?.options[sel]?.isCorrect) streak += 1;
      else break;
    }
    return streak;
  }, [filteredQuestions, selectedAnswers, currentQuestionIndex]);

  const scorePercent = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
  const answeredCount = Object.keys(selectedAnswers).length;
  const currentSelectedOption = selectedAnswers[currentQuestionIndex];
  const isCurrentAnswered = currentSelectedOption !== undefined;

  const subjectCounts = useMemo(() => {
    const c: Record<Subject, number> = {
      biology: 0,
      chemistry: 0,
      physics: 0,
      mathematics: 0,
    };
    ALL_SUBJECTS_QUIZ_QUESTIONS.forEach((q) => {
      c[q.subject] += 1;
    });
    return c;
  }, []);

  const subjectBreakdown = useMemo(() => {
    const result: Record<Subject, { total: number; correct: number }> = {
      biology: { total: 0, correct: 0 },
      chemistry: { total: 0, correct: 0 },
      physics: { total: 0, correct: 0 },
      mathematics: { total: 0, correct: 0 },
    };
    filteredQuestions.forEach((q, idx) => {
      result[q.subject].total += 1;
      const sel = selectedAnswers[idx];
      if (sel !== undefined && q.options[sel]?.isCorrect) {
        result[q.subject].correct += 1;
      }
    });
    return result;
  }, [filteredQuestions, selectedAnswers]);

  const currentMeta = currentQ ? SUBJECT_META[currentQ.subject] : SUBJECT_META.biology;

  return (
    <div className="bg-[#F7F8F7] min-h-screen py-8 lg:py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Discipline Selector */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700 mb-1.5">
                Active Retrieval Practice · {ALL_SUBJECTS_QUIZ_QUESTIONS.length} Questions
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Topic-wise STEM quizzes
              </h1>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <select
                value={selectedDifficulty}
                onChange={(e) => handleSelectDifficulty(e.target.value as DifficultyFilter)}
                aria-label="Filter by difficulty"
                className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:border-teal-600"
              >
                <option value="all">All Levels</option>
                <option value="Foundation">Foundation</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>

              <button
                type="button"
                onClick={() => setInstantFeedback((v) => !v)}
                className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  instantFeedback
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                Instant feedback: {instantFeedback ? 'On' : 'Off'}
              </button>
            </div>
          </div>

          {/* 4+1 Semantic Discipline Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-5">
            <button
              type="button"
              onClick={() => handleSelectSubject('all')}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                selectedSubject === 'all'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <Compass className={`w-4 h-4 ${selectedSubject === 'all' ? 'text-teal-400' : 'text-slate-500'}`} />
                <span className={`text-xs font-semibold tabular-nums ${selectedSubject === 'all' ? 'text-slate-300' : 'text-slate-500'}`}>
                  {ALL_SUBJECTS_QUIZ_QUESTIONS.length}Q
                </span>
              </div>
              <p className="font-display text-sm font-bold">All Subjects</p>
            </button>

            {(['biology', 'chemistry', 'physics', 'mathematics'] as Subject[]).map((subj) => {
              const meta = SUBJECT_META[subj];
              const Icon = meta.icon;
              const active = selectedSubject === subj;
              return (
                <button
                  key={subj}
                  type="button"
                  onClick={() => handleSelectSubject(subj)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    active
                      ? `${meta.accentBg} ${meta.accentBorder} ring-1 ring-current ${meta.accentText}`
                      : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <Icon className={`w-4 h-4 ${meta.accentText}`} />
                    <span className="text-xs font-semibold tabular-nums text-slate-500">
                      {subjectCounts[subj]}Q
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold text-slate-900">{meta.label}</p>
                </button>
              );
            })}
          </div>

          {/* Topic-Wise Selector Row */}
          {availableTopics.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              <button
                type="button"
                onClick={() => handleSelectTopic('all')}
                className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  selectedTopicId === 'all'
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                All topics
              </button>
              {availableTopics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSelectTopic(topic.id)}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors tabular-nums ${
                    selectedTopicId === topic.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
                  }`}
                >
                  {topic.label} · {topic.count}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Empty State */}
        {totalQuestions === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <p className="font-display text-xl font-bold text-slate-900 mb-2">
              No questions match this filter combination
            </p>
            <p className="text-sm text-slate-500 mb-5">
              Switch difficulty back to All Levels or select another topic.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDifficulty('all');
                setSelectedTopicId('all');
                resetAttempt();
              }}
              className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold"
            >
              Show all questions
            </button>
          </div>
        ) : isSubmitted ? (
          /* ================= RESULTS VIEW ================= */
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10">
            <div className="text-center max-w-lg mx-auto mb-8">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700 mb-1">
                Session Complete
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums">
                {score} / {totalQuestions} ({scorePercent}%)
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {scorePercent >= 85
                  ? 'Strong conceptual mastery. Try an Advanced topic set or explore the connected virtual lab to go deeper.'
                  : scorePercent >= 60
                  ? 'Solid progress! Reviewing the missed explanations below helps lock these ideas into long-term memory.'
                  : 'Good warm-up! Open the matching 2D/3D simulations to visualize each concept before retrying.'}
              </p>
            </div>

            {/* Subject Accuracy Bars */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {(['biology', 'chemistry', 'physics', 'mathematics'] as Subject[]).map((subj) => {
                const stats = subjectBreakdown[subj];
                if (stats.total === 0) return null;
                const pct = Math.round((stats.correct / stats.total) * 100);
                const meta = SUBJECT_META[subj];
                return (
                  <div
                    key={subj}
                    className="p-4 rounded-xl bg-[#F7F8F7] border border-slate-200"
                  >
                    <p className={`text-xs font-semibold ${meta.accentText} mb-1`}>
                      {meta.label}
                    </p>
                    <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                      {stats.correct}/{stats.total}
                    </p>
                    <div className="mt-2 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${meta.barColor}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3 pb-8 border-b border-slate-200 mb-8">
              <button
                type="button"
                onClick={resetAttempt}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-sm font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Quiz
              </button>
              <button
                type="button"
                onClick={() => onNavigate('notes')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-medium"
              >
                <BookOpen className="w-4 h-4" />
                Study Notes
              </button>
              <button
                type="button"
                onClick={() => {
                  const prompt = 'Help me understand the STEM concepts I missed in my quiz using simple analogies.';
                  if (onAskAIAboutTopic) onAskAIAboutTopic(prompt);
                  else onNavigate('ai-mentor');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-900 text-sm font-medium"
              >
                <Bot className="w-4 h-4" />
                Review with AI Mentor
              </button>
            </div>

            {/* Question Review List */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Answer breakdown
              </h3>
              <div className="flex items-center gap-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setReviewFilter('all')}
                  className={`px-3 py-1.5 rounded-lg border ${
                    reviewFilter === 'all'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  All ({totalQuestions})
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFilter('mistakes')}
                  className={`px-3 py-1.5 rounded-lg border ${
                    reviewFilter === 'mistakes'
                      ? 'bg-rose-700 text-white border-rose-700'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  Missed ({totalQuestions - score})
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {filteredQuestions
                .map((q, origIdx) => ({ q, origIdx }))
                .filter(({ q, origIdx }) => {
                  if (reviewFilter !== 'mistakes') return true;
                  const choice = selectedAnswers[origIdx];
                  return choice === undefined || !q.options[choice]?.isCorrect;
                })
                .map(({ q, origIdx }) => {
                  const choice = selectedAnswers[origIdx];
                  const isCorrect = choice !== undefined && q.options[choice]?.isCorrect;
                  const correctOpt = q.options.find((o) => o.isCorrect);
                  return (
                    <div
                      key={q.id}
                      className={`p-5 rounded-xl border ${
                        isCorrect
                          ? 'bg-emerald-50/40 border-emerald-200'
                          : 'bg-rose-50/40 border-rose-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2 text-xs">
                        <span className="font-medium text-slate-600">
                          {SUBJECT_META[q.subject].label} · {q.conceptCategory} · {q.difficulty}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            isCorrect ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <XCircle className="w-4 h-4" />
                          )}
                          {isCorrect ? 'Correct' : 'Review'}
                        </span>
                      </div>
                      <p className="font-display text-base font-bold text-slate-900 mb-2">
                        {origIdx + 1}. {q.question}
                      </p>
                      <p className="text-sm text-emerald-900 font-medium mb-1">
                        Answer: {correctOpt?.text}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed mb-3">
                        {correctOpt?.explanation}
                      </p>
                      {q.topicId && (
                        <div className="flex flex-wrap gap-4 text-xs font-semibold">
                          {onOpenLabTopic && (
                            <button
                              type="button"
                              onClick={() => onOpenLabTopic(q.topicId!)}
                              className="inline-flex items-center gap-1 text-teal-800 hover:underline"
                            >
                              <FlaskConical className="w-3.5 h-3.5" />
                              Try matching lab
                            </button>
                          )}
                          {onOpenTopicNotes && (
                            <button
                              type="button"
                              onClick={() => onOpenTopicNotes(q.topicId!)}
                              className="inline-flex items-center gap-1 text-slate-700 hover:underline"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              Open study notes
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        ) : (
          /* ================= ACTIVE QUESTION CARD ================= */
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-9">
            {/* Segmented Progress Bar (Zeigarnik Effect) */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span className="font-medium tabular-nums">
                  Question {currentQuestionIndex + 1} of {totalQuestions}
                </span>
                <div className="flex items-center gap-4 tabular-nums">
                  {instantFeedback && currentStreak >= 2 && (
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                      <Zap className="w-3.5 h-3.5" />
                      {currentStreak} in a row
                    </span>
                  )}
                  <span>{answeredCount} answered</span>
                </div>
              </div>
              <div className="flex gap-1">
                {filteredQuestions.map((q, idx) => {
                  const ans = selectedAnswers[idx];
                  const isCurrent = idx === currentQuestionIndex;
                  let color = 'bg-slate-200';
                  if (ans !== undefined) {
                    if (instantFeedback) {
                      color = q.options[ans]?.isCorrect ? 'bg-emerald-500' : 'bg-rose-400';
                    } else {
                      color = 'bg-teal-600';
                    }
                  } else if (isCurrent) {
                    color = 'bg-slate-900';
                  }
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentQuestionIndex(idx)}
                      aria-label={`Go to question ${idx + 1}`}
                      className={`h-2 flex-1 rounded-full transition-colors ${color}`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Metadata Line (Zero Pills) */}
            <p className={`text-xs font-semibold uppercase tracking-wider mb-3 ${currentMeta.accentText}`}>
              {currentMeta.label} · {currentQ.conceptCategory} · {currentQ.difficulty}
            </p>

            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug mb-6">
              {currentQ.question}
            </h2>

            {/* Answer Choices */}
            <div className="space-y-3">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = currentSelectedOption === optIdx;
                const reveal = instantFeedback && isCurrentAnswered;

                let cls = 'border-slate-200 bg-white hover:border-slate-400 text-slate-800';
                let letterCls = 'bg-slate-100 text-slate-700';

                if (reveal) {
                  if (opt.isCorrect) {
                    cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                    letterCls = 'bg-emerald-600 text-white';
                  } else if (isSelected) {
                    cls = 'border-rose-400 bg-rose-50 text-rose-950';
                    letterCls = 'bg-rose-600 text-white';
                  } else {
                    cls = 'border-slate-200 bg-slate-50/50 text-slate-500 opacity-75';
                  }
                } else if (isSelected) {
                  cls = 'border-teal-700 bg-teal-50/70 text-teal-950 font-medium';
                  letterCls = 'bg-teal-700 text-white';
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full p-4 rounded-xl border text-left text-sm sm:text-[15px] flex items-center justify-between gap-3 transition-all ${cls}`}
                  >
                    <span className="flex items-center gap-3.5">
                      <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${letterCls}`}>
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="leading-snug">{opt.text}</span>
                    </span>
                    {reveal && opt.isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {reveal && isSelected && !opt.isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Corrective Feedback + Dual-Coding Links */}
            {instantFeedback && isCurrentAnswered && (
              <div
                className={`mt-6 p-5 rounded-xl border text-sm ${
                  currentQ.options[currentSelectedOption]?.isCorrect
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold mb-1">
                  {currentQ.options[currentSelectedOption]?.isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  ) : (
                    <HelpCircle className="w-4 h-4 text-amber-700" />
                  )}
                  {currentQ.options[currentSelectedOption]?.isCorrect
                    ? 'Spot on — here is the science'
                    : 'Good try — here is the key concept'}
                </div>
                <p className="leading-relaxed mb-3">
                  {currentQ.options[currentSelectedOption]?.explanation}
                </p>
                {currentQ.topicId && (
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold pt-2 border-t border-black/10">
                    {onOpenLabTopic && (
                      <button
                        type="button"
                        onClick={() => onOpenLabTopic(currentQ.topicId!)}
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <FlaskConical className="w-3.5 h-3.5" />
                        Explore in 2D / 3D Lab
                      </button>
                    )}
                    {onOpenTopicNotes && (
                      <button
                        type="button"
                        onClick={() => onOpenTopicNotes(currentQ.topicId!)}
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Open study notes
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setCurrentQuestionIndex((i) => Math.max(0, i - 1))}
                disabled={currentQuestionIndex === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={!isCurrentAnswered}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-sm font-semibold transition-colors disabled:opacity-40"
              >
                {currentQuestionIndex < totalQuestions - 1 ? 'Next Question' : 'Finish & Score'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
