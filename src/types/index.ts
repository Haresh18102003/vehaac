export type NavTab = 'home' | 'dashboard' | 'heart-lab' | 'virtual-labs' | '3d-videos' | 'notes' | 'ai-mentor' | 'quiz' | 'teacher';

export type Subject = 'biology' | 'chemistry' | 'physics' | 'mathematics';

export type GradeLevel = 5 | 6 | 7 | 8 | 9;

export interface NoteVocabulary {
  term: string;
  definition: string;
  memoryAid?: string;
}

export interface NoteCoreConcept {
  title: string;
  explanation: string;
  bulletPoints?: string[];
}

export interface NoteMisconception {
  myth: string;
  scientificReality: string;
  whyItMatters: string;
}

export interface NoteFlashcard {
  question: string;
  answer: string;
  hint?: string;
}

export interface TopicNote {
  id: string;
  title: string;
  shortTitle: string;
  subject: Subject;
  grade: string;
  curriculumStandard: string;
  readTimeMinutes: number;
  badge: string;
  summary: string;
  coreConcepts: NoteCoreConcept[];
  vocabulary: NoteVocabulary[];
  equationsAndLaws?: {
    name: string;
    formula?: string;
    explanation: string;
  }[];
  realWorldAnalogies: {
    title: string;
    description: string;
  }[];
  commonMisconceptions: NoteMisconception[];
  examTips: string[];
  flashcards: NoteFlashcard[];
  relatedLabId?: string;
  relatedVideoId?: string;
}

export type Model3DType = 
  | 'heart-3d' 
  | 'chloroplast-3d'
  | 'respiratory-lungs-3d'
  | 'cell-organelles-3d'
  | 'acid-base-ph-3d'
  | 'states-of-matter-3d'
  | 'bohr-atom' 
  | 'electric-circuit-3d'
  | 'optics-refraction-3d'
  | 'newtons-cradle-3d'
  | 'chemical-ratios-3d'
  | 'motion-graphs-3d'
  | 'dna-helix' 
  | 'water-molecule' 
  | 'solar-system' 
  | 'em-wave' 
  | 'platonic-solids' 
  | 'vector-plane'
  | 'energy-pyramid-3d'
  | 'inclined-plane-3d';

export interface NarrationCue {
  timeSeconds: number;
  text: string;
}

export interface Subject3DVideo {
  id: string;
  title: string;
  subject: Subject;
  grade: string;
  duration: string;
  durationSeconds: number;
  modelType: Model3DType;
  description: string;
  topics: string[];
  keyTakeaway: string;
  realWorldAnalogy: string;
  narrationScript: NarrationCue[];
  suggestedAIQuestion: string;
}

export interface Lesson {
  id: string;
  title: string;
  subject: Subject;
  grade: GradeLevel | string;
  durationMinutes: number;
  description: string;
  thumbnailIcon: string;
  isInteractiveLab: boolean;
  model3DId?: string;
  model3DType?: Model3DType;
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
  subject: Subject;
  topicId?: string;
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
  source?: 'gemini-helium' | 'pedagogical-knowledge-base';
  isDemo?: boolean;
  isError?: boolean;
}

export type LessonDifficulty = 'Foundation' | 'Intermediate' | 'Advanced';

export interface CloudLesson {
  id: string;
  title: string;
  subject: Subject;
  grade: string;
  difficulty: LessonDifficulty;
  durationMinutes: number;
  summary: string;
  contentMarkdown: string;
  objectives: string[];
  keyPoints: string[];
  tags: string[];
  relatedLabId?: string;
  relatedVideoId?: string;
  authorId: string;
  authorName: string;
  isOfficial: boolean;
  isPublished: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CloudLessonSeed {
  id: string;
  title: string;
  subject: Subject;
  grade: string;
  difficulty: LessonDifficulty;
  durationMinutes: number;
  summary: string;
  contentMarkdown: string;
  objectives: string[];
  keyPoints: string[];
  tags: string[];
  relatedLabId?: string;
  relatedVideoId?: string;
}

export interface CloudLessonInput {
  title: string;
  subject: Subject;
  grade: string;
  difficulty: LessonDifficulty;
  durationMinutes: number;
  summary: string;
  contentMarkdown: string;
  objectives: string[];
  keyPoints: string[];
  tags: string[];
  relatedLabId?: string;
  relatedVideoId?: string;
}

export interface UserLessonProgress {
  userId: string;
  lessonId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  progressPercentage: number;
  bookmarked: boolean;
  personalNote?: string;
  updatedAt?: unknown;
}

