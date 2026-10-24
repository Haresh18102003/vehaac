import React from 'react';
import { NavTab } from '../types';
import { 
  Heart, 
  FlaskConical, 
  Atom, 
  Calculator, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Users, 
  Play, 
  Compass, 
  BookOpen, 
  ShieldCheck, 
  Zap,
  Flame,
  Activity
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (tab: NavTab) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-teal-950 text-white pt-12 pb-20 px-4 sm:px-6 lg:px-8 border-b border-teal-500/20">
        {/* Subtle decorative glow circles */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 text-center">
          {/* Tagline / Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 text-xs sm:text-sm font-bold tracking-wide mb-6">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span>VEHA – Virtual Experimental Hub for Academics</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Learn by <span className="bg-gradient-to-r from-teal-300 via-cyan-400 to-emerald-300 bg-clip-text text-transparent">Exploring</span>.
          </h1>

          {/* Subtitle / Mission */}
          <p className="mt-5 text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Making practical, hands-on STEM education accessible to students in <span className="text-white font-semibold">Grades 5–9</span> through interactive virtual science experiments, dynamic anatomical simulations, and friendly AI-assisted tutoring.
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="px-7 py-3.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-base rounded-xl shadow-lg hover:shadow-teal-500/25 transition-all flex items-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
            >
              Start Learning Now <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('heart-lab')}
              className="px-6 py-3.5 bg-slate-800/90 hover:bg-slate-700 text-white font-bold text-base rounded-xl border border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
              Explore Human Heart Lab (Grades 7–9)
            </button>
            <button
              onClick={() => onNavigate('teacher')}
              className="px-5 py-3.5 bg-transparent hover:bg-slate-800 text-slate-300 hover:text-white font-semibold text-sm rounded-xl border border-slate-700/80 transition-all flex items-center gap-1.5"
            >
              <Users className="w-4 h-4 text-teal-400" />
              Teacher View
            </button>
          </div>

          {/* Quick Pillar Bullets */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <span className="text-teal-400 font-extrabold text-lg block">Grades 5–9</span>
              <span className="text-xs text-slate-300">Curriculum-aligned STEM modules</span>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <span className="text-cyan-400 font-extrabold text-lg block">Interactive 2D</span>
              <span className="text-xs text-slate-300">Active simulations & blood flow</span>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <span className="text-emerald-400 font-extrabold text-lg block">AI Mentor</span>
              <span className="text-xs text-slate-300">Socratic Q&A with real analogies</span>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <span className="text-amber-400 font-extrabold text-lg block">Instant Feedback</span>
              <span className="text-xs text-slate-300">Self-paced quizzes & explanations</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Laboratory Module Showcase */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200">
                  Featured Interactive Laboratory
                </span>
                <span className="text-xs font-semibold text-slate-500">Grades 7–9 Life Science</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                Explore the Human Heart: The Double-Pump Engine
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                Step inside the human circulatory system. Click and inspect the four chambers—Right Atrium, Right Ventricle, Left Atrium, and Left Ventricle—and follow the journey of blood from the vena cava through the lungs and out the mighty aorta!
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-800 block">4 Anatomical Chambers</span>
                  <span className="text-slate-500">Labeled cross-section & muscle wall thickness</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-800 block">Dual Circulation</span>
                  <span className="text-slate-500">Deoxygenated (blue) vs Oxygenated (red) paths</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-800 block">Pulse Simulation</span>
                  <span className="text-slate-500">Adjust BPM from 50 to 160 with synthesized audio</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-800 block">Formative Quiz</span>
                  <span className="text-slate-500">5 multiple-choice questions with mistake breakdowns</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('heart-lab')}
                  className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white" />
                  Launch Heart Lab
                </button>
                <button
                  onClick={() => onNavigate('quiz')}
                  className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-xl border border-slate-300 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  Take Heart Quiz
                </button>
              </div>
            </div>

            {/* Visual Teaser */}
            <div className="w-full lg:w-96 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-900 to-teal-950 rounded-2xl text-center text-white border border-teal-500/30 shadow-inner">
              <div className="w-24 h-24 rounded-full bg-rose-500/20 border-2 border-rose-400 flex items-center justify-center mb-3 animate-pulse">
                <Heart className="w-12 h-12 text-rose-500 fill-rose-500" />
              </div>
              <h3 className="font-bold text-base text-white">Interactive 2D Heart Cross-Section</h3>
              <p className="text-xs text-slate-300 mt-1 max-w-xs">
                Clickable pins, animated blood flow arrows, valve check mechanisms, and real-time audio heartbeat.
              </p>
              <span className="mt-3 px-3 py-1 rounded-full text-[11px] font-bold bg-teal-500/20 text-teal-300 border border-teal-400/30">
                Ready to Explore
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Interactive Subject Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-700 border border-teal-200">
              VEHA Curriculum Library
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-3">
              Explore STEM Subjects for Grades 5–9
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl mx-auto">
              Interactive modules designed to bridge the gap between classroom textbooks and practical lab experiments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Subject 1: Biology */}
            <div
              onClick={() => onNavigate('dashboard')}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
                  <Heart className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Biology & Life Science
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Circulatory system, heart chambers, plant photosynthesis, cell organelles, and human respiration.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                <span>4 Modules • Active Lab</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Subject 2: Chemistry */}
            <div
              onClick={() => onNavigate('dashboard')}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-purple-500 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
                  <FlaskConical className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
                  Chemistry & Matter
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Acids and bases pH scale, states of matter, atomic shells, and periodic table element classification.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-purple-700">
                <span>3 Modules • pH Simulator</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Subject 3: Physics */}
            <div
              onClick={() => onNavigate('dashboard')}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-amber-500 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-4 group-hover:scale-110 transition-transform">
                  <Atom className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                  Physics & Energy
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Electric circuits, series vs parallel breadboards, light optics and ray refraction, and Newton's laws.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-700">
                <span>3 Modules • Circuit Builder</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Subject 4: Mathematics */}
            <div
              onClick={() => onNavigate('dashboard')}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-sky-500 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 mb-4 group-hover:scale-110 transition-transform">
                  <Calculator className="w-6 h-6 text-sky-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                  Applied Mathematics
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Proportions in laboratory solutions, distance-time velocity curves, and scientific data graphing.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-sky-700">
                <span>2 Modules • Interactive Graphs</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
