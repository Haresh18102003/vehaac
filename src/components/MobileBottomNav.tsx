import React from 'react';
import { Home, BookOpen, FlaskConical, HelpCircle, Bot } from 'lucide-react';
import { NavTab } from '../types';

interface MobileBottomNavProps {
  currentTab: NavTab;
  onNavigate: (tab: NavTab) => void;
}

const ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'dashboard', label: 'Lessons', icon: BookOpen },
  { id: 'heart-lab', label: 'Labs', icon: FlaskConical },
  { id: 'quiz', label: 'Quiz', icon: HelpCircle },
  { id: 'ai-mentor', label: 'Mentor', icon: Bot },
];

export function MobileBottomNav({ currentTab, onNavigate }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-5">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.id === 'heart-lab'
              ? currentTab === 'heart-lab' || currentTab === 'virtual-labs'
              : currentTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 py-1 transition-colors ${
                active ? 'text-teal-700' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[11px] font-medium leading-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
