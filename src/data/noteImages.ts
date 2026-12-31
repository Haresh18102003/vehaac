// Topic-matched illustration assets for Study Notes.
// Client-side only (Vite resolves /src/assets/images/* URLs). Do not import from server.ts.

import noteRespiratoryLungs from '../assets/images/note_respiratory_lungs_1798733729449.jpg';
import noteHumanHeart from '../assets/images/note_human_heart_1798733733432.jpg';
import noteChloroplastCell from '../assets/images/note_chloroplast_cell_1798733729486.jpg';
import noteDnaHelix from '../assets/images/note_dna_helix_1798733730985.jpg';
import noteChemistryPhAtoms from '../assets/images/note_chemistry_ph_atoms_1798733731748.jpg';
import notePhysicsOpticsCircuits from '../assets/images/note_physics_optics_circuits_1798733730868.jpg';

import subjectBiology from '../assets/images/subject_biology_1797694962055.jpg';
import subjectChemistry from '../assets/images/subject_chemistry_1797694961640.jpg';
import subjectPhysics from '../assets/images/subject_physics_1797694963975.jpg';
import subjectMathematics from '../assets/images/subject_mathematics_1797694961724.jpg';

export interface NoteImageAsset {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export const NOTE_IMAGES: Record<string, NoteImageAsset> = {
  // Biology (5)
  'heart-exploration': {
    src: noteHumanHeart,
    alt: 'Anatomical cutaway illustration of the four-chamber human heart showing valves, ventricles, aorta, and pulmonary vessels',
    caption: 'Four-chamber heart cutaway: oxygenated (red) and deoxygenated (blue) pathways',
    objectPosition: 'center center',
  },
  'plant-photosynthesis': {
    src: noteChloroplastCell,
    alt: 'Scientific cutaway illustration of a plant chloroplast with stacked green thylakoid grana inside the stroma',
    caption: 'Chloroplast ultrastructure: thylakoid grana stacks and light-capturing stroma',
    objectPosition: 'center center',
  },
  'respiratory-gas-exchange': {
    src: noteRespiratoryLungs,
    alt: 'Anatomical front view of human lungs with three right lobes, two left lobes, cartilage-ringed trachea, bronchial cutaway, and diaphragm dome',
    caption: 'Human lungs anatomy: right 3 lobes, left 2 lobes with cardiac notch, bronchi & diaphragm',
    objectPosition: 'center 35%',
  },
  'cell-organelles': {
    src: subjectBiology,
    alt: 'Microscopic laboratory view representing eukaryotic cell organelles and biological structures',
    caption: 'Cellular biology study reference: membrane-bound organelle systems',
    objectPosition: 'center center',
  },
  'bio-dna-helix': {
    src: noteDnaHelix,
    alt: '3D scientific illustration of a DNA double helix with sugar-phosphate strands and color-coded base pair rungs',
    caption: 'DNA double helix: antiparallel strands linked by complementary base pairs',
    objectPosition: 'center center',
  },

  // Chemistry (5)
  'acid-base-ph': {
    src: noteChemistryPhAtoms,
    alt: 'Five glass Erlenmeyer flasks displaying pH indicator colors from acidic red through neutral green to basic violet',
    caption: 'Universal pH indicator spectrum from strongly acidic (red) to alkaline (violet)',
    objectPosition: 'center 60%',
  },
  'states-of-matter': {
    src: subjectChemistry,
    alt: 'Laboratory glassware and molecular structures illustrating states of matter and phase transitions',
    caption: 'Kinetic molecular behavior across solid, liquid, and gas phases',
    objectPosition: 'center center',
  },
  'periodic-table-intro': {
    src: noteChemistryPhAtoms,
    alt: 'Borosilicate chemistry flasks with translucent molecular and atomic lattice geometry in the background',
    caption: 'Atomic architecture, electron shells, and chemical reactivity trends',
    objectPosition: 'center 30%',
  },
  'chem-water-molecule': {
    src: subjectChemistry,
    alt: 'Chemical glassware and molecular models illustrating polar covalent bonding and hydrogen bonds in water',
    caption: 'Polar covalent bonds and intermolecular hydrogen-bond networks',
    objectPosition: 'center center',
  },
  'math-ratios-chemistry': {
    src: noteChemistryPhAtoms,
    alt: 'Measured laboratory flasks lined up showing proportional chemical solutions and molar ratios',
    caption: 'Stoichiometric ratios and balanced solution concentrations',
    objectPosition: 'center 65%',
  },

  // Physics (6)
  'electric-circuits': {
    src: notePhysicsOpticsCircuits,
    alt: 'Copper induction coil and glowing filament light bulb mounted on a clean physics laboratory bench',
    caption: 'Direct current circuit setup with copper coil load and resistive filament',
    objectPosition: '28% center',
  },
  'light-optics-refraction': {
    src: notePhysicsOpticsCircuits,
    alt: 'Triangular glass prism refracting a crisp white light beam into a continuous rainbow spectrum on an optical bench',
    caption: 'Dispersion and Snell’s law refraction through an optical glass prism',
    objectPosition: '70% 55%',
  },
  'forces-newtons-laws': {
    src: subjectPhysics,
    alt: 'Precision physics laboratory apparatus illustrating classical mechanics, motion, and applied forces',
    caption: 'Classical mechanics study reference: net forces, acceleration, and momentum',
    objectPosition: 'center center',
  },
  'phys-solar-system': {
    src: subjectPhysics,
    alt: 'Scientific physics illustration representing orbital motion and gravitational dynamics',
    caption: 'Gravitational attraction and planetary orbital trajectories',
    objectPosition: 'center center',
  },
  'phys-em-wave': {
    src: notePhysicsOpticsCircuits,
    alt: 'Visible light spectrum refracting through a glass prism beside electromagnetic coil apparatus',
    caption: 'Electromagnetic waves: visible spectrum dispersion and induction fields',
    objectPosition: '60% 50%',
  },
  'math-motion-graphs': {
    src: subjectMathematics,
    alt: 'Geometric coordinate planes and precision instruments illustrating motion slopes and rate graphs',
    caption: 'Position-time and velocity-time slope relationships',
    objectPosition: 'center center',
  },

  // Mathematics (2)
  'math-platonic-solids': {
    src: subjectMathematics,
    alt: 'Clean studio arrangement of geometric polyhedra and precision mathematical tools',
    caption: 'Regular Platonic solids demonstrating Euler’s relation V − E + F = 2',
    objectPosition: 'center center',
  },
  'math-vector-plane': {
    src: subjectMathematics,
    alt: 'Mathematical coordinate grid and geometric solids illustrating 3D vectors and spatial axes',
    caption: 'Three-dimensional coordinate vectors, magnitudes, and projections',
    objectPosition: 'center center',
  },
};

export function getNoteImage(noteId: string, subject: string): NoteImageAsset {
  if (NOTE_IMAGES[noteId]) return NOTE_IMAGES[noteId];
  switch (subject) {
    case 'biology':
      return {
        src: subjectBiology,
        alt: 'Biology study reference illustration',
        caption: 'Biology reference visual',
      };
    case 'chemistry':
      return {
        src: subjectChemistry,
        alt: 'Chemistry study reference illustration',
        caption: 'Chemistry reference visual',
      };
    case 'physics':
      return {
        src: subjectPhysics,
        alt: 'Physics study reference illustration',
        caption: 'Physics reference visual',
      };
    default:
      return {
        src: subjectMathematics,
        alt: 'Mathematics study reference illustration',
        caption: 'Mathematics reference visual',
      };
  }
}
