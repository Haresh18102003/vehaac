import { Subject, Model3DType } from '../types';

export interface LabStep {
  step: number;
  title: string;
  heading: string;
  summary: string;
  mechanics: string;
  keyTakeaway: string;
}

export interface LabComponentItem {
  id: string;
  name: string;
  category: string;
  role: string;
  mechanism: string;
  funFact: string;
}

export interface LabChallengeItem {
  prompt: string;
  targetId: string;
  hint: string;
}

export interface LabTopicData {
  id: string;
  title: string;
  shortTitle: string;
  subject: Subject;
  grade: string;
  modelType?: Model3DType;
  supports3D?: boolean;
  supports2D?: boolean;
  defaultView?: 'shaded' | 'diagram2d';
  description: string;
  badge: string;
  curriculumStandard: string;
  controls: {
    sliderLabel?: string;
    sliderMin?: number;
    sliderMax?: number;
    sliderStep?: number;
    sliderUnit?: string;
    sliderDefault?: number;
    toggleLabel?: string;
    toggleDefault?: boolean;
    secondarySliderLabel?: string;
    secondarySliderMin?: number;
    secondarySliderMax?: number;
    secondarySliderUnit?: string;
    secondarySliderDefault?: number;
  };
  steps: LabStep[];
  components: LabComponentItem[];
  challenges: LabChallengeItem[];
}

export const ALL_TOPIC_LABS: LabTopicData[] = [
  // ==========================================
  // 1. BIOLOGY: HUMAN HEART LAB
  // ==========================================
  {
    id: 'heart-exploration',
    title: 'Explore the Human Heart: The Double-Pump Engine',
    shortTitle: 'Human Heart Lab',
    subject: 'biology',
    grade: 'Grades 7–9',
    modelType: 'heart-3d',
    badge: 'Anatomy & Circulation',
    curriculumStandard: 'NGSS MS-LS1-3: Body Systems Interacting',
    description: 'Investigate the four muscular chambers, one-way valves, and dual circulation loops that pump blood through the body and lungs.',
    controls: {
      sliderLabel: 'Simulated Pulse (BPM)',
      sliderMin: 50,
      sliderMax: 160,
      sliderStep: 5,
      sliderUnit: 'BPM',
      sliderDefault: 72,
      toggleLabel: 'Blood Flow Particles',
      toggleDefault: true,
      secondarySliderLabel: 'Systolic Pressure',
      secondarySliderMin: 80,
      secondarySliderMax: 160,
      secondarySliderUnit: 'mmHg',
      secondarySliderDefault: 120,
    },
    steps: [
      {
        step: 1,
        title: 'Vena Cava to Right Atrium',
        heading: 'Intake of Oxygen-Poor Blood',
        summary: 'Deoxygenated blood returning from tissues enters through the superior and inferior vena cava into the right atrium.',
        mechanics: 'The right atrium gently dilates to receive low-pressure venous return.',
        keyTakeaway: 'The right side of the heart exclusively handles oxygen-depleted blood.'
      },
      {
        step: 2,
        title: 'Tricuspid Valve to Right Ventricle',
        heading: 'Chamber Filling & Valve Closure',
        summary: 'Blood squeezes downward across the tricuspid valve into the right ventricle.',
        mechanics: 'The tricuspid valve snaps shut when the ventricle contracts to prevent backflow.',
        keyTakeaway: 'Heart valves are one-way hydraulic check valves.'
      },
      {
        step: 3,
        title: 'Pulmonary Artery to Lungs',
        heading: 'Gas Exchange Route',
        summary: 'The right ventricle pumps blood past the pulmonary valve into the pulmonary artery heading to both lungs.',
        mechanics: 'In lung capillaries, carbon dioxide is offloaded and fresh oxygen binds to hemoglobin.',
        keyTakeaway: 'The pulmonary artery is the only adult artery carrying oxygen-poor blood.'
      },
      {
        step: 4,
        title: 'Pulmonary Veins to Left Atrium',
        heading: 'Oxygen-Rich Blood Arrival',
        summary: 'Fresh bright scarlet blood returns through four pulmonary veins into the left atrium.',
        mechanics: 'The left atrium acts as a receiving lounge for freshly reoxygenated blood.',
        keyTakeaway: 'Pulmonary veins are the only adult veins carrying oxygenated blood.'
      },
      {
        step: 5,
        title: 'Left Ventricle to Aorta',
        heading: 'High-Pressure Systemic Ejection',
        summary: 'The thick left ventricle powerfully contracts, ejecting blood past the aortic valve into the aorta.',
        mechanics: 'Generates ~120 mmHg systolic pressure to supply the entire body from head to toes.',
        keyTakeaway: 'The left ventricle myocardium is 3–4x thicker than the right ventricle.'
      }
    ],
    components: [
      { id: 'c-ra', name: 'Right Atrium', category: 'Chamber', role: 'Receives deoxygenated venous return', mechanism: 'Low pressure intake (~4 mmHg)', funFact: 'Houses the SA node (natural cardiac pacemaker).' },
      { id: 'c-rv', name: 'Right Ventricle', category: 'Chamber', role: 'Pumps blood to the lungs', mechanism: 'Moderate pressure ejection (~25 mmHg)', funFact: 'Has crescent-shaped muscle walls.' },
      { id: 'c-la', name: 'Left Atrium', category: 'Chamber', role: 'Receives oxygenated blood from lungs', mechanism: 'Fills left ventricle across mitral valve', funFact: 'Has 4 incoming pulmonary veins.' },
      { id: 'c-lv', name: 'Left Ventricle', category: 'Chamber', role: 'Systemic powerhouse pump', mechanism: 'High pressure contraction (~120 mmHg)', funFact: 'Exerts enough pressure to squirt liquid 30 feet high!' },
      { id: 'c-ao', name: 'Aorta', category: 'Vessel', role: 'Master systemic distribution trunk', mechanism: 'Elastic recoil maintains continuous flow', funFact: 'Approximately 2.5 cm (1 inch) in diameter in adults.' }
    ],
    challenges: [
      { prompt: 'Find the chamber with the thickest muscle wall that pumps blood to the whole body!', targetId: 'c-lv', hint: 'Look at the lower right chamber with heavy myocardium.' },
      { prompt: 'Which chamber first receives oxygen-depleted blood from the vena cava?', targetId: 'c-ra', hint: 'Look at the upper blue-colored receiving chamber.' }
    ]
  },

  // ==========================================
  // 2. BIOLOGY: CHLOROPLAST & PHOTOSYNTHESIS
  // ==========================================
  {
    id: 'plant-photosynthesis',
    title: 'Photosynthesis & Chloroplast Energy Factory',
    shortTitle: 'Chloroplast Lab',
    subject: 'biology',
    grade: 'Grades 6–7',
    modelType: 'chloroplast-3d',
    badge: 'Solar Energy Synthesis',
    curriculumStandard: 'NGSS MS-LS1-6: Photosynthesis Matter & Energy',
    description: 'Explore the 3D chloroplast organelle, thylakoid grana stacks, chlorophyll light absorption, and glucose synthesis.',
    controls: {
      sliderLabel: 'Sunlight Intensity',
      sliderMin: 0,
      sliderMax: 100,
      sliderStep: 5,
      sliderUnit: '% Flux',
      sliderDefault: 75,
      toggleLabel: 'CO₂ Injection',
      toggleDefault: true,
      secondarySliderLabel: 'Chlorophyll Density',
      secondarySliderMin: 20,
      secondarySliderMax: 100,
      secondarySliderUnit: '%',
      secondarySliderDefault: 80,
    },
    steps: [
      {
        step: 1,
        title: 'Photon Absorption',
        heading: 'Capturing Solar Wavelengths',
        summary: 'Incoming light photons strike chlorophyll pigments embedded inside the thylakoid disc membranes.',
        mechanics: 'Chlorophyll primarily absorbs blue and red wavelengths while reflecting green light.',
        keyTakeaway: 'Plants appear green because chlorophyll bounces green photons into our eyes.'
      },
      {
        step: 2,
        title: 'Photolysis of Water',
        heading: 'Splitting H₂O Molecules',
        summary: 'Enzymes split water molecules (2H₂O) into protons, electrons, and oxygen gas.',
        mechanics: 'The released electrons replenish Photosystem II reaction centers.',
        keyTakeaway: 'The oxygen you breathe today originated as water molecules split inside chloroplasts.'
      },
      {
        step: 3,
        title: 'ATP & NADPH Generation',
        heading: 'Electron Transport Chain',
        summary: 'Energized electrons cascade through membrane proteins, pumping protons to drive ATP synthase.',
        mechanics: 'Converts radiant light energy into portable chemical energy carriers.',
        keyTakeaway: 'Thylakoid membranes act like miniature biological solar batteries.'
      },
      {
        step: 4,
        title: 'The Calvin Cycle',
        heading: 'Carbon Fixation in the Stroma',
        summary: 'In the surrounding fluid stroma, Rubisco fixes carbon dioxide gas into organic sugar precursors.',
        mechanics: 'ATP and NADPH are consumed to synthesize G3P, forming stable glucose (C₆H₁₂O₆).',
        keyTakeaway: 'Plants literally build their physical solid mass out of thin air (carbon dioxide).'
      }
    ],
    components: [
      { id: 'c-thylakoid', name: 'Thylakoid Discs', category: 'Membrane', role: 'Houses chlorophyll for light reactions', mechanism: 'Electron transport and proton gradient', funFact: 'Arranged in stacks called grana to maximize surface area.' },
      { id: 'c-stroma', name: 'Stroma Fluid', category: 'Matrix', role: 'Site of the Calvin cycle (sugar synthesis)', mechanism: 'Contains enzymes and dissolved CO2', funFact: 'Analogous to mitochondrial cytoplasm.' },
      { id: 'c-envelope', name: 'Double Membrane', category: 'Envelope', role: 'Encloses organelle and regulates transport', mechanism: 'Lipid bilayer with selective porins', funFact: 'Evidence that chloroplasts were once free-living ancient cyanobacteria (Endosymbiosis).' }
    ],
    challenges: [
      { prompt: 'Find the coin-like stacks where chlorophyll captures sunlight photons!', targetId: 'c-thylakoid', hint: 'Look for the green disc piles called grana.' }
    ]
  },

  // ==========================================
  // 3. BIOLOGY: RESPIRATORY SYSTEM & ALVEOLI
  // ==========================================
  {
    id: 'respiratory-gas-exchange',
    title: 'The Human Respiratory System & Alveoli',
    shortTitle: 'Respiratory Lab',
    subject: 'biology',
    grade: 'Grades 7–9',
    modelType: 'respiratory-lungs-3d',
    badge: 'Gas Exchange Physiology',
    curriculumStandard: 'NGSS MS-LS1-3: Organ System Mechanics',
    description: 'Inspect the 3D airway tree from the cartilage-ringed trachea down through primary bronchi into expanding lungs and microscopic alveolar sacs with pulsating capillaries.',
    controls: {
      sliderLabel: 'Breathing Rate',
      sliderMin: 10,
      sliderMax: 45,
      sliderStep: 1,
      sliderUnit: 'bpm',
      sliderDefault: 16,
      toggleLabel: 'Capillary Flow',
      toggleDefault: true,
      secondarySliderLabel: 'Tidal Air Volume',
      secondarySliderMin: 300,
      secondarySliderMax: 1000,
      secondarySliderUnit: 'mL',
      secondarySliderDefault: 500,
    },
    steps: [
      {
        step: 1,
        title: 'Tracheal Conduction',
        heading: 'Airflow through Reinforced Airway',
        summary: 'Inhaled air is filtered, warmed, and humidified as it passes down the trachea.',
        mechanics: 'C-shaped hyaline cartilage rings hold the trachea open against negative thoracic pressure.',
        keyTakeaway: 'The airway is structurally reinforced so it never collapses when you inhale.'
      },
      {
        step: 2,
        title: 'Bronchial Branching',
        heading: 'Dichotomous Subdivision',
        summary: 'Air splits into left and right primary bronchi, dividing 23 times into bronchioles.',
        mechanics: 'Smooth muscle in bronchiolar walls controls airway diameter and air distribution.',
        keyTakeaway: 'The branching structure resembles an inverted botanical tree.'
      },
      {
        step: 3,
        title: 'Alveolar Expansion',
        heading: 'Microscopic Gas Exchange Sacs',
        summary: 'Air enters 300 million tiny elastic spherical alveoli wrapped in capillary networks.',
        mechanics: 'Pulmonary surfactant lowers surface tension, preventing alveoli from collapsing upon exhalation.',
        keyTakeaway: 'Total alveolar surface area equals about 70 square meters (half a tennis court!).'
      },
      {
        step: 4,
        title: 'Capillary Diffusion',
        heading: 'Rapid Gas Exchange',
        summary: 'Oxygen diffuses across the ultra-thin 0.5-micron barrier into red blood cells, while CO2 diffuses out.',
        mechanics: 'Driven purely by passive partial pressure gradients between air and blood.',
        keyTakeaway: 'Gas exchange takes only 0.25 seconds as blood traverses each capillary.'
      }
    ],
    components: [
      { id: 'c-trachea', name: 'Trachea', category: 'Airway', role: 'Primary windpipe conductor', mechanism: 'Cartilage rings + ciliated mucus escalator', funFact: 'About 10–12 cm long in adult humans.' },
      { id: 'c-lungs', name: 'Lung Lobes', category: 'Organ', role: 'Spongy elastic respiratory parenchyma', mechanism: 'Right lung has 3 lobes; left lung has 2 lobes (to fit heart)', funFact: 'Healthy human lungs actually float on water!' },
      { id: 'c-alveoli', name: 'Alveolar Cluster', category: 'Functional Unit', role: 'Microscopic site of blood gas exchange', mechanism: 'Surfactant-coated single-cell-thick sacs', funFact: 'You have roughly 300 to 500 million alveoli.' }
    ],
    challenges: [
      { prompt: 'Locate the tiny clustered air sacs where blood picks up oxygen!', targetId: 'c-alveoli', hint: 'Look at the magnified sphere cluster wrapped in red and blue capillaries.' }
    ]
  },

  // ==========================================
  // 4. BIOLOGY: CELL ORGANELLES
  // ==========================================
  {
    id: 'cell-organelles',
    title: 'Inside the Animal & Plant Cell: Organelle Roles',
    shortTitle: 'Cell Organelles Lab',
    subject: 'biology',
    grade: 'Grades 5–6',
    modelType: 'cell-organelles-3d',
    badge: 'Cytology & Organelle Roles',
    curriculumStandard: 'NGSS MS-LS1-2: Cell Structure & Function',
    description: 'Explore a cross-section of a living eukaryotic animal cell with central nucleus, nucleolus, folded endoplasmic reticulum, mitochondria, and Golgi body.',
    controls: {
      sliderLabel: 'Magnification',
      sliderMin: 1000,
      sliderMax: 50000,
      sliderStep: 1000,
      sliderUnit: 'x',
      sliderDefault: 15000,
      toggleLabel: 'Organelle Labels',
      toggleDefault: true,
      secondarySliderLabel: 'Cell Metabolism',
      secondarySliderMin: 10,
      secondarySliderMax: 100,
      secondarySliderUnit: '%',
      secondarySliderDefault: 70,
    },
    steps: [
      {
        step: 1,
        title: 'The Protective Membrane',
        heading: 'Selectively Permeable Barrier',
        summary: 'A phospholipid bilayer embedded with receptor proteins encloses the cytoplasm.',
        mechanics: 'Regulates ionic concentrations and protects the internal biochemical machinery.',
        keyTakeaway: 'The cell membrane is fluid and dynamic, not a rigid brick wall.'
      },
      {
        step: 2,
        title: 'The Nuclear Command Center',
        heading: 'DNA Storage & Transcription',
        summary: 'The double-membraned nucleus safeguards chromatin strands containing the genetic code.',
        mechanics: 'Nuclear pores regulate the export of mRNA transcripts synthesized in the nucleolus.',
        keyTakeaway: 'The nucleus acts as the master blueprint vault of the cell.'
      },
      {
        step: 3,
        title: 'Mitochondrial Power Generation',
        heading: 'Cellular Respiration & ATP',
        summary: 'Bean-shaped mitochondria break down glucose to generate adenosine triphosphate (ATP).',
        mechanics: 'The inner membrane is folded into cristae to maximize the surface area for ATP synthase.',
        keyTakeaway: 'Mitochondria are the powerhouses of the cell.'
      },
      {
        step: 4,
        title: 'Endoplasmic Reticulum & Golgi',
        heading: 'Protein Assembly & Delivery',
        summary: 'Rough ER ribosomes assemble proteins; the Golgi apparatus folds and tags them into vesicles.',
        mechanics: 'Vesicles fuse with the outer membrane to secrete hormones and enzymes outside the cell.',
        keyTakeaway: 'Acts like the factory assembly line and shipping postal center.'
      }
    ],
    components: [
      { id: 'c-nucleus', name: 'Nucleus', category: 'Organelle', role: 'Houses genome and directs cell activities', mechanism: 'Enclosed by nuclear envelope with pores', funFact: 'Holds over 2 meters of DNA packed into 46 chromosomes!' },
      { id: 'c-mito', name: 'Mitochondrion', category: 'Organelle', role: 'Produces ATP through cellular respiration', mechanism: 'Double membrane with cristae folds', funFact: 'Has its own independent circular DNA inherited from your mother!' },
      { id: 'c-er', name: 'Endoplasmic Reticulum', category: 'Organelle', role: 'Synthesizes proteins and lipids', mechanism: 'Network of folded membranous tubules', funFact: 'Rough ER is studded with thousands of ribosomes.' }
    ],
    challenges: [
      { prompt: 'Identify the energy powerhouse organelle that produces cellular ATP!', targetId: 'c-mito', hint: 'Look for the bean-shaped red capsule with folded cristae.' }
    ]
  },

  // ==========================================
  // 5. CHEMISTRY: ACIDS, BASES & PH SCALE
  // ==========================================
  {
    id: 'acid-base-ph',
    title: 'Acids, Bases & the Universal pH Indicator',
    shortTitle: 'Acid-Base pH Lab',
    subject: 'chemistry',
    grade: 'Grades 7–8',
    modelType: 'acid-base-ph-3d',
    badge: 'Chemical Reactions & pH',
    curriculumStandard: 'NGSS MS-PS1-2: Chemical Properties & Reactions',
    description: 'Mix acids and bases inside a 3D Erlenmeyer flask on a laboratory magnetic stirrer, watching dynamic liquid color shifts across the pH 1 to 14 spectrum.',
    controls: {
      sliderLabel: 'Solution pH Value',
      sliderMin: 1.0,
      sliderMax: 14.0,
      sliderStep: 0.5,
      sliderUnit: 'pH',
      sliderDefault: 7.0,
      toggleLabel: 'Magnetic Stirrer',
      toggleDefault: true,
      secondarySliderLabel: 'Reagent Volume',
      secondarySliderMin: 10,
      secondarySliderMax: 200,
      secondarySliderUnit: 'mL',
      secondarySliderDefault: 100,
    },
    steps: [
      {
        step: 1,
        title: 'The Acidic Domain (pH 1–6)',
        heading: 'Excess Hydronium Ions (H₃O⁺)',
        summary: 'Acidic solutions donate hydrogen protons. Universal indicator turns fiery red to orange.',
        mechanics: 'Common examples: stomach gastric acid (pH 1.5), lemon juice (pH 2.2), vinegar (pH 3.0).',
        keyTakeaway: 'Acids taste sour and have high concentrations of free hydrogen protons.'
      },
      {
        step: 2,
        title: 'Neutral Equilibrium (pH 7)',
        heading: 'Equal Ion Balance',
        summary: 'At pH 7, hydronium [H₃O⁺] equals hydroxide [OH⁻] at 10⁻⁷ M, rendering indicator emerald green.',
        mechanics: 'Pure distilled water and neutral saline solutions sit precisely at this balance point.',
        keyTakeaway: 'Neutral solutions have neither acidic nor alkaline dominance.'
      },
      {
        step: 3,
        title: 'The Alkaline Domain (pH 8–14)',
        heading: 'Excess Hydroxide Ions (OH⁻)',
        summary: 'Basic solutions accept protons. Universal indicator shifts through cyan, cobalt blue, to deep purple.',
        mechanics: 'Common examples: baking soda (pH 8.5), soapy water (pH 10), bleach/drain cleaner (pH 13).',
        keyTakeaway: 'Bases feel slippery to the touch and neutralize acids.'
      },
      {
        step: 4,
        title: 'Neutralization Reaction',
        heading: 'Acid + Base → Salt + Water',
        summary: 'Combining HCl with NaOH causes H⁺ and OH⁻ to recombine into harmless neutral H₂O and dissolved NaCl.',
        mechanics: 'Produces exothermic heat and releases gas bubbles if carbonates are involved.',
        keyTakeaway: 'Antacid tablets use neutralization to soothe stomach heartburn acid.'
      }
    ],
    components: [
      { id: 'c-flask', name: 'Erlenmeyer Flask', category: 'Glassware', role: 'Conical reaction vessel', mechanism: 'Narrow neck prevents splashing during swirling', funFact: 'Invented in 1860 by German chemist Emil Erlenmeyer.' },
      { id: 'c-indicator', name: 'Universal Indicator', category: 'Reagent', role: 'Continuous color-changing pH dye', mechanism: 'Blend of thymol blue, methyl red, bromothymol blue, phenolphthalein', funFact: 'Can detect pH across the entire 1 to 14 logarithmic scale.' },
      { id: 'c-stirrer', name: 'Magnetic Stirrer', category: 'Equipment', role: 'Homogenizes reaction mixture without hands', mechanism: 'Rotating magnetic field spins Teflon-coated bar', funFact: 'Spins up to 1,500 revolutions per minute!' }
    ],
    challenges: [
      { prompt: 'Set the slider to neutral pH 7 where hydronium equals hydroxide!', targetId: 'c-indicator', hint: 'The liquid will glow emerald green.' }
    ]
  },

  // ==========================================
  // 6. CHEMISTRY: STATES OF MATTER
  // ==========================================
  {
    id: 'states-of-matter',
    title: 'States of Matter: Solid, Liquid, Gas & Plasma',
    shortTitle: 'States of Matter Lab',
    subject: 'chemistry',
    grade: 'Grades 5–6',
    modelType: 'states-of-matter-3d',
    badge: 'Phase Changes & Thermal Kinetics',
    curriculumStandard: 'NGSS MS-PS1-4: Thermal Energy & Particle Motion',
    description: 'Control thermal heat inside a transparent 3D container, observing molecules transition from rigid vibrating Solid lattice to fluid Liquid to bouncing Gas particles.',
    controls: {
      sliderLabel: 'Chamber Temperature',
      sliderMin: -50,
      sliderMax: 150,
      sliderStep: 5,
      sliderUnit: '°C',
      sliderDefault: 20,
      toggleLabel: 'Bunsen Flame',
      toggleDefault: true,
      secondarySliderLabel: 'Pressure',
      secondarySliderMin: 0.5,
      secondarySliderMax: 3.0,
      secondarySliderUnit: 'atm',
      secondarySliderDefault: 1.0,
    },
    steps: [
      {
        step: 1,
        title: 'Solid Phase (< 0°C)',
        heading: 'Rigid Crystalline Lattice',
        summary: 'Molecules have minimal kinetic energy and are locked in place, merely vibrating around fixed coordinates.',
        mechanics: 'Has definite shape and definite volume. Intermolecular bonds hold rigid.',
        keyTakeaway: 'Solids maintain their geometric structure regardless of container shape.'
      },
      {
        step: 2,
        title: 'Melting Transition (0°C)',
        heading: 'Latent Heat of Fusion',
        summary: 'Heat breaks rigid crystalline bonds without raising temperature until phase change is complete.',
        mechanics: 'Thermal energy overcomes the lattice holding forces.',
        keyTakeaway: 'Temperature remains flat at 0°C while ice absorbs latent melting heat.'
      },
      {
        step: 3,
        title: 'Liquid Phase (0°C – 100°C)',
        heading: 'Fluid Molecular Sliding',
        summary: 'Molecules remain in close contact but possess enough kinetic energy to slide and tumble over each other.',
        mechanics: 'Has definite volume but takes the shape of its container bottom.',
        keyTakeaway: 'Liquids can flow because molecules can slide past their neighbors.'
      },
      {
        step: 4,
        title: 'Gaseous Phase (> 100°C)',
        heading: 'High-Velocity Free Trajectories',
        summary: 'Thermal kinetic energy completely overcomes intermolecular attraction; particles bounce across the whole volume.',
        mechanics: 'Has neither definite shape nor volume; expands to fill any container completely.',
        keyTakeaway: 'Gas pressure results from trillions of molecular collisions against container walls.'
      }
    ],
    components: [
      { id: 'c-molecules', name: 'Water Molecules', category: 'Particles', role: 'Demonstrate kinetic motion states', mechanism: 'Vibration in solid, translation in liquid, free flight in gas', funFact: 'At room temperature, air molecules fly at 500 meters per second!' },
      { id: 'c-burner', name: 'Thermal Source', category: 'Heating', role: 'Transfers thermal energy into the system', mechanism: 'Increases average molecular velocity ($v_{rms}$)', funFact: 'Temperature is directly proportional to average particle kinetic energy.' }
    ],
    challenges: [
      { prompt: 'Increase temperature past 100°C to turn the liquid into high-speed bouncing gas!', targetId: 'c-molecules', hint: 'Slide temperature to the far right.' }
    ]
  },

  // ==========================================
  // 7. CHEMISTRY: ATOMIC STRUCTURE & PERIODIC TABLE
  // ==========================================
  {
    id: 'periodic-table-intro',
    title: 'Decoding the Periodic Table: Atoms & Groups',
    shortTitle: 'Bohr Atom Lab',
    subject: 'chemistry',
    grade: 'Grades 8–9',
    modelType: 'bohr-atom',
    badge: 'Atomic Shells & Quantum Orbitals',
    curriculumStandard: 'NGSS MS-PS1-1: Atomic Composition of Matter',
    description: 'Inspect 3D atomic structures with central protons/neutrons and orbiting electrons in discrete K, L, M quantum shells.',
    controls: {
      sliderLabel: 'Atomic Number (Z)',
      sliderMin: 1,
      sliderMax: 11,
      sliderStep: 1,
      sliderUnit: 'protons',
      sliderDefault: 6,
      toggleLabel: 'Orbital Paths',
      toggleDefault: true,
      secondarySliderLabel: 'Electron Orbit Speed',
      secondarySliderMin: 0.5,
      secondarySliderMax: 3.0,
      secondarySliderUnit: 'x',
      secondarySliderDefault: 1.0,
    },
    steps: [
      {
        step: 1,
        title: 'The Dense Atomic Nucleus',
        heading: 'Protons & Neutrons at the Core',
        summary: 'Over 99.9% of the atom’s total mass resides in a central cluster roughly 100,000 times smaller than the atom.',
        mechanics: 'Positive protons and neutral neutrons are held together by the Strong Nuclear Force.',
        keyTakeaway: 'The number of protons (Atomic Number Z) defines which chemical element the atom is.'
      },
      {
        step: 2,
        title: 'The K-Shell (n = 1)',
        heading: 'Innermost Energy Level',
        summary: 'The innermost shell holds a maximum of 2 electrons bound tightly by electrostatic attraction.',
        mechanics: 'Has the lowest potential energy and closest orbital radius to the positive core.',
        keyTakeaway: 'Hydrogen has 1 electron here; Helium has a full stable duo of 2 electrons.'
      },
      {
        step: 3,
        title: 'The L-Shell (n = 2)',
        heading: 'Valence Octet Level',
        summary: 'The second shell can hold up to 8 electrons, determining how the atom bonds with others.',
        mechanics: 'Carbon has 4 valence electrons, allowing it to form 4 covalent bonds in tetrahedral geometry.',
        keyTakeaway: 'Valence electrons in the outermost shell govern all chemical reactivity.'
      }
    ],
    components: [
      { id: 'c-nucleus', name: 'Nucleus', category: 'Core', role: 'Holds positive protons and neutral neutrons', mechanism: 'Bound by the strong nuclear force', funFact: 'If the nucleus was a basketball, electrons would orbit 3 kilometers away!' },
      { id: 'c-electrons', name: 'Electrons', category: 'Leptons', role: 'Form negative outer orbital cloud', mechanism: 'Revolve in quantized shells with zero decay', funFact: 'Electrons exhibit both wave and particle duality.' }
    ],
    challenges: [
      { prompt: 'Select Carbon (Z=6) to see 6 central protons with 2 inner and 4 outer valence electrons!', targetId: 'c-nucleus', hint: 'Adjust Atomic Number to 6.' }
    ]
  },

  // ==========================================
  // 8. PHYSICS: ELECTRIC CIRCUITS
  // ==========================================
  {
    id: 'electric-circuits',
    title: 'Building Electric Circuits: Series vs Parallel',
    shortTitle: 'Circuit Breadboard Lab',
    subject: 'physics',
    grade: 'Grades 6–8',
    modelType: 'electric-circuit-3d',
    badge: 'Electricity & Ohm’s Law',
    curriculumStandard: 'NGSS MS-PS3-3: Energy Transfer & Electrical Work',
    description: 'Snap batteries, knife switches, and glowing lightbulbs onto a 3D electronic breadboard to visualize flowing electron currents.',
    controls: {
      sliderLabel: 'Battery Voltage',
      sliderMin: 1.5,
      sliderMax: 12.0,
      sliderStep: 1.5,
      sliderUnit: 'V',
      sliderDefault: 6.0,
      toggleLabel: 'Knife Switch',
      toggleDefault: true,
      secondarySliderLabel: 'Filament Resistance',
      secondarySliderMin: 5,
      secondarySliderMax: 50,
      secondarySliderUnit: 'Ω',
      secondarySliderDefault: 15,
    },
    steps: [
      {
        step: 1,
        title: 'DC Power Source (Battery)',
        heading: 'Electromotive Force & Potential Difference',
        summary: 'Chemical redox reactions inside the battery push electrons out the negative cathode.',
        mechanics: 'Creates an electric field that propagates along copper wires at near the speed of light.',
        keyTakeaway: 'Voltage (V) is the electrical pressure driving charge around the loop.'
      },
      {
        step: 2,
        title: 'The Knife Switch',
        heading: 'Completing the Conductor Circuit',
        summary: 'When open, air gap resistance stops flow. When closed, continuous metallic pathway allows current.',
        mechanics: 'Snapping the switch closed creates an unbroken closed loop circuit.',
        keyTakeaway: 'Electricity can only flow in an unbroken complete loop.'
      },
      {
        step: 3,
        title: 'The Incandescent Lightbulb',
        heading: 'Ohmic Resistance & Joulean Heating',
        summary: 'Electrons squeeze through the narrow tungsten filament, generating friction, heat, and photons.',
        mechanics: 'Electrical power transformed: $P = I^2 R = V \\times I$.',
        keyTakeaway: 'Resistance turns electrical kinetic energy into useful light and heat.'
      },
      {
        step: 4,
        title: 'Ohm’s Law Verification',
        heading: 'Current Relationship: I = V / R',
        summary: 'Doubling the battery voltage doubles the current and quadruples the light emission.',
        mechanics: 'Increasing resistance chokes current flow, dimming the lightbulb.',
        keyTakeaway: 'Current (Amperes) equals Voltage (Volts) divided by Resistance (Ohms).'
      }
    ],
    components: [
      { id: 'c-battery', name: 'DC Battery Cell', category: 'Power', role: 'Provides electrical potential difference', mechanism: 'Chemical energy to electrical energy', funFact: 'Invented in 1800 by Alessandro Volta.' },
      { id: 'c-bulb', name: 'Filament Bulb', category: 'Load', role: 'Converts electricity to visible photons', mechanism: 'Tungsten filament heated to 2,500°C', funFact: 'The filament is so hot it glows white, sealed in inert argon gas.' },
      { id: 'c-switch', name: 'Knife Switch', category: 'Control', role: 'Opens or closes circuit conductor loop', mechanism: 'Physical brass blade contact', funFact: 'Classic laboratory switch used in early telegraph networks.' }
    ],
    challenges: [
      { prompt: 'Toggle the knife switch closed to see electrons course through the wire!', targetId: 'c-switch', hint: 'Click the switch toggle control.' }
    ]
  },

  // ==========================================
  // 9. PHYSICS: OPTICS & LASER REFRACTION
  // ==========================================
  {
    id: 'light-optics-refraction',
    title: 'Optics Lab: Light Rays, Reflection & Lenses',
    shortTitle: 'Optics & Laser Lab',
    subject: 'physics',
    grade: 'Grades 8–9',
    modelType: 'optics-refraction-3d',
    badge: 'Wave Optics & Snell’s Law',
    curriculumStandard: 'NGSS MS-PS4-2: Wave Reflection & Absorption',
    description: 'Fire laser rays into 3D glass prisms and biconvex lenses to observe Snell’s law, refractive bending, focal points, and rainbows.',
    controls: {
      sliderLabel: 'Laser Incident Angle',
      sliderMin: 0,
      sliderMax: 60,
      sliderStep: 2,
      sliderUnit: '°',
      sliderDefault: 30,
      toggleLabel: 'Rainbow Dispersion',
      toggleDefault: true,
      secondarySliderLabel: 'Glass Refractive Index (n)',
      secondarySliderMin: 1.3,
      secondarySliderMax: 2.2,
      secondarySliderUnit: '',
      secondarySliderDefault: 1.52,
    },
    steps: [
      {
        step: 1,
        title: 'Propagation in Air',
        heading: 'Straight-Line Ray Optics',
        summary: 'Laser photons travel in straight line wave-fronts through air at index $n_1 = 1.00$.',
        mechanics: 'Speed of light in air is roughly $300,000\\text{ km/s}$.',
        keyTakeaway: 'Light travels in straight lines until it encounters a boundary medium.'
      },
      {
        step: 2,
        title: 'Prism Interface & Bending',
        heading: 'Snell’s Law of Refraction',
        summary: 'Entering denser glass ($n_2 = 1.52$), light slows down to $200,000\\text{ km/s}$ and bends toward the normal line.',
        mechanics: '$n_1 \\sin \\theta_1 = n_2 \\sin \\theta_2$.',
        keyTakeaway: 'Light bends because part of the wave-front slows down before the rest.'
      },
      {
        step: 3,
        title: 'Chromatic Dispersion',
        heading: 'Separation of Colors',
        summary: 'Violet light has a shorter wavelength and refracts more sharply than longer red wavelengths.',
        mechanics: 'Glass prism spreads white light into the full rainbow spectrum.',
        keyTakeaway: 'Sir Isaac Newton used prisms in 1666 to prove white light contains all rainbow colors.'
      },
      {
        step: 4,
        title: 'Biconvex Lens Focusing',
        heading: 'Convergence to Focal Point',
        summary: 'A curved glass lens bends parallel incoming rays inward to a single sharp focal point.',
        mechanics: 'Found in human eyeballs, magnifying glasses, microscopes, and cameras.',
        keyTakeaway: 'Lenses manipulate refraction to magnify objects or focus sharp images on your retina.'
      }
    ],
    components: [
      { id: 'c-laser', name: 'Laser Emitter', category: 'Source', role: 'Fires monochromatic coherent ray', mechanism: 'Stimulated emission of photons', funFact: 'LASER stands for Light Amplification by Stimulated Emission of Radiation.' },
      { id: 'c-prism', name: 'Crown Glass Prism', category: 'Optic', role: 'Refracts and disperses light angles', mechanism: 'Triangular geometry with refractive index n=1.52', funFact: 'Forms the famous Pink Floyd album cover phenomenon!' },
      { id: 'c-lens', name: 'Biconvex Lens', category: 'Optic', role: 'Converges parallel rays to focal point', mechanism: 'Curved glass surfaces', funFact: 'The crystalline lens inside your eye changes shape to focus near and far.' }
    ],
    challenges: [
      { prompt: 'Increase the incident angle to observe greater ray deflection at the prism face!', targetId: 'c-prism', hint: 'Adjust the laser angle slider.' }
    ]
  },

  // ==========================================
  // 10. PHYSICS: FORCES & NEWTON'S LAWS
  // ==========================================
  {
    id: 'forces-newtons-laws',
    title: 'Forces & Motion: Newton’s 3 Laws in Action',
    shortTitle: 'Newton Cradle Lab',
    subject: 'physics',
    grade: 'Grades 5–7',
    modelType: 'newtons-cradle-3d',
    badge: 'Momentum & Conservation Laws',
    curriculumStandard: 'NGSS MS-PS2-2: Forces & Motion Interactions',
    description: 'Watch a 3D Newton’s cradle in harmonic motion to see conservation of momentum, kinetic energy transfer, and inertia.',
    controls: {
      sliderLabel: 'Pendulum Balls Pulled',
      sliderMin: 1,
      sliderMax: 3,
      sliderStep: 1,
      sliderUnit: 'balls',
      sliderDefault: 1,
      toggleLabel: 'Elastic Collisions',
      toggleDefault: true,
      secondarySliderLabel: 'Release Angle',
      secondarySliderMin: 15,
      secondarySliderMax: 60,
      secondarySliderUnit: '°',
      secondarySliderDefault: 35,
    },
    steps: [
      {
        step: 1,
        title: 'Potential Energy Storage',
        heading: 'Lifting the End Ball',
        summary: 'Pulling back one ball stores gravitational potential energy: $PE = mgh$.',
        mechanics: 'Upon release, gravity accelerates the ball down the circular arc.',
        keyTakeaway: 'Energy is never created or destroyed, only transformed.'
      },
      {
        step: 2,
        title: 'Elastic Impact Collision',
        heading: 'Conservation of Linear Momentum',
        summary: 'The ball strikes the row with momentum $p = mv$. A shockwave ripples through the center balls.',
        mechanics: 'Center balls remain stationary because they transmit compressive force forward.',
        keyTakeaway: 'Total momentum before collision equals total momentum after collision.'
      },
      {
        step: 3,
        title: 'Action and Reaction',
        heading: 'Newton’s Third Law',
        summary: 'The opposite end ball swings out with the exact same speed and angle as the incoming ball!',
        mechanics: 'For every action force, there is an equal and opposite reaction force.',
        keyTakeaway: 'If you drop 2 balls, exactly 2 balls swing out on the other side!'
      }
    ],
    components: [
      { id: 'c-balls', name: 'Steel Pendulum Spheres', category: 'Kinetic', role: 'Transfer kinetic energy and momentum', mechanism: 'Hardened steel has high coefficient of restitution (~0.95)', funFact: 'Demonstrated first by French physicist Edme Mariotte in 1676.' },
      { id: 'c-strings', name: 'Bifilar Suspension', category: 'Support', role: 'Restricts balls to swing strictly in single plane', mechanism: 'Two strings per ball prevent twisting', funFact: 'Ensures collisions remain purely one-dimensional.' }
    ],
    challenges: [
      { prompt: 'Select 2 balls pulled to verify that exactly 2 balls swing out the opposite side!', targetId: 'c-balls', hint: 'Adjust the balls pulled slider to 2.' }
    ]
  },

  // ==========================================
  // 11. CHEMISTRY: CHEMICAL RATIOS & STOICHIOMETRY
  // ==========================================
  {
    id: 'math-ratios-chemistry',
    title: 'Ratios & Proportions in Chemical Solutions',
    shortTitle: 'Stoichiometry Balance Lab',
    subject: 'chemistry',
    grade: 'Grades 7–8',
    modelType: 'chemical-ratios-3d',
    supports3D: true,
    supports2D: true,
    defaultView: 'shaded',
    badge: 'Stoichiometry & Mass Conservation',
    curriculumStandard: 'NGSS MS-PS1-5: Conservation of Mass & Mole Ratios',
    description: 'Explore chemical stoichiometry with a 3D balance scale and graduated cylinders showing exact 2:1 molecular reactant ratios for water synthesis.',
    controls: {
      sliderLabel: 'Hydrogen (H₂) Moles',
      sliderMin: 1,
      sliderMax: 10,
      sliderStep: 1,
      sliderUnit: 'mol',
      sliderDefault: 4,
      toggleLabel: 'Balance Equilibrium',
      toggleDefault: true,
      secondarySliderLabel: 'Oxygen (O₂) Moles',
      secondarySliderMin: 1,
      secondarySliderMax: 5,
      secondarySliderUnit: 'mol',
      secondarySliderDefault: 2,
    },
    steps: [
      {
        step: 1,
        title: 'The Stoichiometric Ratio',
        heading: '2 : 1 Proportional Recipe',
        summary: 'To synthesize water without leftover waste, you need exactly 2 molecules of H₂ for every 1 molecule of O₂.',
        mechanics: '2H₂ + O₂ → 2H₂O',
        keyTakeaway: 'Chemical equations are balanced molecular proportion recipes.'
      },
      {
        step: 2,
        title: 'The Balance Scale Fulcrum',
        heading: 'Conservation of Mass Verification',
        summary: 'Total mass of reactants equals total mass of products: 4 g H₂ + 32 g O₂ = 36 g H₂O.',
        mechanics: 'The balance beam levels out horizontally when H₂ moles are exactly twice O₂ moles.',
        keyTakeaway: 'Atoms cannot magically disappear; every atom is accounted for.'
      },
      {
        step: 3,
        title: 'Limiting Reactant Concept',
        heading: 'What Runs Out First?',
        summary: 'If you have 10 moles of H₂ but only 2 moles of O₂, Oxygen is the limiting reactant and stops the reaction.',
        mechanics: 'Excess hydrogen is left over unreacted.',
        keyTakeaway: 'Stoichiometry tells industrial chemists how to avoid wasting expensive materials.'
      }
    ],
    components: [
      { id: 'c-scale', name: 'Balance Scale', category: 'Lab Tool', role: 'Visually verifies mass and ratio equality', mechanism: 'Torque balance: m₁d₁ = m₂d₂', funFact: 'The equal-arm balance is one of humanity’s oldest scientific instruments.' },
      { id: 'c-cylinders', name: 'Graduated Cylinders', category: 'Glassware', role: 'Accurate liquid volume measurements', mechanism: 'Calibrated meniscus lines in milliliters', funFact: 'Always read volume at the lowest point of the concave meniscus!' }
    ],
    challenges: [
      { prompt: 'Balance the scale by choosing exactly twice as many moles of H₂ as O₂!', targetId: 'c-scale', hint: 'For 2 moles of O₂, choose 4 moles of H₂.' }
    ]
  },

  // ==========================================
  // 12. PHYSICS: KINEMATICS & MOTION GRAPHS
  // ==========================================
  {
    id: 'math-motion-graphs',
    title: 'Interpreting Graphs: Distance vs Time Curves',
    shortTitle: 'Motion Graphs Lab',
    subject: 'physics',
    grade: 'Grades 6–8',
    modelType: 'motion-graphs-3d',
    supports3D: true,
    supports2D: true,
    defaultView: 'shaded',
    badge: 'Kinematics & Acceleration',
    curriculumStandard: 'NGSS MS-PS2-2: Forces, Motion & Position-Time Graphs',
    description: 'A 3D kinetic vehicle traces position-time curves driven by live acceleration and initial velocity settings.',
    controls: {
      sliderLabel: 'Acceleration (a)',
      sliderMin: 0.0,
      sliderMax: 4.0,
      sliderStep: 0.5,
      sliderUnit: 'm/s²',
      sliderDefault: 1.5,
      toggleLabel: 'Velocity Slope Vector',
      toggleDefault: true,
      secondarySliderLabel: 'Initial Velocity (v₀)',
      secondarySliderMin: 0,
      secondarySliderMax: 5,
      secondarySliderUnit: 'm/s',
      secondarySliderDefault: 0,
    },
    steps: [
      {
        step: 1,
        title: 'Constant Velocity (Slope)',
        heading: 'Linear Position Graph: s = v₀t',
        summary: 'When acceleration is zero, the vehicle moves at steady speed and distance forms a straight diagonal line.',
        mechanics: 'Slope equals speed: Slope = Δs / Δt = v.',
        keyTakeaway: 'A steeper slope on a distance-time graph means faster speed.'
      },
      {
        step: 2,
        title: 'Accelerating Motion',
        heading: 'Quadratic Parabolic Curve: s = v₀t + ½at²',
        summary: 'With constant acceleration, speed increases each second, bending the graph upward into a parabola.',
        mechanics: 'Distance covered per second increases quadratically with t².',
        keyTakeaway: 'Curved lines indicate changing velocity (acceleration or deceleration).'
      },
      {
        step: 3,
        title: 'The Velocity-Time Curve',
        heading: 'Direct Acceleration Slope',
        summary: 'Plotting velocity against time produces a straight line whose slope is acceleration: a = Δv / Δt.',
        mechanics: 'Area under the velocity-time graph equals the total distance traveled!',
        keyTakeaway: 'The area under a rate graph represents the accumulated total quantity.'
      }
    ],
    components: [
      { id: 'c-vehicle', name: 'Kinetic Test Cart', category: 'Vehicle', role: 'Executes programmed acceleration curves', mechanism: 'Position calculated in real time: x(t) = v₀t + ½at²', funFact: 'Used in physics crash test simulations.' },
      { id: 'c-ribbon', name: '3D Trajectory Ribbon', category: 'Graph', role: 'Visualizes continuous parametric motion curve in space', mechanism: 'Plotted points in Cartesian coordinate space', funFact: 'The foundation of modern calculus invented by Newton and Leibniz!' }
    ],
    challenges: [
      { prompt: 'Set Acceleration to 0 m/s² and Initial Velocity to 3 m/s to see a straight constant-speed line!', targetId: 'c-ribbon', hint: 'Slide Acceleration all the way left to 0.' }
    ]
  },

  // ==========================================
  // 13. BIOLOGY: DNA DOUBLE HELIX & GENETICS
  // ==========================================
  {
    id: 'bio-dna-helix',
    title: 'DNA Double Helix: Molecular Architecture & Base Pairing',
    shortTitle: 'DNA Helix Lab',
    subject: 'biology',
    grade: 'Grades 7–9',
    modelType: 'dna-helix',
    badge: 'Molecular Genetics & Replication',
    curriculumStandard: 'NGSS MS-LS3-1: Genes & Chromosomes',
    description: 'Inspect the twisted ladder double helix, complementary base pairs (A-T and G-C), hydrogen bonds, and unzipping replication forks in 3D and 2D.',
    controls: {
      sliderLabel: 'Helicase Unzipping',
      sliderMin: 0,
      sliderMax: 100,
      sliderStep: 5,
      sliderUnit: '%',
      sliderDefault: 40,
      toggleLabel: 'Hydrogen Bonds',
      toggleDefault: true,
      secondarySliderLabel: 'Base Density',
      secondarySliderMin: 10,
      secondarySliderMax: 50,
      secondarySliderUnit: 'bp',
      secondarySliderDefault: 20,
    },
    steps: [
      {
        step: 1,
        title: 'Sugar-Phosphate Handrails',
        heading: 'Deoxyribose & Phosphate Backbone',
        summary: 'Antiparallel backbones run in opposite 5’ to 3’ directions, providing structural support.',
        mechanics: 'Covalent phosphodiester bonds link adjacent nucleotides into continuous strands.',
        keyTakeaway: 'The backbone protects genetic information carried inside the rungs.'
      },
      {
        step: 2,
        title: 'Complementary Base Pairing',
        heading: 'Chargaff’s Rules: A-T and G-C',
        summary: 'Adenine exclusively pairs with Thymine via 2 hydrogen bonds; Guanine pairs with Cytosine via 3 bonds.',
        mechanics: 'Maintains a constant 2.0 nm width along the entire helical cylinder.',
        keyTakeaway: 'Knowing one strand allows exact reconstruction of the partner strand.'
      },
      {
        step: 3,
        title: 'Replication Unzipping',
        heading: 'Helicase Enzyme Activity',
        summary: 'Helicase breaks hydrogen bonds between base pairs, exposing templates for DNA polymerase.',
        mechanics: 'Enables semiconservative replication where each new cell receives one original template strand.',
        keyTakeaway: 'Each daughter DNA molecule preserves 50% of the parent double helix.'
      }
    ],
    components: [
      { id: 'c-backbone', name: 'Sugar-Phosphate Backbone', category: 'Strand', role: 'Forms external helical handrails', mechanism: 'Deoxyribose sugars joined by phosphate groups', funFact: 'Uncoiled, the DNA in one human cell measures 2 meters long!' },
      { id: 'c-basepairs', name: 'Nitrogenous Base Pairs', category: 'Rungs', role: 'Encodes genetic instructions into codons', mechanism: 'Hydrogen bonding between A-T and G-C', funFact: 'Discovered in 1953 by Watson, Crick, and Rosalind Franklin.' }
    ],
    challenges: [
      { prompt: 'Find the base pairs held together by 3 hydrogen bonds (Cytosine & Guanine)!', targetId: 'c-basepairs', hint: 'Look at the green and gold paired rungs.' }
    ]
  },

  // ==========================================
  // 14. CHEMISTRY: WATER MOLECULE & POLARITY
  // ==========================================
  {
    id: 'chem-water-molecule',
    title: 'The Polar Water Molecule: Dipoles & Hydrogen Bonds',
    shortTitle: 'Water Polarity Lab',
    subject: 'chemistry',
    grade: 'Grades 7–9',
    modelType: 'water-molecule',
    badge: 'Molecular Dipoles & Cohesion',
    curriculumStandard: 'NGSS MS-PS1-1: Chemical Properties & Structure',
    description: 'Examine the 104.5° bent V-shape water molecule, electronegative oxygen pull, delta partial charges, and sticky hydrogen bond networks.',
    controls: {
      sliderLabel: 'Bond Angle (Bent V)',
      sliderMin: 90,
      sliderMax: 120,
      sliderStep: 1,
      sliderUnit: '°',
      sliderDefault: 104.5,
      toggleLabel: 'Hydrogen Network',
      toggleDefault: true,
      secondarySliderLabel: 'Electronegativity Diff',
      secondarySliderMin: 0.5,
      secondarySliderMax: 2.0,
      secondarySliderUnit: 'ΔEN',
      secondarySliderDefault: 1.4,
    },
    steps: [
      {
        step: 1,
        title: 'Bent Molecular Geometry',
        heading: '104.5° Bond Angle',
        summary: 'Two lone pairs on oxygen repel bonding pairs, bending the molecule into a V-shape.',
        mechanics: 'Tetrahedral electron domain geometry with 2 bonded hydrogens.',
        keyTakeaway: 'Asymmetric shape creates permanent electric dipole.'
      },
      {
        step: 2,
        title: 'Unequal Electron Sharing',
        heading: 'Oxygen Electronegativity (3.44 vs 2.20)',
        summary: 'Oxygen exerts a stronger pull on shared electrons, acquiring partial negative charge (δ⁻).',
        mechanics: 'Leaves hydrogen nuclei with partial positive charge (δ⁺).',
        keyTakeaway: 'Water is polar; like a microscopic permanent magnet.'
      },
      {
        step: 3,
        title: 'Intermolecular Hydrogen Bonding',
        heading: 'Cohesion, Adhesion & Surface Tension',
        summary: 'Positive hydrogens attract negative oxygens of neighboring water molecules.',
        mechanics: 'Explains why ice floats (expands upon freezing) and water resists temperature changes.',
        keyTakeaway: 'Without hydrogen bonding, water would be a gas at room temperature!'
      }
    ],
    components: [
      { id: 'c-oxygen', name: 'Central Oxygen', category: 'Atom', role: 'Electronegative negative pole (δ⁻)', mechanism: 'Pulls shared electron cloud toward nucleus', funFact: 'Possesses two unshared lone pairs.' },
      { id: 'c-hydrogens', name: 'Hydrogen Atoms', category: 'Atoms', role: 'Electropositive positive poles (δ⁺)', mechanism: 'Forms bridge with neighboring oxygen lone pairs', funFact: 'Lightest atom in the universe.' }
    ],
    challenges: [
      { prompt: 'Locate the central oxygen atom that carries the partial negative charge!', targetId: 'c-oxygen', hint: 'The red central sphere.' }
    ]
  },

  // ==========================================
  // 15. PHYSICS: SOLAR SYSTEM & GRAVITY
  // ==========================================
  {
    id: 'phys-solar-system',
    title: 'Planetary Orbits: Gravity & Kepler’s Laws',
    shortTitle: 'Solar Orbit Lab',
    subject: 'physics',
    grade: 'Grades 6–8',
    modelType: 'solar-system',
    badge: 'Gravitation & Celestial Mechanics',
    curriculumStandard: 'NGSS MS-ESS1-2: Solar System & Gravity',
    description: 'Simulate planetary elliptical orbits around the Sun, verifying Kepler’s equal area law and gravitational balance.',
    controls: {
      sliderLabel: 'Orbital Speed',
      sliderMin: 0.5,
      sliderMax: 3.0,
      sliderStep: 0.5,
      sliderUnit: 'x',
      sliderDefault: 1.0,
      toggleLabel: 'Gravitational Vectors',
      toggleDefault: true,
      secondarySliderLabel: 'Solar Mass (M)',
      secondarySliderMin: 0.5,
      secondarySliderMax: 2.0,
      secondarySliderUnit: 'M☉',
      secondarySliderDefault: 1.0,
    },
    steps: [
      {
        step: 1,
        title: 'Elliptical Orbits (Kepler 1st Law)',
        heading: 'Sun at One Focus',
        summary: 'Planetary paths are ellipses, not perfect circles, with the Sun stationed at one focus.',
        mechanics: 'Orbital eccentricity ranges from nearly circular (Earth) to elongated.',
        keyTakeaway: 'Earth is 5 million km closer to the Sun in January than in July!'
      },
      {
        step: 2,
        title: 'Equal Area Law (Kepler 2nd Law)',
        heading: 'Orbital Velocity Variations',
        summary: 'A line connecting a planet to the Sun sweeps out equal areas in equal intervals of time.',
        mechanics: 'Planets speed up at perihelion (closest) and slow down at aphelion (farthest).',
        keyTakeaway: 'Gravitational acceleration increases as distance shrinks.'
      }
    ],
    components: [
      { id: 'c-sun', name: 'Central Sun', category: 'Star', role: 'Dominant gravitational attractor', mechanism: 'Contains 99.86% of total solar system mass', funFact: 'Over 1.3 million Earths could fit inside the Sun!' },
      { id: 'c-earth', name: 'Planet Earth', category: 'Terrestrial', role: 'Orbits in habitable zone at 1 AU', mechanism: 'Orbital period of 365.25 days', funFact: 'Moves around the Sun at 30 kilometers per second!' }
    ],
    challenges: [
      { prompt: 'Select the central star holding all planets in orbital equilibrium!', targetId: 'c-sun', hint: 'The glowing yellow center star.' }
    ]
  },

  // ==========================================
  // 16. PHYSICS: ELECTROMAGNETIC WAVES
  // ==========================================
  {
    id: 'phys-em-wave',
    title: 'The Electromagnetic Spectrum: Wavelength & Photons',
    shortTitle: 'EM Wave Lab',
    subject: 'physics',
    grade: 'Grades 7–9',
    modelType: 'em-wave',
    badge: 'Wave Electrodynamics & Spectrum',
    curriculumStandard: 'NGSS MS-PS4-2: Wave Properties & Light',
    description: 'Generate transverse EM waves showing synchronized electric and magnetic field oscillations and spectral energy bands.',
    controls: {
      sliderLabel: 'Wavelength (λ)',
      sliderMin: 20,
      sliderMax: 100,
      sliderStep: 5,
      sliderUnit: 'nm',
      sliderDefault: 60,
      toggleLabel: 'B-Field Vector',
      toggleDefault: true,
      secondarySliderLabel: 'Wave Amplitude',
      secondarySliderMin: 10,
      secondarySliderMax: 80,
      secondarySliderUnit: 'V/m',
      secondarySliderDefault: 40,
    },
    steps: [
      {
        step: 1,
        title: 'Perpendicular Field Oscillations',
        heading: 'Electric & Magnetic Duality',
        summary: 'An oscillating electric field induces a perpendicular magnetic field, self-propagating through empty space.',
        mechanics: 'Travels at speed of light c = 300,000 km/s in a vacuum.',
        keyTakeaway: 'EM waves do not require any physical material medium to travel.'
      },
      {
        step: 2,
        title: 'The Wave Equation',
        heading: 'c = λ × f Relationship',
        summary: 'Shorter wavelengths vibrate at higher frequencies and carry higher photon energy (E = hf).',
        mechanics: 'Gamma rays have shortest wavelength; Radio waves have longest.',
        keyTakeaway: 'Visible light is merely a tiny sliver of the full continuous EM spectrum.'
      }
    ],
    components: [
      { id: 'c-efield', name: 'Electric Field (E)', category: 'Vector', role: 'Vertical transverse oscillation', mechanism: 'Exerts force on charged particles', funFact: 'Antennas work by letting E-fields shake electrons up and down.' },
      { id: 'c-bfield', name: 'Magnetic Field (B)', category: 'Vector', role: 'Horizontal transverse oscillation', mechanism: 'Oriented at 90 degrees to E-field', funFact: 'Predicted theoretically by James Clerk Maxwell in 1865.' }
    ],
    challenges: [
      { prompt: 'Shorten wavelength to increase wave frequency and photon energy!', targetId: 'c-efield', hint: 'Slide Wavelength to minimum.' }
    ]
  },

  // ==========================================
  // 17. MATHEMATICS: PLATONIC SOLIDS
  // ==========================================
  {
    id: 'math-platonic-solids',
    title: 'Platonic Solids & Geometry: 3D Polyhedra & 2D Nets',
    shortTitle: 'Platonic Solids Lab',
    subject: 'mathematics',
    grade: 'Grades 6–8',
    modelType: 'platonic-solids',
    supports3D: true,
    supports2D: true,
    defaultView: 'shaded',
    badge: 'Polyhedra & Euler’s Formula',
    curriculumStandard: 'CCSS.MATH.CONTENT.7.G.B: 2D & 3D Geometric Figures',
    description: 'Explore all 5 regular Platonic solids in 3D and their matching 2D nets, verifying Euler’s topological invariant V − E + F = 2.',
    controls: {
      sliderLabel: 'Solid Selector (1–5)',
      sliderMin: 1,
      sliderMax: 5,
      sliderStep: 1,
      sliderUnit: '',
      sliderDefault: 2,
      toggleLabel: 'Wireframe Edges',
      toggleDefault: true,
      secondarySliderLabel: 'Net Fold Preview',
      secondarySliderMin: 0,
      secondarySliderMax: 100,
      secondarySliderUnit: '%',
      secondarySliderDefault: 0,
    },
    steps: [
      {
        step: 1,
        title: 'The Five Regular Polyhedra',
        heading: 'Symmetry & Congruence',
        summary: 'Only 5 solids exist where all faces are identical regular polygons meeting at identical vertices.',
        mechanics: 'Tetrahedron (4), Cube (6), Octahedron (8), Dodecahedron (12), Icosahedron (20).',
        keyTakeaway: 'Proven by Euclid over 2,300 years ago in The Elements.'
      },
      {
        step: 2,
        title: 'Euler’s Invariant Formula',
        heading: 'Vertices - Edges + Faces = 2',
        summary: 'For any convex polyhedron, V - E + F always equals 2 regardless of shape or scale.',
        mechanics: 'For a cube: 8 vertices - 12 edges + 6 faces = 2.',
        keyTakeaway: 'One of the most famous equations in algebraic topology.'
      }
    ],
    components: [
      { id: 'c-faces', name: 'Polygonal Faces', category: 'Surface', role: '2D boundary planes', mechanism: 'Congruent regular polygons', funFact: 'Cube has 6 square faces.' },
      { id: 'c-edges', name: 'Edges & Vertices', category: 'Topology', role: 'Intersection segments and corner points', mechanism: 'Identical vertex angles', funFact: 'Cube has 12 edges and 8 vertices.' }
    ],
    challenges: [
      { prompt: 'Verify Euler’s formula for the cube: 8 - 12 + 6 = 2!', targetId: 'c-faces', hint: 'Inspect the face count.' }
    ]
  },

  // ==========================================
  // 18. MATHEMATICS: VECTORS & COORDINATES
  // ==========================================
  {
    id: 'math-vector-plane',
    title: 'Vectors on the Coordinate Plane: Magnitude & Resultants',
    shortTitle: 'Vector Math Lab',
    subject: 'mathematics',
    grade: 'Grades 7–9',
    modelType: 'vector-plane',
    supports3D: true,
    supports2D: true,
    defaultView: 'diagram2d',
    badge: 'Vectors & Coordinate Geometry',
    curriculumStandard: 'CCSS.MATH.CONTENT.8.G.B: Pythagorean Theorem & Vectors',
    description: 'Add perpendicular vector components on a 2D Cartesian grid, calculating resultant magnitude and direction using the Pythagorean theorem.',
    controls: {
      sliderLabel: 'Vector X Component (Ax)',
      sliderMin: -8,
      sliderMax: 8,
      sliderStep: 1,
      sliderUnit: 'units',
      sliderDefault: 4,
      toggleLabel: 'Resultant Arrow',
      toggleDefault: true,
      secondarySliderLabel: 'Vector Y Component (Ay)',
      secondarySliderMin: -8,
      secondarySliderMax: 8,
      secondarySliderUnit: 'units',
      secondarySliderDefault: 3,
    },
    steps: [
      {
        step: 1,
        title: 'Vector vs Scalar',
        heading: 'Magnitude AND Direction',
        summary: 'Scalars have only size (e.g. 50 km/h). Vectors have both size and compass heading (e.g. 50 km/h North).',
        mechanics: 'Represented visually by directed arrows on coordinate planes.',
        keyTakeaway: 'Vectors allow physicists to track navigation, flight paths, and forces.'
      },
      {
        step: 2,
        title: 'Pythagorean Resultant',
        heading: 'Hypotenuse Calculation: |R| = √(Ax² + Ay²)',
        summary: 'A displacement of 4 units East and 3 units North produces a direct resultant shortcut of 5 units.',
        mechanics: 'Direction angle given by θ = arctan(Ay / Ax).',
        keyTakeaway: 'Vectors combine geometrically, not by simple scalar arithmetic.'
      }
    ],
    components: [
      { id: 'c-components', name: 'Component Projections', category: 'Axes', role: 'Horizontal and vertical coordinate segments', mechanism: 'Orthogonal projections onto X and Y axes', funFact: 'Used in video game physics engines.' },
      { id: 'c-resultant', name: 'Resultant Vector (R)', category: 'Vector', role: 'Composite total displacement', mechanism: 'Head-to-tail triangle addition rule', funFact: 'Airplanes must vector-add wind speed to compass heading.' }
    ],
    challenges: [
      { prompt: 'Set Ax=4 and Ay=3 to produce a classic 3-4-5 Pythagorean resultant of magnitude 5!', targetId: 'c-resultant', hint: 'Adjust Ax to 4 and Ay to 3.' }
    ]
  },

  // ==========================================
  // 19. BIO SCIENCE: ECOSYSTEMS & 10% ENERGY PYRAMID
  // ==========================================
  {
    id: 'bio-ecosystems-energy',
    title: 'Ecosystem Food Webs & the 10% Energy Pyramid',
    shortTitle: 'Energy Pyramid Lab',
    subject: 'biology',
    grade: 'Grades 5–8',
    modelType: 'energy-pyramid-3d',
    supports3D: true,
    supports2D: true,
    defaultView: 'diagram2d',
    badge: 'Ecology & Trophic Transfer',
    curriculumStandard: 'NGSS MS-LS2-3: Matter & Energy Flow in Ecosystems',
    description: 'Adjust solar producer energy and trophic transfer efficiency to observe how energy decreases sharply from producers up to apex predators.',
    controls: {
      sliderLabel: 'Producer Solar Energy',
      sliderMin: 1000,
      sliderMax: 20000,
      sliderStep: 1000,
      sliderUnit: 'kcal',
      sliderDefault: 10000,
      toggleLabel: 'Show Heat Loss',
      toggleDefault: true,
      secondarySliderLabel: 'Transfer Efficiency',
      secondarySliderMin: 5,
      secondarySliderMax: 25,
      secondarySliderUnit: '%',
      secondarySliderDefault: 10,
    },
    steps: [
      {
        step: 1,
        title: 'Producers Capture Sunlight',
        heading: 'Foundation of Every Food Web',
        summary: 'Plants and algae transform sunlight into chemical energy (glucose) forming the widest base of the trophic pyramid.',
        mechanics: '100% of available ecosystem energy starts with primary producers.',
        keyTakeaway: 'Without producers, no consumer level can survive.'
      },
      {
        step: 2,
        title: 'The 10% Transfer Law',
        heading: 'Where Does the Other 90% Go?',
        summary: 'Only about 10% of energy moves to the next trophic level; roughly 90% is spent on movement, warmth, growth, and cellular respiration heat.',
        mechanics: '10,000 kcal → 1,000 kcal → 100 kcal → 10 kcal.',
        keyTakeaway: 'Sharp energy loss explains why apex predators are far rarer than plants.'
      },
      {
        step: 3,
        title: 'Decomposers Close the Loop',
        heading: 'Matter Cycles Continuously',
        summary: 'Fungi and bacteria break down dead biomass, returning carbon, nitrogen, and minerals directly into fertile soil.',
        mechanics: 'Energy exits as heat, while nutrients recycle indefinitely.',
        keyTakeaway: 'Energy flows one way; matter cycles.'
      }
    ],
    components: [
      { id: 'c-producers', name: 'Primary Producers', category: 'Trophic Level 1', role: 'Convert sunlight into organic biomass', mechanism: 'Photosynthesis inside chloroplasts', funFact: 'Phytoplankton produce over half of Earth’s oxygen!' },
      { id: 'c-herbivores', name: 'Primary Consumers', category: 'Trophic Level 2', role: 'Transfer plant energy into animal tissue', mechanism: 'Digestion and cellular respiration', funFact: 'Typically receive ~10% of producer energy.' },
      { id: 'c-predators', name: 'Apex Predators', category: 'Trophic Level 4', role: 'Regulate food web population balance', mechanism: 'Top trophic energy receiver (~0.1%)', funFact: 'Removing keystone predators can collapse entire ecosystems.' }
    ],
    challenges: [
      { prompt: 'Set Producer Energy to 10,000 kcal and Efficiency to 10% to verify Apex Predators receive 10 kcal!', targetId: 'c-predators', hint: 'Multiply by 0.1 three times.' }
    ]
  },

  // ==========================================
  // 20. BIO SCIENCE: ENZYME ACTIVITY & KINETICS
  // ==========================================
  {
    id: 'bio-enzyme-activity',
    title: 'Enzyme Lock-and-Key & Reaction Rate Kinetics',
    shortTitle: 'Enzyme Kinetics Lab',
    subject: 'biology',
    grade: 'Grades 7–9',
    supports3D: false,
    supports2D: true,
    defaultView: 'diagram2d',
    badge: 'Biochemistry & Catalysts',
    curriculumStandard: 'NGSS HS-LS1-6: Enzyme Catalysts & Homeostasis',
    description: 'Explore how temperature and pH reshape enzyme active sites, driving catalytic speed up to an optimum before denaturation shuts reactions down.',
    controls: {
      sliderLabel: 'Temperature',
      sliderMin: 0,
      sliderMax: 80,
      sliderStep: 2,
      sliderUnit: '°C',
      sliderDefault: 37,
      toggleLabel: 'Substrate Available',
      toggleDefault: true,
      secondarySliderLabel: 'Solution pH',
      secondarySliderMin: 1,
      secondarySliderMax: 14,
      secondarySliderUnit: 'pH',
      secondarySliderDefault: 7,
    },
    steps: [
      {
        step: 1,
        title: 'Lock-and-Key Active Site',
        heading: 'Specific Molecular Shape',
        summary: 'Each enzyme protein folds into a unique 3D pocket (active site) that fits a matching substrate molecule.',
        mechanics: 'Lowers activation energy so chemical reactions proceed millions of times faster.',
        keyTakeaway: 'Enzymes are reusable biological catalysts—they are not consumed in reactions.'
      },
      {
        step: 2,
        title: 'Thermal Optimum (~37°C)',
        heading: 'Faster Collisions Boost Rate',
        summary: 'Warming molecules speeds up collisions between substrate and active site until reaching optimal human body temperature.',
        mechanics: 'Too cold slows kinetic motion; reactions crawl safely without permanent damage.',
        keyTakeaway: 'Every enzyme has a sweet-spot temperature and pH.'
      },
      {
        step: 3,
        title: 'Heat Denaturation',
        heading: 'Active Site Unfolds',
        summary: 'Excess heat breaks weak hydrogen bonds inside the enzyme, warping the active site so substrates no longer fit.',
        mechanics: 'Reaction rate collapses irreversibly above ~55–60°C for most human enzymes.',
        keyTakeaway: 'High fevers are dangerous because vital metabolic enzymes begin to denature.'
      }
    ],
    components: [
      { id: 'c-active', name: 'Active Site Pocket', category: 'Structure', role: 'Binds specific matching substrate', mechanism: 'Induced-fit molecular shape recognition', funFact: 'Amylase breaks starch into sweet maltose sugar right in your saliva!' },
      { id: 'c-substrate', name: 'Substrate Molecule', category: 'Reactant', role: 'Target molecule transformed into products', mechanism: 'Weakened bond inside enzyme complex', funFact: 'Catalase breaks down 40 million hydrogen peroxide molecules per second.' }
    ],
    challenges: [
      { prompt: 'Raise temperature past 60°C to observe denaturation drop enzyme activity toward zero!', targetId: 'c-active', hint: 'Slide Temperature past 60°C.' }
    ]
  },

  // ==========================================
  // 21. CHEMISTRY: IONIC VS COVALENT BONDING
  // ==========================================
  {
    id: 'chem-ionic-covalent-bonds',
    title: 'Chemical Bonding: Ionic Transfer vs Covalent Sharing',
    shortTitle: 'Chemical Bonding Lab',
    subject: 'chemistry',
    grade: 'Grades 8–9',
    supports3D: false,
    supports2D: true,
    defaultView: 'diagram2d',
    badge: 'Valence Electrons & Bonds',
    curriculumStandard: 'NGSS MS-PS1-1: Bonding & Molecular Structure',
    description: 'Compare how electronegativity differences drive either full electron transfer (ionic salts) or shared electron pairs (covalent molecules).',
    controls: {
      sliderLabel: 'Electronegativity Diff (ΔEN)',
      sliderMin: 0.0,
      sliderMax: 3.0,
      sliderStep: 0.1,
      sliderUnit: 'ΔEN',
      sliderDefault: 2.1,
      toggleLabel: 'Show Octet Shells',
      toggleDefault: true,
      secondarySliderLabel: 'Shared/Transferred e⁻',
      secondarySliderMin: 1,
      secondarySliderMax: 3,
      secondarySliderUnit: 'e⁻',
      secondarySliderDefault: 1,
    },
    steps: [
      {
        step: 1,
        title: 'Nonpolar Covalent (ΔEN < 0.5)',
        heading: 'Equal Electron Sharing',
        summary: 'Identical or similar nonmetals pull equally on shared bonding electrons, creating balanced molecules like O₂ or CH₄.',
        mechanics: 'Shared electron clouds sit symmetrically between both atomic nuclei.',
        keyTakeaway: 'Sharing fills outer shells toward the stable octet rule.'
      },
      {
        step: 2,
        title: 'Polar Covalent (0.5 ≤ ΔEN < 1.7)',
        heading: 'Unequal Tug-of-War',
        summary: 'One nonmetal pulls shared electrons closer, creating slight partial charges (δ⁺ and δ⁻) as seen in H₂O.',
        mechanics: 'Generates dipole attractions and hydrogen bonding between neighboring molecules.',
        keyTakeaway: 'Most biological molecules use polar and nonpolar covalent bonds.'
      },
      {
        step: 3,
        title: 'Ionic Transfer (ΔEN ≥ 1.7)',
        heading: 'Full Transfer Creates Ions',
        summary: 'A reactive metal transfers valence electrons completely to a nonmetal, producing positive cations and negative anions.',
        mechanics: 'Strong electrostatic attraction locks ions into rigid crystalline lattices like NaCl.',
        keyTakeaway: 'Dissolved ionic solids conduct electricity; covalent sugars do not.'
      }
    ],
    components: [
      { id: 'c-cation', name: 'Metal Cation (+)', category: 'Ion', role: 'Donates outer valence electron(s)', mechanism: 'Becomes positively charged (e.g., Na⁺)', funFact: 'Pure sodium explodes in water, yet Na⁺ ions keep table salt harmless!' },
      { id: 'c-anion', name: 'Nonmetal Anion (−)', category: 'Ion', role: 'Accepts electron(s) to finish octet', mechanism: 'Becomes negatively charged (e.g., Cl⁻)', funFact: 'Attracts cations into repeating cubic crystal grids.' }
    ],
    challenges: [
      { prompt: 'Push ΔEN above 1.7 to switch from covalent sharing to full ionic electron transfer!', targetId: 'c-anion', hint: 'Slide Electronegativity Diff right past 1.7.' }
    ]
  },

  // ==========================================
  // 22. CHEMISTRY: BALANCING CHEMICAL EQUATIONS
  // ==========================================
  {
    id: 'chem-balancing-equations',
    title: 'Conservation of Mass & Balancing Chemical Equations',
    shortTitle: 'Equation Balancer Lab',
    subject: 'chemistry',
    grade: 'Grades 7–9',
    supports3D: false,
    supports2D: true,
    defaultView: 'diagram2d',
    badge: 'Stoichiometry & Mass Law',
    curriculumStandard: 'NGSS MS-PS1-5: Conservation of Mass in Reactions',
    description: 'Adjust stoichiometric coefficients for methane combustion (CH₄ + O₂ → CO₂ + H₂O) and verify equal atom counts on both sides.',
    controls: {
      sliderLabel: 'O₂ Coefficient',
      sliderMin: 1,
      sliderMax: 4,
      sliderStep: 1,
      sliderUnit: 'mol',
      sliderDefault: 1,
      toggleLabel: 'Show Atom Ledger',
      toggleDefault: true,
      secondarySliderLabel: 'H₂O Coefficient',
      secondarySliderMin: 1,
      secondarySliderMax: 4,
      secondarySliderUnit: 'mol',
      secondarySliderDefault: 1,
    },
    steps: [
      {
        step: 1,
        title: 'Lavoisier’s Law',
        heading: 'Atoms Cannot Appear or Vanish',
        summary: 'In chemical reactions, atoms detach and reconnect in new patterns—their total count never changes.',
        mechanics: 'Total reactant mass always equals total product mass.',
        keyTakeaway: 'Always verify C, H, and O counts independently on both sides.'
      },
      {
        step: 2,
        title: 'Coefficients Only',
        heading: 'Never Edit Subscripts',
        summary: 'Place large multiplier numbers before formulas to adjust molecule counts without inventing a different compound.',
        mechanics: 'Changing H₂O to H₂O₂ changes water into hydrogen peroxide.',
        keyTakeaway: 'Coefficients scale quantities; subscripts define identity.'
      },
      {
        step: 3,
        title: 'Balanced Methane Combustion',
        heading: 'CH₄ + 2O₂ → CO₂ + 2H₂O',
        summary: 'Setting both O₂ and H₂O coefficients to 2 yields 1 C, 4 H, and 4 O on each side.',
        mechanics: 'Reactant atoms (9 total) match product atoms (9 total).',
        keyTakeaway: 'Save oxygen and hydrogen for last when balancing combustion reactions.'
      }
    ],
    components: [
      { id: 'c-reactants', name: 'Reactants Side', category: 'Left Side', role: 'Starting fuel and oxygen molecules', mechanism: 'CH₄ + O₂ bonds break with spark energy', funFact: 'Clean blue gas stove flames burn methane almost completely.' },
      { id: 'c-products', name: 'Products Side', category: 'Right Side', role: 'Resulting carbon dioxide and water vapor', mechanism: 'Forms stable C=O and O–H bonds releasing heat', funFact: 'Methane combustion releases ~890 kJ per mole!' }
    ],
    challenges: [
      { prompt: 'Balance CH₄ + ?O₂ → CO₂ + ?H₂O by setting both O₂ and H₂O coefficients to 2!', targetId: 'c-products', hint: 'Count H atoms first (4 on the left).' }
    ]
  },

  // ==========================================
  // 23. PHYSICS: SIMPLE MACHINES & WORK
  // ==========================================
  {
    id: 'phys-simple-machines',
    title: 'Simple Machines, Inclined Planes & Mechanical Advantage',
    shortTitle: 'Simple Machines Lab',
    subject: 'physics',
    grade: 'Grades 5–7',
    modelType: 'inclined-plane-3d',
    supports3D: true,
    supports2D: true,
    defaultView: 'diagram2d',
    badge: 'Work, Force & Efficiency',
    curriculumStandard: 'NGSS MS-PS2-1: Force Reduction & Mechanical Work',
    description: 'Adjust ramp length and load weight to see how simple machines multiply input force while trading extra distance at constant total work.',
    controls: {
      sliderLabel: 'Ramp Length',
      sliderMin: 2,
      sliderMax: 12,
      sliderStep: 1,
      sliderUnit: 'm',
      sliderDefault: 6,
      toggleLabel: 'Include Friction',
      toggleDefault: false,
      secondarySliderLabel: 'Load Weight',
      secondarySliderMin: 100,
      secondarySliderMax: 600,
      secondarySliderUnit: 'N',
      secondarySliderDefault: 300,
    },
    steps: [
      {
        step: 1,
        title: 'Work Remains Constant',
        heading: 'W = Force × Distance',
        summary: 'Lifting a 300 N box straight up 2 meters requires 600 Joules of mechanical work regardless of method.',
        mechanics: 'Ideal machines do not create energy; they redistribute force over distance.',
        keyTakeaway: 'Longer ramps lower pushing effort without reducing ideal work.'
      },
      {
        step: 2,
        title: 'Ideal Mechanical Advantage',
        heading: 'IMA = Ramp Length / Height',
        summary: 'A 6-meter ramp climbing 2 meters high provides IMA = 3, cutting lifting force to one-third (100 N).',
        mechanics: 'Steeper ramps drop IMA toward 1, requiring much stronger effort.',
        keyTakeaway: 'Force decreases exactly by the factor distance increases.'
      },
      {
        step: 3,
        title: 'Real-World Friction Loss',
        heading: 'Efficiency Below 100%',
        summary: 'Sliding surfaces convert part of input work into wasted thermal heat, raising the effort force needed.',
        mechanics: 'Wheels, rollers, and lubricants minimize friction losses.',
        keyTakeaway: 'Real machines always demand slightly more input work than ideal predictions.'
      }
    ],
    components: [
      { id: 'c-ramp', name: 'Inclined Plane', category: 'Machine', role: 'Trades extra travel distance for reduced pushing force', mechanism: 'Supports normal fraction of load weight', funFact: 'Ancient ramp systems helped lift multi-ton pyramid stones!' },
      { id: 'c-load', name: 'Cargo Load', category: 'Mass', role: 'Target vertical work output (W = mgh)', mechanism: 'Gains gravitational potential energy', funFact: 'Measured in Newtons (force) or Joules (work).' }
    ],
    challenges: [
      { prompt: 'Lengthen the ramp to 10 m so mechanical advantage rises to 5×!', targetId: 'c-ramp', hint: 'Slide Ramp Length to 10 m (Height is fixed at 2 m).' }
    ]
  },

  // ==========================================
  // 24. PHYSICS: SOUND WAVES & RESONANCE
  // ==========================================
  {
    id: 'phys-sound-waves',
    title: 'Sound Waves: Frequency, Pitch, Amplitude & Loudness',
    shortTitle: 'Sound Waves Lab',
    subject: 'physics',
    grade: 'Grades 6–9',
    supports3D: false,
    supports2D: true,
    defaultView: 'diagram2d',
    badge: 'Acoustics & Oscillations',
    curriculumStandard: 'NGSS MS-PS4-1: Wave Amplitude, Frequency & Energy',
    description: 'Visualize longitudinal compression pulses alongside live pressure wave graphs to connect Hertz to musical pitch and amplitude to loudness.',
    controls: {
      sliderLabel: 'Frequency (Pitch)',
      sliderMin: 110,
      sliderMax: 880,
      sliderStep: 10,
      sliderUnit: 'Hz',
      sliderDefault: 440,
      toggleLabel: 'Air Particles',
      toggleDefault: true,
      secondarySliderLabel: 'Amplitude (Volume)',
      secondarySliderMin: 10,
      secondarySliderMax: 100,
      secondarySliderUnit: '%',
      secondarySliderDefault: 60,
    },
    steps: [
      {
        step: 1,
        title: 'Sound Needs a Medium',
        heading: 'Longitudinal Pressure Vibrations',
        summary: 'Vibrating guitar strings and speakers squeeze nearby air molecules into alternating compressions and rarefactions.',
        mechanics: 'Particles oscillate back and forth parallel to wave travel—sound cannot cross empty space.',
        keyTakeaway: 'Space is silent because there are no air particles to transmit vibrations.'
      },
      {
        step: 2,
        title: 'Frequency Controls Pitch',
        heading: 'Concert A = 440 Hz',
        summary: 'Doubling frequency from 220 Hz to 440 Hz raises musical pitch by exactly one octave and halves wavelength.',
        mechanics: 'Human ears hear roughly 20 Hz to 20,000 Hz.',
        keyTakeaway: 'Higher frequency = closer wave crests = higher perceived pitch.'
      },
      {
        step: 3,
        title: 'Amplitude Controls Loudness',
        heading: 'Energy Scales with Amplitude Squared',
        summary: 'Plucking a string harder produces taller pressure waves carrying far more acoustic energy into your eardrum.',
        mechanics: 'Loudness is measured on the logarithmic decibel (dB) scale.',
        keyTakeaway: 'Changing volume does NOT alter pitch or wave speed.'
      }
    ],
    components: [
      { id: 'c-compression', name: 'Compression Zone', category: 'High Pressure', role: 'Packed air molecules pushing forward', mechanism: 'Peak crest on pressure-time graph', funFact: 'Sound travels ~4× faster in water than in air!' },
      { id: 'c-rarefaction', name: 'Rarefaction Zone', category: 'Low Pressure', role: 'Spread-out air molecules momentarily pulled apart', mechanism: 'Trough on pressure-time graph', funFact: 'Measured peak-to-peak equals one full wavelength.' }
    ],
    challenges: [
      { prompt: 'Set Frequency to 440 Hz (Concert A) and raise Amplitude above 80% to create a loud pure tone!', targetId: 'c-compression', hint: 'Use both Frequency and Amplitude sliders.' }
    ]
  },

  // ==========================================
  // 25. MATHEMATICS: LINEAR FUNCTIONS (y = mx + b)
  // ==========================================
  {
    id: 'math-linear-functions',
    title: 'Linear Functions: Slope (m), Intercept (b) & Models',
    shortTitle: 'Linear Functions Lab',
    subject: 'mathematics',
    grade: 'Grades 7–9',
    supports3D: false,
    supports2D: true,
    defaultView: 'diagram2d',
    badge: 'Algebra & Rate of Change',
    curriculumStandard: 'CCSS.MATH.CONTENT.8.F.A: Linear Functions & Graphs',
    description: 'Interactively vary slope m and y-intercept b on a live Cartesian grid to see parallel lines, rising vs falling rates, and x-intercepts instantly.',
    controls: {
      sliderLabel: 'Slope (m)',
      sliderMin: -4,
      sliderMax: 4,
      sliderStep: 0.5,
      sliderUnit: '',
      sliderDefault: 1.5,
      toggleLabel: 'Show Rise/Run Triangle',
      toggleDefault: true,
      secondarySliderLabel: 'y-Intercept (b)',
      secondarySliderMin: -5,
      secondarySliderMax: 5,
      secondarySliderUnit: '',
      secondarySliderDefault: 1,
    },
    steps: [
      {
        step: 1,
        title: 'Starting Point (b)',
        heading: 'Crossing the Vertical y-Axis',
        summary: 'Setting x = 0 leaves y = b, pinpointing the exact vertical starting value of any real-world linear model.',
        mechanics: 'Shifting b up or down translates the entire line vertically without tilting it.',
        keyTakeaway: 'Two lines with equal m and different b are strictly parallel.'
      },
      {
        step: 2,
        title: 'Constant Rate of Change (m)',
        heading: 'Rise Over Run Triangle',
        summary: 'Slope m tells you how many units y climbs (or drops) for every single +1 step right along x.',
        mechanics: 'm > 0 rises; m < 0 falls; m = 0 draws a perfectly flat horizontal line.',
        keyTakeaway: 'Magnitude of m controls steepness; sign controls direction.'
      },
      {
        step: 3,
        title: 'Finding the x-Intercept',
        heading: 'Where Does y Equal Zero?',
        summary: 'Solve mx + b = 0 to locate x = −b/m where the line crosses the horizontal axis.',
        mechanics: 'Essential for break-even business charts and cooling-to-zero models.',
        keyTakeaway: 'One linear equation connects algebra, tables, and graphs seamlessly.'
      }
    ],
    components: [
      { id: 'c-slope', name: 'Rise / Run Triangle', category: 'Rate', role: 'Visualizes vertical gain per unit horizontal step', mechanism: 'm = (y₂ − y₁) / (x₂ − x₁)', funFact: 'Road warning signs show steep hill grades as percentage slopes!' },
      { id: 'c-intercept', name: 'y-Intercept (0, b)', category: 'Anchor', role: 'Initial condition at x = 0', mechanism: 'Directly read from constant term b', funFact: 'A $20 base fee plus $5/hr forms y = 5x + 20.' }
    ],
    challenges: [
      { prompt: 'Create a flat horizontal line with y = 3 by setting Slope m = 0 and Intercept b = 3!', targetId: 'c-slope', hint: 'Watch the line flatten when m hits 0.' }
    ]
  },

  // ==========================================
  // 26. MATHEMATICS: PROBABILITY TREES
  // ==========================================
  {
    id: 'math-probability-trees',
    title: 'Probability Trees: Compound Events & Expected Odds',
    shortTitle: 'Probability Tree Lab',
    subject: 'mathematics',
    grade: 'Grades 6–9',
    supports3D: false,
    supports2D: true,
    defaultView: 'diagram2d',
    badge: 'Probability & Statistics',
    curriculumStandard: 'CCSS.MATH.CONTENT.7.SP.C: Compound Event Models',
    description: 'Build live two-stage probability trees, multiplying branch weights to inspect P(Win-Win), P(Mixed), and P(Lose-Lose) summing cleanly to 100%.',
    controls: {
      sliderLabel: 'Success Chance P(A)',
      sliderMin: 10,
      sliderMax: 90,
      sliderStep: 5,
      sliderUnit: '%',
      sliderDefault: 60,
      toggleLabel: 'Dependent Draw (-10%)',
      toggleDefault: false,
      secondarySliderLabel: 'Trial Simulations',
      secondarySliderMin: 10,
      secondarySliderMax: 200,
      secondarySliderUnit: 'trials',
      secondarySliderDefault: 100,
    },
    steps: [
      {
        step: 1,
        title: 'Multiply Along Branches',
        heading: 'The Compound AND Rule',
        summary: 'To find the chance of two consecutive outcomes both happening, multiply probabilities along the connected path.',
        mechanics: 'If P(A) = 0.6 and independent, then P(A then A) = 0.6 × 0.6 = 0.36 (36%).',
        keyTakeaway: 'Compound probabilities always shrink when chaining uncertain events.'
      },
      {
        step: 2,
        title: 'Add Across Endings',
        heading: 'The OR Rule & Sanity Check',
        summary: 'Sum disjoint ending branches to combine cases like "exactly one success." All ending outcomes must sum strictly to 100%.',
        mechanics: 'P(AA) + P(AB) + P(BA) + P(BB) = 1.00.',
        keyTakeaway: 'Checking that outcomes total 1.00 catches calculation mistakes instantly.'
      },
      {
        step: 3,
        title: 'Independent vs Dependent',
        heading: 'With vs Without Replacement',
        summary: 'Drawing a winning marble without putting it back lowers success odds on the second stage.',
        mechanics: 'Toggle Dependent mode to observe branch weights shift automatically.',
        keyTakeaway: 'Medical tests, genetics Punnett squares, and weather models rely on conditional trees.'
      }
    ],
    components: [
      { id: 'c-branch1', name: 'Stage 1 Split', category: 'Trial 1', role: 'Initial probability split P(Win) vs P(Miss)', mechanism: 'Complementary sum equals 100%', funFact: 'P(not A) is always 1 − P(A).' },
      { id: 'c-outcomes', name: 'Terminal Outcomes', category: 'Sample Space', role: 'All four final compound probability totals', mechanism: 'Exact sum guaranteed = 1.00', funFact: 'Blaise Pascal & Pierre de Fermat invented modern probability in 1654!' }
    ],
    challenges: [
      { prompt: 'Set P(A) = 50% (fair coin) in independent mode to confirm all 4 branches equal exactly 25%!', targetId: 'c-outcomes', hint: 'Turn Dependent Draw OFF and set Success Chance to 50%.' }
    ]
  }
];

