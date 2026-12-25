import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  LogOut,
  BookOpen,
  PlayCircle,
  GraduationCap,
  Atom,
  Loader2,
} from 'lucide-react';
import { NavTab } from '../types';
import { useFirebase } from '../contexts/FirebaseContext';

interface NavbarProps {
  currentTab: NavTab;
  onNavigate: (tab: NavTab) => void;
}

const PRIMARY_LINKS: { id: NavTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'dashboard', label: 'Lessons' },
  { id: 'heart-lab', label: 'Labs' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'ai-mentor', label: 'AI Mentor' },
];

export function Navbar({ currentTab, onNavigate }: NavbarProps) {
  const { user, isSigningIn, signInWithGoogle, signOutUser, isAdmin } = useFirebase();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isNavActive = (id: NavTab) => {
    if (id === 'heart-lab') {
      return currentTab === 'heart-lab' || currentTab === 'virtual-labs';
    }
    return currentTab === id;
  };

  const handleSelect = (tab: NavTab) => {
    onNavigate(tab);
    setMobileOpen(false);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F8F7]/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-2.5 shrink-0 focus:outline-none group"
        >
          <span className="w-8 h-8 rounded-lg bg-slate-900 text-teal-400 flex items-center justify-center transition-colors group-hover:bg-teal-700 group-hover:text-white">
            <Atom className="w-4.5 h-4.5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
            VEHA
          </span>
        </button>

        {/* Zone 2: Clean Desktop Navigation (5 single-line items) */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {PRIMARY_LINKS.map((link) => {
            const active = isNavActive(link.id);
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSelect(link.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'text-slate-900'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-teal-700" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action / Account */}
        <div className="hidden md:flex items-center gap-3 shrink-0" ref={dropdownRef}>
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2 py-1.5 pl-1.5 pr-3 rounded-lg border border-slate-200 bg-white hover:border-slate-300 text-sm font-medium text-slate-800 transition-colors whitespace-nowrap"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Account'}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-md object-cover bg-slate-100"
                  />
                ) : (
                  <span className="w-6 h-6 rounded-md bg-teal-700 text-white text-xs font-semibold flex items-center justify-center">
                    {(user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="max-w-[110px] truncate">
                  {user.displayName?.split(' ')[0] || 'Account'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50">
                  <div className="px-3.5 py-2 border-b border-slate-100">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {user.displayName || 'Learner'}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {isAdmin ? 'Curriculum Admin' : 'Free Cloud Account'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelect('notes')}
                    className="w-full px-3.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                  >
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    Study Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelect('3d-videos')}
                    className="w-full px-3.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                  >
                    <PlayCircle className="w-4 h-4 text-slate-400" />
                    3D Video Studio
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelect('teacher')}
                    className="w-full px-3.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                  >
                    <GraduationCap className="w-4 h-4 text-slate-400" />
                    Teacher View
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      signOutUser();
                    }}
                    className="w-full px-3.5 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2.5"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={signInWithGoogle}
              disabled={isSigningIn}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-sm font-medium transition-colors whitespace-nowrap disabled:opacity-60"
            >
              {isSigningIn && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              Sign in
            </button>
          )}
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-200/70 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          {PRIMARY_LINKS.map((link) => {
            const active = isNavActive(link.id);
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSelect(link.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-teal-50 text-teal-800'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            );
          })}

          <div className="pt-2 mt-2 border-t border-slate-100 space-y-1">
            <button
              type="button"
              onClick={() => handleSelect('notes')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                currentTab === 'notes' ? 'bg-teal-50 text-teal-800' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              Study Notes
            </button>
            <button
              type="button"
              onClick={() => handleSelect('3d-videos')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                currentTab === '3d-videos' ? 'bg-teal-50 text-teal-800' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              3D Video Studio
            </button>
            <button
              type="button"
              onClick={() => handleSelect('teacher')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                currentTab === 'teacher' ? 'bg-teal-50 text-teal-800' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              Teacher View
            </button>
          </div>

          <div className="pt-3 mt-2 border-t border-slate-100">
            {user ? (
              <div className="flex items-center justify-between px-3 py-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {user.displayName || 'Learner'}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {isAdmin ? 'Curriculum Admin' : 'Free Cloud Account'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    signOutUser();
                  }}
                  className="text-sm font-medium text-rose-600 hover:text-rose-700"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  signInWithGoogle();
                }}
                disabled={isSigningIn}
                className="w-full py-2.5 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-sm font-medium transition-colors"
              >
                {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
