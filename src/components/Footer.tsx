import React from 'react';
import { NavTab } from '../types';
import { Heart, Sparkles, BookOpen, Users, CheckCircle2, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: NavTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand & Mission */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300">
                <Heart className="w-4 h-4 text-teal-400 fill-rose-600 animate-pulse" />
              </div>
              <span className="font-extrabold text-white text-base tracking-tight">
                VEHA
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded border border-teal-400/30">
                Grades 5–9
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-md">
              <strong className="text-slate-200">Virtual Experimental Hub for Academics.</strong> Our mission is to make practical, inquiry-based STEM education accessible to every middle-school learner worldwide through interactive labs, 2D/3D simulations, and AI-assisted tutoring.
            </p>
            <div className="mt-4 flex items-center gap-2 text-[11px] text-teal-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Safe for Classrooms • No Data Harvesting • Ad-Free</span>
            </div>
          </div>

          {/* Quick Modules */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              STEM Laboratories
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('heart-lab')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Explore the Human Heart (Active Lab)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Acids & Bases pH Scale
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Series & Parallel Circuits
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Plant Photosynthesis Engine
                </button>
              </li>
            </ul>
          </div>

          {/* Platform Sections */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Platform Features
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Student Course Hub
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('ai-mentor')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  VehaBot AI Mentor (Socratic Q&A)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('quiz')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Formative Heart Quiz
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('teacher')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Teacher Insights & Standards
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} VEHA – Virtual Experimental Hub for Academics. "Learn by Exploring".</p>
          <div className="flex items-center gap-4">
            <span>Next Generation Science Standards (NGSS MS-LS1-3)</span>
            <span>Middle School STEM Curriculum</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
