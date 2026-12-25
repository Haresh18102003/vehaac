import React, { useState } from 'react';
import { SAMPLE_STUDENTS, TEACHER_LESSON_INFO } from '../data/teacherData';
import { StudentRecord, NavTab, Subject } from '../types';
import { SUBJECT_LAB_FOLDERS, getLabsInSubjectFolder } from '../data/labFolders';
import { 
  Users, 
  BookOpen, 
  Award, 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  HelpCircle, 
  FileText, 
  Download, 
  Filter, 
  ExternalLink,
  Sparkles,
  BarChart3,
  Layers,
  FolderOpen,
  ArrowRight
} from 'lucide-react';

interface TeacherDashboardProps {
  onNavigate: (tab: NavTab) => void;
  onOpenLabFolder?: (subject: Subject) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  onNavigate,
  onOpenLabFolder,
}) => {
  const [filterStatus, setFilterStatus] = useState<'All' | 'Exceeding' | 'On Track' | 'Review Needed'>('All');
  const [showLessonPlanModal, setShowLessonPlanModal] = useState<boolean>(false);

  const students = SAMPLE_STUDENTS;
  const filteredStudents = filterStatus === 'All'
    ? students
    : students.filter((s) => s.status === filterStatus);

  const avgScore = (students.reduce((acc, s) => acc + s.quizScore, 0) / students.length).toFixed(1);
  const avgCompletion = Math.round(
    students.reduce((acc, s) => acc + s.heartLabCompletion, 0) / students.length
  );
  const reviewCount = students.filter((s) => s.status === 'Review Needed').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Banner with Clear Demonstration Label */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-teal-950 rounded-2xl p-6 sm:p-8 text-white shadow-md border border-teal-500/20 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400 text-slate-950 shadow-xs">
                ⚠️ Demonstration Mode: Sample Data
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-400/30">
                Teacher Administration Portal
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Users className="w-7 h-7 text-teal-400" />
              Classroom Insights & Pedagogical Performance
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-3xl">
              Monitor student engagement in virtual laboratories, analyze conceptual misconceptions, and view quiz results for Grade 8 Science.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowLessonPlanModal(true)}
              className="px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <FileText className="w-4 h-4" />
              View NGSS Lesson Guide
            </button>
            <button
              onClick={() => onNavigate('heart-lab')}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs rounded-xl transition-all flex items-center gap-1.5"
            >
              <ExternalLink className="w-4 h-4" />
              Open Lab in Student View
            </button>
          </div>
        </div>

        {/* Classroom Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-700/60">
          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
            <span className="text-xs text-slate-400 font-medium block">Average Quiz Score</span>
            <span className="text-2xl font-black text-teal-300 mt-0.5 block">
              {avgScore} / 5.0
            </span>
            <span className="text-[11px] text-teal-400 font-semibold">
              {Math.round((Number(avgScore) / 5) * 100)}% class proficiency
            </span>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
            <span className="text-xs text-slate-400 font-medium block">Heart Lab Completion</span>
            <span className="text-2xl font-black text-sky-300 mt-0.5 block">
              {avgCompletion}%
            </span>
            <span className="text-[11px] text-sky-400 font-semibold">
              Active across 8 sample students
            </span>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
            <span className="text-xs text-slate-400 font-medium block">Average Lab Time</span>
            <span className="text-2xl font-black text-amber-300 mt-0.5 block">
              18.2 min
            </span>
            <span className="text-[11px] text-amber-400 font-semibold">
              High interactive dwell time
            </span>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
            <span className="text-xs text-slate-400 font-medium block">Needs Review</span>
            <span className="text-2xl font-black text-rose-400 mt-0.5 block">
              {reviewCount} Students
            </span>
            <span className="text-[11px] text-rose-400 font-semibold">
              Targeted misconception support
            </span>
          </div>
        </div>
      </div>

      {/* Quick-Access Subject Lab Folders */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Subject Lab Folders
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Open a subject folder to browse topic-wise experiments, launch class demos, and copy student links.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('heart-lab')}
            className="text-xs font-semibold text-teal-800 hover:underline whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            Browse all folders
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          {SUBJECT_LAB_FOLDERS.map((folder) => {
            const labCount = getLabsInSubjectFolder(folder.subject).length;
            return (
              <button
                key={folder.subject}
                type="button"
                onClick={() =>
                  onOpenLabFolder ? onOpenLabFolder(folder.subject) : onNavigate('heart-lab')
                }
                className="group p-4 rounded-xl bg-[#F7F8F7] hover:bg-slate-100 border border-slate-200 text-left transition-colors flex flex-col justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <FolderOpen className={`w-5 h-5 ${folder.accentText} shrink-0`} />
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-800 group-hover:translate-x-0.5 transition-all" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {folder.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {folder.topics.length} topics · {labCount} labs
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lesson Curriculum & Objectives Card */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200 p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
              Curriculum Unit Standard
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
              {TEACHER_LESSON_INFO.title}
            </h2>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">
              {TEACHER_LESSON_INFO.curriculumStandard}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 self-start md:self-auto">
            {TEACHER_LESSON_INFO.gradeLevel}
          </span>
        </div>

        {/* 4 Core Objectives */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {TEACHER_LESSON_INFO.learningObjectives.map((obj, oIdx) => (
            <div key={oIdx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-teal-100 text-teal-800 font-bold flex items-center justify-center shrink-0 text-[11px]">
                {oIdx + 1}
              </span>
              <span className="text-slate-700 font-medium leading-relaxed">{obj}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Misconception Diagnostic Panel */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200 p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-amber-500" />
          <h3 className="text-base font-bold text-slate-900">
            Formative Misconception Diagnostics (Automated Teacher Alerts)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TEACHER_LESSON_INFO.commonMisconceptions.map((misc, mIdx) => (
            <div key={mIdx} className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/80 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">
                  {misc.prevalence}
                </span>
                <h4 className="text-sm font-bold text-slate-900 mt-1 leading-snug">
                  "{misc.title}"
                </h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  <span className="font-bold text-slate-800">Pedagogical Remedy:</span> {misc.correction}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Student Roster & Quiz Performance Table */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Student Progress Roster (Sample Demonstration Class)
            </h3>
            <p className="text-xs text-slate-500">
              Showing performance across Virtual Labs and the All Subjects STEM Quiz.
            </p>
          </div>

          {/* Status Filter Buttons */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            {(['All', 'Exceeding', 'On Track', 'Review Needed'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  filterStatus === status
                    ? 'bg-white text-slate-900 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="py-3 px-3">Student Name</th>
                <th className="py-3 px-3">Section</th>
                <th className="py-3 px-3">Lab Progress</th>
                <th className="py-3 px-3">Quiz Score</th>
                <th className="py-3 px-3">Attempts</th>
                <th className="py-3 px-3">Time Spent</th>
                <th className="py-3 px-3">Identified Notes / Misconceptions</th>
                <th className="py-3 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3 font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[11px] font-bold">
                      {student.avatar}
                    </span>
                    {student.name}
                  </td>
                  <td className="py-3 px-3 text-slate-600">{student.grade}</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-100 rounded-full h-1.5">
                        <div
                          className="bg-teal-500 h-1.5 rounded-full"
                          style={{ width: `${student.heartLabCompletion}%` }}
                        />
                      </div>
                      <span className="font-bold text-slate-700">{student.heartLabCompletion}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 font-bold text-slate-900">
                    <span
                      className={`px-2 py-0.5 rounded text-xs ${
                        student.quizScore >= 4
                          ? 'bg-emerald-100 text-emerald-800'
                          : student.quizScore === 3
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {student.quizScore} / {student.quizTotal}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-600">{student.quizAttempts}</td>
                  <td className="py-3 px-3 text-slate-600">{student.timeSpentMinutes} min</td>
                  <td className="py-3 px-3 text-slate-600 max-w-xs">
                    {student.identifiedMisconception ? (
                      <span className="text-amber-700 font-medium bg-amber-50 px-2 py-1 rounded inline-block">
                        ⚠️ {student.identifiedMisconception}
                      </span>
                    ) : (
                      <span className="text-emerald-700">No misconceptions flagged</span>
                    )}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                        student.status === 'Exceeding'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : student.status === 'On Track'
                          ? 'bg-teal-50 text-teal-700 border border-teal-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lesson Guide Modal */}
      {showLessonPlanModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-slate-200">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
                  Curriculum Guide & Worksheet
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                  Lesson Plan: Explore the Human Heart (Grades 7–9)
                </h3>
              </div>
              <button
                onClick={() => setShowLessonPlanModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold p-1 text-sm"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs text-slate-700 leading-relaxed">
              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">Lesson Structure (45 Minutes Total):</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Part 1: Engagement & Orientation (10 mins)</strong> - Have students launch the VEHA Heart Lab and observe resting (72 BPM) versus sprinting (140 BPM) heart rates.</li>
                  <li><strong>Part 2: Guided Journey Walkthrough (15 mins)</strong> - Direct students to step through Steps 1 through 6, tracing how oxygen-depleted blood reaches the lungs and returns oxygen-rich to the aorta.</li>
                  <li><strong>Part 3: Interactive Chamber Inspector & AI Q&A (10 mins)</strong> - Students inspect the left ventricle and ask VehaBot at least one curiosity question.</li>
                  <li><strong>Part 4: Formative Assessment (10 mins)</strong> - Students complete the 5-question multiple-choice quiz and review instant feedback.</li>
                </ul>
              </div>

              <div className="p-3 bg-teal-50 rounded-xl border border-teal-200 text-teal-900">
                <h4 className="font-bold text-sm mb-1">Key Discussion Questions for Teachers:</h4>
                <p>1. "If a person has a leaky mitral valve, why might they feel tired or short of breath during gym class?"</p>
                <p className="mt-1">2. "Why don't the right and left ventricles just mix their blood together like a smoothie?"</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowLessonPlanModal(false)}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
