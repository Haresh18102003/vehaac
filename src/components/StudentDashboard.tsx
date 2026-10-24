import React, { useState } from 'react';
import { LESSONS_DATA } from '../data/lessonsData';
import { Lesson, NavTab, Subject } from '../types';
import { 
  Heart, 
  FlaskConical, 
  Atom, 
  Calculator, 
  Play, 
  CheckCircle2, 
  Clock, 
  Award, 
  Flame, 
  BookOpen, 
  ChevronRight, 
  Sparkles, 
  Layers, 
  Filter, 
  TrendingUp,
  Leaf,
  Wind,
  Microscope,
  Zap,
  Sun,
  Move
} from 'lucide-react';

interface StudentDashboardProps {
  onNavigate: (tab: NavTab) => void;
  onOpenLesson?: (lessonId: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onNavigate }) => {
  const [selectedSubject, setSelectedSubject] = useState<'all' | Subject>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [activeLessonModal, setActiveLessonModal] = useState<Lesson | null>(null);

  // Filter lessons
  const filteredLessons = LESSONS_DATA.filter((lesson) => {
    const matchesSubject = selectedSubject === 'all' || lesson.subject === selectedSubject;
    const matchesGrade = selectedGrade === 'all' || String(lesson.grade).includes(selectedGrade);
    return matchesSubject && matchesGrade;
  });

  const getSubjectBadgeStyle = (subject: Subject) => {
    switch (subject) {
      case 'biology':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'chemistry':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'physics':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'mathematics':
        return 'bg-sky-50 text-sky-700 border-sky-200';
    }
  };

  const renderThumbnailIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart':
        return <Heart className="w-5 h-5 text-rose-500" />;
      case 'Leaf':
        return <Leaf className="w-5 h-5 text-emerald-500" />;
      case 'Wind':
        return <Wind className="w-5 h-5 text-sky-500" />;
      case 'Microscope':
        return <Microscope className="w-5 h-5 text-indigo-500" />;
      case 'FlaskConical':
        return <FlaskConical className="w-5 h-5 text-purple-500" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-orange-500" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-amber-500" />;
      case 'Sun':
        return <Sun className="w-5 h-5 text-yellow-500" />;
      case 'Move':
        return <Move className="w-5 h-5 text-blue-500" />;
      case 'Calculator':
        return <Calculator className="w-5 h-5 text-sky-500" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-teal-500" />;
      default:
        return <Atom className="w-5 h-5 text-teal-500" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Student Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-teal-950 rounded-2xl p-6 sm:p-8 text-white shadow-md border border-teal-500/20 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300 font-extrabold text-2xl shadow-inner">
              AP
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Welcome back, Alex!</h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-500/20 text-teal-300 border border-teal-400/30">
                  Grade 8
                </span>
              </div>
              <p className="text-sm text-slate-300 mt-1">
                You're making great progress in Biology & Physical Science this week!
              </p>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 text-center">
            <div className="bg-slate-800/80 px-4 py-2.5 rounded-xl border border-slate-700/80">
              <span className="text-slate-400 text-xs block font-medium">Completed</span>
              <span className="text-lg font-extrabold text-teal-300">4 / 12</span>
            </div>
            <div className="bg-slate-800/80 px-4 py-2.5 rounded-xl border border-slate-700/80">
              <span className="text-slate-400 text-xs block font-medium">STEM Points</span>
              <span className="text-lg font-extrabold text-amber-300">480 XP</span>
            </div>
            <div className="bg-slate-800/80 px-4 py-2.5 rounded-xl border border-slate-700/80">
              <span className="text-slate-400 text-xs block font-medium">Active Streak</span>
              <span className="text-lg font-extrabold text-rose-400 flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 fill-rose-500 text-rose-500" /> 5 Days
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* "Continue Learning" Hero Card */}
      <div className="mb-10">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-teal-600" />
          Continue Learning: Currently Active Laboratory
        </h2>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-teal-400 transition-all">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0">
              <Heart className="w-8 h-8 text-rose-600 fill-rose-500/20 animate-pulse" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Biology
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
                  Grades 7–9
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
                  Virtual Lab
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Explore the Human Heart: The Double-Pump Engine
              </h3>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                You've completed the chamber overview and blood flow journey steps. Ready to test your knowledge or finish the pulse simulator?
              </p>

              {/* Progress Bar */}
              <div className="mt-3 flex items-center gap-3">
                <div className="w-48 bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                  <div className="bg-teal-500 h-2 rounded-full" style={{ width: '80%' }} />
                </div>
                <span className="text-xs font-bold text-teal-700">80% In Progress</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('heart-lab')}
              className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl shadow-xs transition-all flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-white" />
              Resume Heart Lab
            </button>
            <button
              onClick={() => onNavigate('quiz')}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-xl transition-all border border-slate-300 flex items-center gap-1.5"
            >
              <Award className="w-4 h-4 text-amber-500" />
              Take Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Subject & Grade Explorer Filter */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Subject Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {[
            { id: 'all', label: 'All Subjects (12)', icon: Layers },
            { id: 'biology', label: 'Biology', icon: Heart },
            { id: 'chemistry', label: 'Chemistry', icon: FlaskConical },
            { id: 'physics', label: 'Physics', icon: Atom },
            { id: 'mathematics', label: 'Mathematics', icon: Calculator },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = selectedSubject === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedSubject(tab.id as 'all' | Subject)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Grade Filter Dropdown */}
        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-4 h-4 text-slate-500" />
          <span className="text-slate-500 font-medium">Filter by Grade:</span>
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 font-bold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-teal-500 cursor-pointer"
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

      {/* Lesson Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map((lesson) => {
          const isHeart = lesson.id === 'heart-exploration';
          return (
            <div
              key={lesson.id}
              className="bg-white rounded-2xl shadow-xs border border-slate-200 p-5 flex flex-col justify-between hover:border-teal-400 hover:shadow-md transition-all group"
            >
              <div>
                {/* Card Top Meta */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold border capitalize ${getSubjectBadgeStyle(
                      lesson.subject
                    )}`}
                  >
                    {lesson.subject}
                  </span>
                  <div className="flex items-center gap-2">
                    {lesson.isInteractiveLab && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-teal-50 text-teal-700 border border-teal-200">
                        Virtual Lab
                      </span>
                    )}
                    <span className="text-xs font-semibold text-slate-400">
                      Grade {lesson.grade}
                    </span>
                  </div>
                </div>

                {/* Title & Icon */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {renderThumbnailIcon(lesson.thumbnailIcon)}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors leading-snug">
                    {lesson.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 mt-2.5 line-clamp-3 leading-relaxed">
                  {lesson.description}
                </p>

                {/* Tags */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {lesson.tags.slice(0, 3).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer: Progress & Action */}
              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {lesson.durationMinutes} mins
                  </span>
                  <span className="font-bold">
                    {lesson.status === 'completed' ? (
                      <span className="text-emerald-600 flex items-center gap-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                      </span>
                    ) : lesson.status === 'in_progress' ? (
                      <span className="text-teal-600">{lesson.progressPercentage}% Done</span>
                    ) : (
                      <span className="text-slate-400">Not Started</span>
                    )}
                  </span>
                </div>

                {isHeart ? (
                  <button
                    onClick={() => onNavigate('heart-lab')}
                    className="w-full py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    Launch Interactive Lab
                  </button>
                ) : (
                  <button
                    onClick={() => setActiveLessonModal(lesson)}
                    className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1 border border-slate-200"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-slate-600" />
                    View Lesson Overview
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Lesson Detail Modal for Non-Heart Lessons */}
      {activeLessonModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
                  {activeLessonModal.subject} • Grade {activeLessonModal.grade}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 mt-1">
                  {activeLessonModal.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveLessonModal(null)}
                className="text-slate-400 hover:text-slate-600 font-bold p-1 text-sm"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              {activeLessonModal.description}
            </p>

            <div className="mt-4 p-3 bg-teal-50 rounded-xl border border-teal-200 text-xs text-teal-900">
              <span className="font-bold block mb-1">Curriculum Alignment:</span>
              Aligned with middle school Next Generation Science Standards (NGSS). This lesson features interactive concept check questions and AI mentor guided inquiries.
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => {
                  setActiveLessonModal(null);
                  onNavigate('ai-mentor');
                }}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Ask VehaBot About This Topic
              </button>
              <button
                onClick={() => setActiveLessonModal(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
