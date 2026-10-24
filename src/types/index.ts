export type NavTab = 'home' | 'dashboard' | 'heart-lab' | 'ai-mentor' | 'quiz' | 'teacher';

export type Subject = 'biology' | 'chemistry' | 'physics' | 'mathematics';

export type GradeLevel = 5 | 6 | 7 | 8 | 9;

export interface Lesson {
  id: string;
  title: string;
  subject: Subject;
  grade: GradeLevel | string;
  durationMinutes: number;
  description: string;
  thumbnailIcon: string;
  isInteractiveLab: boolean;
  progressPercentage: number;
  status: 'not_started' | 'in_progress' | 'completed';
  tags: string[];
}

export interface HeartPart {
  id: string;
  name: string;
  scientificName?: string;
  category: 'chamber' | 'vessel' | 'valve' | 'septum';
  bloodType: 'deoxygenated' | 'oxygenated' | 'mixed';
  oxygenPercentage: string;
  wallThickness: string;
  primaryRole: string;
  howItWorks: string;
  connectsWith: string[];
  funFact: string;
  analogy: string;
}

export interface JourneyStep {
  step: number;
  title: string;
  highlightPartId: string;
  bloodStatus: 'deoxygenated' | 'oxygenated';
  heading: string;
  summary: string;
  actionDetails: string;
  keyTakeaway: string;
}

export interface QuizOption {
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
  conceptCategory: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
}

export interface StudentRecord {
  id: string;
  name: string;
  avatar: string;
  grade: string;
  heartLabCompletion: number;
  quizScore: number;
  quizTotal: number;
  quizAttempts: number;
  timeSpentMinutes: number;
  lastActive: string;
  identifiedMisconception?: string;
  status: 'Exceeding' | 'On Track' | 'Review Needed';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  source?: 'gemini-3.8-flash' | 'pedagogical-knowledge-base';
  isDemo?: boolean;
}
