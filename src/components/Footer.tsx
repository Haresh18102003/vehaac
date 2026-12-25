import React from 'react';
import { Atom } from 'lucide-react';
import { NavTab } from '../types';

interface FooterProps {
  onNavigate: (tab: NavTab) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 mb-4 focus:outline-none"
            >
              <span className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center">
                <Atom className="w-4.5 h-4.5" />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                VEHA
              </span>
            </button>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Virtual Experimental Hub for Academics. Free cloud STEM lessons, interactive 2D and 3D science labs, comprehensive study notes, and guided practice for Grades 5–9.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Free Cloud Lessons
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('heart-lab')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  2D & 3D Virtual Labs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('3d-videos')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  3D Video Studio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('notes')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Study Notes
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
              Practice & Teaching
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('quiz')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  All-Subjects STEM Quiz
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ai-mentor')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  AI Science Mentor
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('teacher')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Teacher Insights
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} VEHA · Free Open STEM Access</span>
          <span>Biology · Chemistry · Physics · Mathematics</span>
        </div>
      </div>
    </footer>
  );
}
