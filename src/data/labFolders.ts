import { Subject } from '../types';
import { ALL_TOPIC_LABS, LabTopicData } from './allLabsData';

import subjectBiologyImg from '../assets/images/subject_biology_1797694962055.jpg';
import subjectChemistryImg from '../assets/images/subject_chemistry_1797694961640.jpg';
import subjectPhysicsImg from '../assets/images/subject_physics_1797694963975.jpg';
import subjectMathImg from '../assets/images/subject_mathematics_1797694961724.jpg';

export interface LabTopicFolder {
  id: string;
  label: string;
  description: string;
  labIds: string[];
}

export interface SubjectLabFolder {
  subject: Subject;
  name: string;
  summary: string;
  gradeRange: string;
  coverImage: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  accentSolid: string;
  topics: LabTopicFolder[];
}

export const SUBJECT_LAB_FOLDERS: SubjectLabFolder[] = [
  {
    subject: 'biology',
    name: 'Biology',
    summary: 'Body systems, cell organelles, genetics, enzymes, and ecosystem energy flow.',
    gradeRange: 'Grades 5–9',
    coverImage: subjectBiologyImg,
    accentText: 'text-emerald-700',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200',
    accentSolid: 'bg-emerald-700',
    topics: [
      {
        id: 'bio-body-systems',
        label: 'Human Body Systems',
        description: 'Circulation, heart valves, lung airways, and alveolar gas exchange.',
        labIds: ['heart-exploration', 'respiratory-gas-exchange'],
      },
      {
        id: 'bio-cells-energy',
        label: 'Cells & Photosynthesis',
        description: 'Organelle structure and solar-powered glucose synthesis inside chloroplasts.',
        labIds: ['cell-organelles', 'plant-photosynthesis'],
      },
      {
        id: 'bio-genetics-enzymes',
        label: 'Genetics & Enzymes',
        description: 'DNA double-helix base pairing and temperature-sensitive enzyme catalysis.',
        labIds: ['bio-dna-helix', 'bio-enzyme-activity'],
      },
      {
        id: 'bio-ecosystems',
        label: 'Ecosystems & Energy Flow',
        description: 'Food webs, trophic levels, and the 10% energy transfer pyramid.',
        labIds: ['bio-ecosystems-energy'],
      },
    ],
  },
  {
    subject: 'chemistry',
    name: 'Chemistry',
    summary: 'States of matter, atomic shells, bonding, pH reactions, and chemical stoichiometry.',
    gradeRange: 'Grades 5–9',
    coverImage: subjectChemistryImg,
    accentText: 'text-teal-700',
    accentBg: 'bg-teal-50',
    accentBorder: 'border-teal-200',
    accentSolid: 'bg-teal-700',
    topics: [
      {
        id: 'chem-matter-atoms',
        label: 'Matter & Atomic Structure',
        description: 'Particle motion across phases and electron shells in the periodic table.',
        labIds: ['states-of-matter', 'periodic-table-intro'],
      },
      {
        id: 'chem-bonding-polarity',
        label: 'Bonding & Molecular Polarity',
        description: 'Hydrogen bonding in water and ionic vs. covalent electron interactions.',
        labIds: ['chem-water-molecule', 'chem-ionic-covalent-bonds'],
      },
      {
        id: 'chem-reactions-ratios',
        label: 'Reactions & Stoichiometry',
        description: 'pH indicators, balancing equations, and 2:1 molecular mole ratios.',
        labIds: ['acid-base-ph', 'chem-balancing-equations', 'math-ratios-chemistry'],
      },
    ],
  },
  {
    subject: 'physics',
    name: 'Physics',
    summary: 'Forces, motion graphs, simple machines, orbits, circuits, optics, and waves.',
    gradeRange: 'Grades 5–9',
    coverImage: subjectPhysicsImg,
    accentText: 'text-blue-700',
    accentBg: 'bg-blue-50',
    accentBorder: 'border-blue-200',
    accentSolid: 'bg-blue-700',
    topics: [
      {
        id: 'phys-mechanics',
        label: 'Forces, Motion & Machines',
        description: 'Newton’s laws, distance-time graphs, inclined planes, and planetary orbits.',
        labIds: [
          'forces-newtons-laws',
          'math-motion-graphs',
          'phys-simple-machines',
          'phys-solar-system',
        ],
      },
      {
        id: 'phys-electricity',
        label: 'Electricity & Circuits',
        description: 'DC power sources, switches, resistance, and Ohm’s Law on a breadboard.',
        labIds: ['electric-circuits'],
      },
      {
        id: 'phys-waves-optics',
        label: 'Light, Sound & Waves',
        description: 'Refraction through prisms, the electromagnetic spectrum, and sound frequency.',
        labIds: ['light-optics-refraction', 'phys-em-wave', 'phys-sound-waves'],
      },
    ],
  },
  {
    subject: 'mathematics',
    name: 'Mathematics',
    summary: '3D geometry nets, coordinate vectors, linear equations, and probability trees.',
    gradeRange: 'Grades 6–9',
    coverImage: subjectMathImg,
    accentText: 'text-amber-700',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-200',
    accentSolid: 'bg-amber-700',
    topics: [
      {
        id: 'math-geometry-vectors',
        label: 'Geometry & Vectors',
        description: 'Platonic solids, foldable 2D nets, Euler’s formula, and resultant vectors.',
        labIds: ['math-platonic-solids', 'math-vector-plane'],
      },
      {
        id: 'math-algebra-probability',
        label: 'Functions & Probability',
        description: 'Slope-intercept linear graphs and multi-stage compound probability trees.',
        labIds: ['math-linear-functions', 'math-probability-trees'],
      },
    ],
  },
];

const LAB_BY_ID = new Map<string, LabTopicData>(
  ALL_TOPIC_LABS.map((lab) => [lab.id, lab])
);

export function getLabById(labId: string): LabTopicData | undefined {
  return LAB_BY_ID.get(labId);
}

export function getSubjectFolder(subject: Subject): SubjectLabFolder {
  return (
    SUBJECT_LAB_FOLDERS.find((f) => f.subject === subject) || SUBJECT_LAB_FOLDERS[0]
  );
}

export function getSubjectLabIds(subject: Subject): string[] {
  const folder = getSubjectFolder(subject);
  return folder.topics.flatMap((t) => t.labIds);
}

export function getLabsInSubjectFolder(subject: Subject): LabTopicData[] {
  return getSubjectLabIds(subject)
    .map((id) => LAB_BY_ID.get(id))
    .filter((lab): lab is LabTopicData => Boolean(lab));
}

export function getLabsInTopicFolder(topic: LabTopicFolder): LabTopicData[] {
  return topic.labIds
    .map((id) => LAB_BY_ID.get(id))
    .filter((lab): lab is LabTopicData => Boolean(lab));
}

export function getFolderContextForLab(labId: string): {
  subjectFolder: SubjectLabFolder;
  topicFolder: LabTopicFolder;
  lab: LabTopicData;
} | null {
  const lab = LAB_BY_ID.get(labId);
  if (!lab) return null;

  for (const subjectFolder of SUBJECT_LAB_FOLDERS) {
    for (const topicFolder of subjectFolder.topics) {
      if (topicFolder.labIds.includes(labId)) {
        return { subjectFolder, topicFolder, lab };
      }
    }
  }

  return null;
}

export function labSupports3D(lab: LabTopicData): boolean {
  return lab.supports3D !== false && Boolean(lab.modelType);
}

export function labFormatLabel(lab: LabTopicData): string {
  const has3D = labSupports3D(lab);
  const has2D = lab.supports2D !== false;
  if (has3D && has2D) return '3D & 2D';
  if (has3D) return '3D Model';
  return '2D Interactive';
}

export function matchesGradeFilter(grade: string, filter: 'all' | '5-6' | '7-8' | '8-9'): boolean {
  if (filter === 'all') return true;
  const nums = grade.match(/\d+/g)?.map(Number) || [];
  if (nums.length === 0) return true;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  if (filter === '5-6') return min <= 6;
  if (filter === '7-8') return min <= 8 && max >= 7;
  if (filter === '8-9') return max >= 8;
  return true;
}
