import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  PlayCircle,
  HelpCircle,
  Bot,
  GraduationCap,
  Eye,
  SlidersHorizontal,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { NavTab, Subject } from '../types';
import { OFFICIAL_CLOUD_LESSONS } from '../data/cloudLessonsCatalog';
import { ALL_TOPIC_LABS } from '../data/allLabsData';
import { ALL_SUBJECTS_QUIZ_QUESTIONS } from '../data/quizData';

import heroStemAtrium from '../assets/images/hero_stem_atrium_1797694961963.jpg';
import subjectBiologyImg from '../assets/images/subject_biology_1797694962055.jpg';
import subjectChemistryImg from '../assets/images/subject_chemistry_1797694961640.jpg';
import subjectPhysicsImg from '../assets/images/subject_physics_1797694963975.jpg';
import subjectMathImg from '../assets/images/subject_mathematics_1797694961724.jpg';
import cloudLibraryBanner from '../assets/images/cloud_library_banner_1797694963572.jpg';

interface LandingPageProps {
  onNavigate: (tab: NavTab) => void;
  onOpenLabTopic: (topicId: string) => void;
  onOpenLessonsBySubject: (subject: Subject) => void;
  onOpenQuizBySubject: (subject: Subject) => void;
}

const LEARNING_SCIENCE_STEPS = [
  {
    number: '01',
    title: 'Visualize First',
    principle: 'Dual Coding Theory',
    description: 'Pair crisp 2D schematics and 3D models with concise explanations so both visual and verbal memory lock in concepts.',
    icon: Eye,
    accent: 'text-emerald-700',
    tint: 'bg-emerald-50 border-emerald-100',
  },
  {
    number: '02',
    title: 'Adjust Variables',
    principle: 'Active Discovery',
    description: 'Slide temperature, pH, voltage, or slope to see cause-and-effect live instead of memorizing static textbook rows.',
    icon: SlidersHorizontal,
    accent: 'text-teal-700',
    tint: 'bg-teal-50 border-teal-100',
  },
  {
    number: '03',
    title: 'Test Your Recall',
    principle: 'Retrieval Practice',
    description: 'Short topic-wise quizzes force active memory recall with instant corrective feedback that doubles retention.',
    icon: CheckCircle2,
    accent: 'text-blue-700',
    tint: 'bg-blue-50 border-blue-100',
  },
  {
    number: '04',
    title: 'Ask & Reinforce',
    principle: 'Elaborative Inquiry',
    description: 'Turn confusion into clarity immediately with structured study notes and an interactive science mentor.',
    icon: Sparkles,
    accent: 'text-amber-700',
    tint: 'bg-amber-50 border-amber-100',
  },
];

const WORKSPACE_MODULES: {
  id: NavTab;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'heart-lab',
    title: '2D & 3D Virtual Labs',
    description: '26 interactive experiments switching smoothly between 2D simulations, realistic 3D models, and sketch mode.',
    icon: FlaskConical,
  },
  {
    id: 'quiz',
    title: 'Topic-Wise Quizzes',
    description: '52 diagnostic questions organized by subject, topic, and difficulty with instant feedback and mastery tracking.',
    icon: HelpCircle,
  },
  {
    id: 'notes',
    title: 'Structured Study Notes',
    description: 'Core concepts, vocabulary memory aids, equations, misconceptions, and flashcards across lab topics.',
    icon: BookOpen,
  },
  {
    id: '3d-videos',
    title: '3D Video Studio',
    description: 'Guided visual walkthroughs paired with real-world analogies to build intuition before exams.',
    icon: PlayCircle,
  },
  {
    id: 'ai-mentor',
    title: 'AI Science Mentor',
    description: 'Ask follow-up questions anytime with read-aloud explanations tailored for Grades 5–9.',
    icon: Bot,
  },
  {
    id: 'teacher',
    title: 'Teacher Insights',
    description: 'Monitor concept readiness, completion benchmarks, and classroom misconceptions at a glance.',
    icon: GraduationCap,
  },
];

export function LandingPage({
  onNavigate,
  onOpenLabTopic,
  onOpenLessonsBySubject,
  onOpenQuizBySubject,
}: LandingPageProps) {
  const subjectCards: {
    id: Subject;
    name: string;
    description: string;
    image: string;
    accentText: string;
    topBorder: string;
    sampleTopics: { id: string; label: string }[];
  }[] = [
    {
      id: 'biology',
      name: 'Bio Science',
      description: 'Heart circulation, chloroplasts, alveoli, cell organelles, DNA replication, energy pyramids, and enzymes.',
      image: subjectBiologyImg,
      accentText: 'text-emerald-700',
      topBorder: 'border-t-emerald-600',
      sampleTopics: [
        { id: 'heart-exploration', label: 'Human Heart' },
        { id: 'bio-ecosystems-energy', label: 'Energy Pyramid' },
        { id: 'bio-enzyme-activity', label: 'Enzyme Kinetics' },
      ],
    },
    {
      id: 'chemistry',
      name: 'Chemistry',
      description: 'pH scale, states of matter, atomic shells, water polarity, ionic vs covalent bonds, and balancing equations.',
      image: subjectChemistryImg,
      accentText: 'text-teal-700',
      topBorder: 'border-t-teal-600',
      sampleTopics: [
        { id: 'acid-base-ph', label: 'Acid-Base pH' },
        { id: 'chem-ionic-covalent-bonds', label: 'Chemical Bonding' },
        { id: 'chem-balancing-equations', label: 'Equation Balancer' },
      ],
    },
    {
      id: 'physics',
      name: 'Physics',
      description: 'Electric circuits, optical refraction, Newton’s laws, planetary orbits, EM waves, simple machines, and sound.',
      image: subjectPhysicsImg,
      accentText: 'text-blue-700',
      topBorder: 'border-t-blue-600',
      sampleTopics: [
        { id: 'electric-circuits', label: 'Circuits' },
        { id: 'phys-simple-machines', label: 'Simple Machines' },
        { id: 'phys-sound-waves', label: 'Sound Waves' },
      ],
    },
    {
      id: 'mathematics',
      name: 'Mathematics',
      description: 'Lab ratios, motion slope graphs, Platonic solids, vectors, linear functions, and probability trees.',
      image: subjectMathImg,
      accentText: 'text-amber-700',
      topBorder: 'border-t-amber-600',
      sampleTopics: [
        { id: 'math-linear-functions', label: 'Linear Functions' },
        { id: 'math-probability-trees', label: 'Probability Trees' },
        { id: 'math-vector-plane', label: 'Vectors' },
      ],
    },
  ];

  const getCounts = (subj: Subject) => ({
    lessons: OFFICIAL_CLOUD_LESSONS.filter((l) => l.subject === subj).length,
    labs: ALL_TOPIC_LABS.filter((l) => l.subject === subj).length,
    quizzes: ALL_SUBJECTS_QUIZ_QUESTIONS.filter((q) => q.subject === subj).length,
  });

  return (
    <div className="bg-[#F7F8F7] text-slate-900">
      {/* Hero Section: Focused Von Restorff CTA + Daylight Lab Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700 mb-4">
              Science-Backed STEM Studio · Grades 5–9
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-bold tracking-[-0.03em] leading-[1.04] text-slate-900 text-balance mb-5">
              See it. Experiment with it. Master it faster.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
              Built around how students actually remember: pair color-coded Bio Science, Chemistry, Physics, and Math lessons with live 2D/3D experiments and instant topic-wise quizzes.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('heart-lab')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-sm font-semibold transition-colors"
              >
                Start an Experiment
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-950 transition-colors"
              >
                Take Topic Quiz ({ALL_SUBJECTS_QUIZ_QUESTIONS.length}Q)
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-200">
              <img
                src={heroStemAtrium}
                alt="Bright daylight STEM laboratory studio with botanical specimens, glass prisms, and study models"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Metric Strip */}
      <section className="border-y border-slate-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-8">
            <div>
              <p className="font-display text-3xl font-bold text-slate-900 tabular-nums">
                {OFFICIAL_CLOUD_LESSONS.length}
              </p>
              <p className="text-sm text-slate-500 mt-0.5">Free cloud STEM lessons</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-slate-900 tabular-nums">
                {ALL_TOPIC_LABS.length}
              </p>
              <p className="text-sm text-slate-500 mt-0.5">Topic-wise 2D & 3D labs</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-slate-900 tabular-nums">
                {ALL_SUBJECTS_QUIZ_QUESTIONS.length}
              </p>
              <p className="text-sm text-slate-500 mt-0.5">Diagnostic quiz questions</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-slate-900 tabular-nums">
                4
              </p>
              <p className="text-sm text-slate-500 mt-0.5">Color-coded disciplines</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Subject Spatial Contiguity Showcase: Lesson + Lab + Quiz side-by-side */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 mb-2">
              Semantic Color Encoding
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Pick your subject path
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-teal-800 transition-colors"
          >
            Browse all {OFFICIAL_CLOUD_LESSONS.length} lessons
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjectCards.map((subject) => {
            const counts = getCounts(subject.id);
            return (
              <article
                key={subject.id}
                className={`group bg-white border border-slate-200 border-t-4 ${subject.topBorder} rounded-2xl overflow-hidden flex flex-col hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200`}
              >
                <button
                  type="button"
                  onClick={() => onOpenLabTopic(subject.sampleTopics[0].id)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 block text-left"
                >
                  <img
                    src={subject.image}
                    alt={`${subject.name} laboratory visual`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {subject.name}
                    </h3>
                    <span className={`text-xs font-semibold tabular-nums ${subject.accentText}`}>
                      {counts.labs} labs · {counts.quizzes}Q
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {subject.description}
                  </p>

                  {/* Quick Topic Experiment Launchers */}
                  <div className="space-y-1.5 mb-5 flex-1">
                    {subject.sampleTopics.map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => onOpenLabTopic(topic.id)}
                        className="w-full flex items-center justify-between text-xs font-medium text-slate-700 hover:text-slate-950 py-1.5 border-b border-slate-100 last:border-b-0 transition-colors"
                      >
                        <span>{topic.label}</span>
                        <ArrowUpRight className={`w-3.5 h-3.5 ${subject.accentText}`} />
                      </button>
                    ))}
                  </div>

                  {/* Direct 3-Way Contiguity Actions */}
                  <div className="grid grid-cols-3 gap-1.5 pt-3 border-t border-slate-100 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => onOpenLessonsBySubject(subject.id)}
                      className="py-1.5 rounded-lg text-center text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      Lessons
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLabTopic(subject.sampleTopics[0].id)}
                      className={`py-1.5 rounded-lg text-center ${subject.accentText} hover:bg-slate-50 transition-colors`}
                    >
                      Labs
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenQuizBySubject(subject.id)}
                      className="py-1.5 rounded-lg text-center text-slate-900 hover:bg-slate-100 transition-colors"
                    >
                      Quiz
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Cognitive Learning Cycle Band (Why This Works Scientifically) */}
      <section className="bg-slate-900 text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-400 mb-2">
              Designed Around Learning Science
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Four proven steps that help students actually remember
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEARNING_SCIENCE_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="p-6 rounded-2xl bg-slate-800/70 border border-slate-700/80 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs font-medium text-teal-400">
                      {step.number}
                    </span>
                    <Icon className="w-5 h-5 text-slate-300" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs font-medium text-teal-300/90 mb-3">
                    {step.principle}
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cloud Library Editorial Band */}
      <section className="bg-white border-b border-slate-200/80 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700 mb-2">
                Free Cloud Access
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-4">
                Read free anywhere. Sync notes across devices.
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                All {OFFICIAL_CLOUD_LESSONS.length} official STEM lessons are open without a paywall. Sign in with Google anytime to bookmark lessons, save personal notes, track progress, or publish new free lessons for classmates.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors"
                >
                  Open Cloud Library
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('notes')}
                  className="text-sm font-semibold text-slate-700 hover:text-teal-800"
                >
                  View Study Notes
                </button>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={cloudLibraryBanner}
                  alt="Students studying open STEM lessons on laptop and tablet in a sunlit modern room"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Connected Workspace Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 mb-2">
            Complete Learning Toolkit
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            Everything connected in one calm studio
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORKSPACE_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="group text-left flex items-start gap-4 p-5 rounded-xl border border-slate-200 bg-white hover:border-teal-400 transition-colors"
              >
                <span className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-teal-700 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-1 flex items-center gap-1">
                    {mod.title}
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-teal-700 transition-colors" />
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
