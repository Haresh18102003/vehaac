import { StudentRecord } from '../types';

export const SAMPLE_STUDENTS: StudentRecord[] = [
  {
    id: 's-101',
    name: 'Priya Sharma',
    avatar: 'PS',
    grade: 'Grade 8-B',
    heartLabCompletion: 100,
    quizScore: 5,
    quizTotal: 5,
    quizAttempts: 1,
    timeSpentMinutes: 22,
    lastActive: 'Today, 10:14 AM',
    status: 'Exceeding'
  },
  {
    id: 's-102',
    name: 'Liam Chen',
    avatar: 'LC',
    grade: 'Grade 8-B',
    heartLabCompletion: 100,
    quizScore: 4,
    quizTotal: 5,
    quizAttempts: 2,
    timeSpentMinutes: 19,
    lastActive: 'Today, 9:45 AM',
    identifiedMisconception: 'Initially confused pulmonary artery with pulmonary vein direction.',
    status: 'On Track'
  },
  {
    id: 's-103',
    name: 'Sofia Rodriguez',
    avatar: 'SR',
    grade: 'Grade 8-B',
    heartLabCompletion: 80,
    quizScore: 4,
    quizTotal: 5,
    quizAttempts: 1,
    timeSpentMinutes: 16,
    lastActive: 'Yesterday, 3:20 PM',
    status: 'On Track'
  },
  {
    id: 's-104',
    name: 'Lucas Kim',
    avatar: 'LK',
    grade: 'Grade 8-B',
    heartLabCompletion: 45,
    quizScore: 2,
    quizTotal: 5,
    quizAttempts: 1,
    timeSpentMinutes: 11,
    lastActive: '2 days ago',
    identifiedMisconception: 'Believed human blood is physically blue inside systemic veins.',
    status: 'Review Needed'
  },
  {
    id: 's-105',
    name: 'Amina Al-Mansoor',
    avatar: 'AA',
    grade: 'Grade 8-B',
    heartLabCompletion: 100,
    quizScore: 5,
    quizTotal: 5,
    quizAttempts: 1,
    timeSpentMinutes: 24,
    lastActive: 'Today, 11:02 AM',
    status: 'Exceeding'
  },
  {
    id: 's-106',
    name: 'Marcus Johnson',
    avatar: 'MJ',
    grade: 'Grade 8-B',
    heartLabCompletion: 70,
    quizScore: 3,
    quizTotal: 5,
    quizAttempts: 2,
    timeSpentMinutes: 15,
    lastActive: 'Yesterday, 1:15 PM',
    identifiedMisconception: 'Unclear on why left ventricle myocardium is thicker than the right.',
    status: 'Review Needed'
  },
  {
    id: 's-107',
    name: 'Chloe Dubois',
    avatar: 'CD',
    grade: 'Grade 8-B',
    heartLabCompletion: 90,
    quizScore: 5,
    quizTotal: 5,
    quizAttempts: 1,
    timeSpentMinutes: 21,
    lastActive: 'Today, 8:30 AM',
    status: 'Exceeding'
  },
  {
    id: 's-108',
    name: 'Ethan Patel',
    avatar: 'EP',
    grade: 'Grade 8-B',
    heartLabCompletion: 85,
    quizScore: 4,
    quizTotal: 5,
    quizAttempts: 1,
    timeSpentMinutes: 18,
    lastActive: 'Yesterday, 4:10 PM',
    status: 'On Track'
  }
];

export const TEACHER_LESSON_INFO = {
  title: 'Explore the Human Heart: The Double-Pump Engine',
  unit: 'Unit 3: Human Body Systems & Organ Dynamics',
  gradeLevel: 'Grades 7–9',
  curriculumStandard: 'NGSS MS-LS1-3: Use argument supported by evidence for how the body is a system of interacting subsystems composed of groups of cells.',
  learningObjectives: [
    'Identify and differentiate the anatomical structure and function of the four heart chambers (Right Atrium, Right Ventricle, Left Atrium, Left Ventricle).',
    'Trace the sequential dual-circulation pathway of deoxygenated and oxygenated blood through heart chambers, valves, and pulmonary/systemic circuits.',
    'Explain the physiological necessity of structural differences, notably the significantly thicker muscular wall of the left ventricle for systemic arterial pressure.',
    'Describe how one-way heart valves (tricuspid, bicuspid/mitral, semilunar) prevent backflow and establish the cardiac cycle.'
  ],
  commonMisconceptions: [
    {
      title: 'Deoxygenated Blood is Blue inside the Body',
      prevalence: '38% of students initially hold this belief',
      correction: 'Human blood is always red. Oxygen-rich blood is bright scarlet; deoxygenated blood is dark burgundy. Veins appear bluish through subcutaneous tissue due to skin optical scattering, and diagrams use blue only as a visual contrast aid.'
    },
    {
      title: 'Arteries Always Carry Oxygenated Blood',
      prevalence: '42% misconception rate before lab module',
      correction: 'Arteries are defined by flow direction: they carry blood AWAY from the heart. The Pulmonary Artery carries deoxygenated blood away from the right ventricle to the lungs.'
    },
    {
      title: 'The Heart Has Equal Muscular Thickness on Both Sides',
      prevalence: '25% of students assume symmetry',
      correction: 'The left ventricle myocardium is 3 to 4 times thicker (~10-15 mm vs ~4-5 mm) because systemic circulation requires 120 mmHg pressure vs 25 mmHg for the lungs.'
    }
  ]
};
