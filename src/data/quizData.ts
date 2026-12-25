import { QuizQuestion, Subject } from '../types';

export const ALL_SUBJECTS_QUIZ_QUESTIONS: QuizQuestion[] = [
  // ========================================================
  // BIOLOGY QUESTIONS
  // ========================================================
  {
    id: 1,
    subject: 'biology',
    topicId: 'heart-exploration',
    conceptCategory: 'Cardiac Anatomy & Circulation',
    difficulty: 'Foundation',
    question: 'Which chamber of the human heart is the FIRST to receive oxygen-depleted (deoxygenated) blood returning from the body?',
    options: [
      {
        text: 'Right Atrium',
        isCorrect: true,
        explanation: 'Correct! The Right Atrium acts as the collection lounge for deoxygenated blood returning through the Superior and Inferior Vena Cava.'
      },
      {
        text: 'Left Atrium',
        isCorrect: false,
        explanation: 'Incorrect. The Left Atrium receives freshly oxygenated blood returning from the lungs.'
      },
      {
        text: 'Right Ventricle',
        isCorrect: false,
        explanation: 'Incorrect. The Right Ventricle receives blood AFTER it passes downward from the Right Atrium across the tricuspid valve.'
      },
      {
        text: 'Left Ventricle',
        isCorrect: false,
        explanation: 'Incorrect. The Left Ventricle pumps oxygen-rich blood out through the aorta to the body; it is the final cardiac chamber in the systemic circuit.'
      }
    ]
  },
  {
    id: 2,
    subject: 'biology',
    topicId: 'heart-exploration',
    conceptCategory: 'Myocardial Mechanics',
    difficulty: 'Intermediate',
    question: 'Why does the Left Ventricle have a significantly thicker muscular wall (~3–4x) than the Right Ventricle?',
    options: [
      {
        text: 'It stores extra blood for long periods of athletic exertion.',
        isCorrect: false,
        explanation: 'Incorrect. Ventricles are dynamic hydraulic pumps, not static blood reservoirs.'
      },
      {
        text: 'It must generate high pressure (~120 mmHg) to pump blood throughout the entire systemic body circuit.',
        isCorrect: true,
        explanation: 'Correct! The Left Ventricle must pump blood from head to toes against systemic vascular resistance, whereas the Right Ventricle only pumps ~15–20 cm away to adjacent lungs under gentle pressure (~25 mmHg).'
      },
      {
        text: 'It needs more space to mix oxygenated and deoxygenated blood together.',
        isCorrect: false,
        explanation: 'Incorrect. Oxygen-rich and oxygen-poor blood never mix in a healthy heart; the thick muscular septum keeps them strictly separated.'
      },
      {
        text: 'It generates the electrical pacemaker signals for cardiac rhythm.',
        isCorrect: false,
        explanation: 'Incorrect. The natural pacemaker (SA node) is situated in the upper wall of the Right Atrium.'
      }
    ]
  },
  {
    id: 3,
    subject: 'biology',
    topicId: 'plant-photosynthesis',
    conceptCategory: 'Photosynthesis & Solar Energy',
    difficulty: 'Foundation',
    question: 'Inside plant chloroplasts, where do the light-dependent reactions take place and what pigment captures solar photons?',
    options: [
      {
        text: 'In the thylakoid membranes using green chlorophyll pigments',
        isCorrect: true,
        explanation: 'Correct! Chlorophyll pigments embedded in stacked thylakoid disc membranes (grana) absorb solar photons, initiating photolysis of water.'
      },
      {
        text: 'In the stroma fluid using hemoglobin proteins',
        isCorrect: false,
        explanation: 'Incorrect. Hemoglobin is an animal blood protein; the stroma fluid is the site of the light-independent Calvin cycle.'
      },
      {
        text: 'In the outer cell wall using cellular cellulose',
        isCorrect: false,
        explanation: 'Incorrect. Cell walls provide structural rigidity and do not capture light photons.'
      },
      {
        text: 'In the central vacuole using mitochondria enzymes',
        isCorrect: false,
        explanation: 'Incorrect. The vacuole stores water and turgor pressure; photosynthesis occurs in chloroplasts.'
      }
    ]
  },
  {
    id: 4,
    subject: 'biology',
    topicId: 'respiratory-gas-exchange',
    conceptCategory: 'Respiratory Physiology',
    difficulty: 'Intermediate',
    question: 'How do the diaphragm and thoracic cavity change during normal inhalation?',
    options: [
      {
        text: 'The diaphragm contracts and flattens downward, expanding lung volume and dropping internal air pressure.',
        isCorrect: true,
        explanation: 'Correct! By contracting and pulling downward, the diaphragm increases chest cavity volume. This creates negative pressure, drawing outside air into the lungs.'
      },
      {
        text: 'The diaphragm arches upward into the chest, squeezing air into the trachea.',
        isCorrect: false,
        explanation: 'Incorrect. Arching upward occurs during exhalation to push air out.'
      },
      {
        text: 'The ribcage moves downward and inward, compressing the alveoli.',
        isCorrect: false,
        explanation: 'Incorrect. During inhalation, external intercostal muscles lift the ribs upward and outward.'
      },
      {
        text: 'Air pressure in the chest rises higher than atmospheric pressure, forcing air in.',
        isCorrect: false,
        explanation: 'Incorrect. Fluids and gases flow from high pressure to low pressure; inhalation requires lower pressure inside the lungs.'
      }
    ]
  },
  {
    id: 5,
    subject: 'biology',
    topicId: 'cell-organelles',
    conceptCategory: 'Cytology & Organelle Roles',
    difficulty: 'Foundation',
    question: 'Which organelle is famously termed the "powerhouse of the cell" because it generates adenosine triphosphate (ATP) through cellular respiration?',
    options: [
      {
        text: 'Mitochondrion',
        isCorrect: true,
        explanation: 'Correct! Mitochondria oxidize glucose to produce ATP across their highly folded inner membranes (cristae).'
      },
      {
        text: 'Golgi Apparatus',
        isCorrect: false,
        explanation: 'Incorrect. The Golgi apparatus modifies, sorts, and packages proteins into vesicles for delivery.'
      },
      {
        text: 'Nucleolus',
        isCorrect: false,
        explanation: 'Incorrect. The nucleolus inside the nucleus produces ribosomes and ribosomal RNA.'
      },
      {
        text: 'Lysosome',
        isCorrect: false,
        explanation: 'Incorrect. Lysosomes contain digestive enzymes that break down cellular waste and worn-out parts.'
      }
    ]
  },
  {
    id: 6,
    subject: 'biology',
    topicId: 'bio-dna-helix',
    conceptCategory: 'Molecular Genetics',
    difficulty: 'Intermediate',
    question: 'According to complementary base-pairing rules in a double-stranded DNA helix, how do nitrogenous bases pair across the rungs?',
    options: [
      {
        text: 'Adenine (A) pairs with Thymine (T); Guanine (G) pairs with Cytosine (C)',
        isCorrect: true,
        explanation: 'Correct! Chargaff’s rules dictate that A pairs with T via 2 hydrogen bonds, while G pairs with C via 3 hydrogen bonds.'
      },
      {
        text: 'Adenine (A) pairs with Guanine (G); Thymine (T) pairs with Cytosine (C)',
        isCorrect: false,
        explanation: 'Incorrect. Purines (A, G) must pair with pyrimidines (T, C) to maintain a constant 2.0 nm width.'
      },
      {
        text: 'Adenine (A) pairs with Uracil (U) in standard genomic DNA',
        isCorrect: false,
        explanation: 'Incorrect. Uracil (U) replaces Thymine in single-stranded RNA, not in DNA.'
      },
      {
        text: 'Any base can randomly bind to any other base using peptide bonds',
        isCorrect: false,
        explanation: 'Incorrect. Base pairing is strictly complementary via hydrogen bonds.'
      }
    ]
  },

  // ========================================================
  // CHEMISTRY QUESTIONS
  // ========================================================
  {
    id: 7,
    subject: 'chemistry',
    topicId: 'acid-base-ph',
    conceptCategory: 'Chemical Solutions & pH Scale',
    difficulty: 'Foundation',
    question: 'On the universal pH scale (1 to 14), what value represents pure neutral water at 25°C and what does this mean for ion concentration?',
    options: [
      {
        text: 'pH 7, where hydronium ions [H₃O⁺] equal hydroxide ions [OH⁻]',
        isCorrect: true,
        explanation: 'Correct! At neutral pH 7, [H₃O⁺] equals [OH⁻] at 10⁻⁷ M, causing universal indicator to glow emerald green.'
      },
      {
        text: 'pH 1, where all hydroxide ions have evaporated',
        isCorrect: false,
        explanation: 'Incorrect. pH 1 is strongly acidic with high hydronium concentration (e.g. battery acid or gastric juice).'
      },
      {
        text: 'pH 14, where pure water has no electrical charge',
        isCorrect: false,
        explanation: 'Incorrect. pH 14 represents a strongly alkaline/basic solution like concentrated sodium hydroxide or bleach.'
      },
      {
        text: 'pH 0, where temperature equals freezing point',
        isCorrect: false,
        explanation: 'Incorrect. pH measures hydrogen ion concentration on a logarithmic scale, not Celsius temperature.'
      }
    ]
  },
  {
    id: 8,
    subject: 'chemistry',
    topicId: 'states-of-matter',
    conceptCategory: 'Kinetic Molecular Theory',
    difficulty: 'Intermediate',
    question: 'When water boils at 100°C into water vapor (steam), what happens to the molecular arrangement and kinetic energy?',
    options: [
      {
        text: 'Thermal kinetic energy completely overcomes intermolecular attraction, letting molecules bounce freely through the container.',
        isCorrect: true,
        explanation: 'Correct! In the gas phase, high particle kinetic energy overcomes intermolecular attractions, allowing particles to fly freely at hundreds of meters per second.'
      },
      {
        text: 'Water molecules decompose into individual solid hydrogen and oxygen crystals.',
        isCorrect: false,
        explanation: 'Incorrect. Phase change is a physical transformation, not a chemical decomposition; H₂O molecules remain intact.'
      },
      {
        text: 'Molecules lock into a rigid, non-vibrating hexagonal geometric lattice.',
        isCorrect: false,
        explanation: 'Incorrect. That describes freezing into solid ice (<0°C), not boiling into gas.'
      },
      {
        text: 'The molecules lose all kinetic energy and sink to the bottom of the container.',
        isCorrect: false,
        explanation: 'Incorrect. Molecules gain thermal kinetic energy when heated and expand to fill the entire container.'
      }
    ]
  },
  {
    id: 9,
    subject: 'chemistry',
    topicId: 'periodic-table-intro',
    conceptCategory: 'Atomic Structure & Bohr Model',
    difficulty: 'Foundation',
    question: 'In the Bohr atomic model, what is the maximum number of electrons that can occupy the innermost energy level (the K-shell, n = 1)?',
    options: [
      {
        text: '2 electrons',
        isCorrect: true,
        explanation: 'Correct! The innermost K-shell (n = 1) can hold at most 2 electrons (Hydrogen has 1; Helium has a full stable duo of 2).'
      },
      {
        text: '8 electrons',
        isCorrect: false,
        explanation: 'Incorrect. 8 electrons is the capacity of the second energy level (the L-shell, n = 2).'
      },
      {
        text: '18 electrons',
        isCorrect: false,
        explanation: 'Incorrect. 18 electrons is the maximum capacity of the M-shell (n = 3).'
      },
      {
        text: '32 electrons',
        isCorrect: false,
        explanation: 'Incorrect. 32 electrons is the maximum capacity of the N-shell (n = 4).'
      }
    ]
  },
  {
    id: 10,
    subject: 'chemistry',
    topicId: 'chem-water-molecule',
    conceptCategory: 'Molecular Polarity & Bonding',
    difficulty: 'Intermediate',
    question: 'Why is a water molecule (H₂O) classified as a polar molecule with high surface tension?',
    options: [
      {
        text: 'Oxygen is highly electronegative, pulling shared bonding electrons closer to create a partial negative oxygen pole and partial positive hydrogen poles.',
        isCorrect: true,
        explanation: 'Correct! Oxygen’s higher electronegativity creates an electric dipole across its 104.5° bent V-shape, forming strong intermolecular hydrogen bonds.'
      },
      {
        text: 'Water molecules are completely linear (180°), canceling all magnetic and electric fields.',
        isCorrect: false,
        explanation: 'Incorrect. Water has a bent 104.5° geometry due to two unshared lone electron pairs on the oxygen atom.'
      },
      {
        text: 'The hydrogen atoms strip electrons completely from oxygen, forming ionic salt crystals.',
        isCorrect: false,
        explanation: 'Incorrect. Water bonds are polar covalent, not ionic.'
      },
      {
        text: 'Water only becomes polar when mixed with dissolved table salt (NaCl).',
        isCorrect: false,
        explanation: 'Incorrect. Pure distilled water is inherently polar due to its asymmetric molecular structure.'
      }
    ]
  },

  // ========================================================
  // PHYSICS QUESTIONS
  // ========================================================
  {
    id: 11,
    subject: 'physics',
    topicId: 'electric-circuits',
    conceptCategory: 'Electricity & Ohm’s Law',
    difficulty: 'Foundation',
    question: 'According to Ohm’s Law (I = V / R), what happens to the electric current flowing through a circuit if battery voltage is doubled while resistance stays constant?',
    options: [
      {
        text: 'The current doubles, causing the bulb to glow substantially brighter.',
        isCorrect: true,
        explanation: 'Correct! Current is directly proportional to voltage: I = V / R. Doubling voltage doubles the flow of charge, quadrupling electrical power (P = V × I).'
      },
      {
        text: 'The current is halved, dimming the lightbulb.',
        isCorrect: false,
        explanation: 'Incorrect. Current decreases only when resistance increases or voltage drops.'
      },
      {
        text: 'The resistance drops to zero and blows the battery.',
        isCorrect: false,
        explanation: 'Incorrect. Ohmic resistance is a physical property of the filament conductor, not dependent on voltage.'
      },
      {
        text: 'The electrons reverse direction and flow backward into the positive terminal.',
        isCorrect: false,
        explanation: 'Incorrect. Increasing DC voltage increases the forward drift velocity of electrons.'
      }
    ]
  },
  {
    id: 12,
    subject: 'physics',
    topicId: 'light-optics-refraction',
    conceptCategory: 'Wave Optics & Snell’s Law',
    difficulty: 'Intermediate',
    question: 'Why does a light beam bend when traveling from air into a glass prism, and why does white light disperse into a rainbow?',
    options: [
      {
        text: 'Light slows down in denser glass; different wavelengths bend at slightly different angles (shorter violet bends most).',
        isCorrect: true,
        explanation: 'Correct! Snell’s Law (n₁ sin θ₁ = n₂ sin θ₂) explains that light slows from ~300,000 km/s in air to ~200,000 km/s in glass. Violet light refracts more than red light, creating chromatic dispersion.'
      },
      {
        text: 'Glass absorbs all colors except white, reflecting only the rainbow.',
        isCorrect: false,
        explanation: 'Incorrect. White light already contains all rainbow colors; the glass prism separates them by wavelength.'
      },
      {
        text: 'The laser beam gains mass and falls downward due to gravity.',
        isCorrect: false,
        explanation: 'Incorrect. Refraction is an electromagnetic wave-boundary speed phenomenon, not gravitational bending.'
      },
      {
        text: 'Air has a higher refractive index than crown glass.',
        isCorrect: false,
        explanation: 'Incorrect. Air has an index of ~1.00, while crown glass has a higher index of ~1.52.'
      }
    ]
  },
  {
    id: 13,
    subject: 'physics',
    topicId: 'forces-newtons-laws',
    conceptCategory: 'Newtonian Mechanics & Momentum',
    difficulty: 'Foundation',
    question: 'In a 5-ball Newton’s Cradle, if you pull back and release two steel balls, why do exactly two balls swing out on the opposite end?',
    options: [
      {
        text: 'Conservation of linear momentum (p = mv) and kinetic energy in an elastic collision.',
        isCorrect: true,
        explanation: 'Correct! Hardened steel balls undergo near-elastic collisions. Both total momentum and kinetic energy must be conserved simultaneously, which uniquely dictates that 2 balls swing out at the same velocity.'
      },
      {
        text: 'Gravity pulls harder on two balls than on one ball.',
        isCorrect: false,
        explanation: 'Incorrect. Gravitational acceleration is constant (g = 9.8 m/s²) for all masses.'
      },
      {
        text: 'Air resistance forces the middle balls to compress permanently.',
        isCorrect: false,
        explanation: 'Incorrect. The middle balls transmit compressive shockwaves without permanent deformation.'
      },
      {
        text: 'Newton’s First Law forces the center balls to remain at rest forever.',
        isCorrect: false,
        explanation: 'Incorrect. The center balls transmit the impulse force through to the opposite end.'
      }
    ]
  },
  {
    id: 14,
    subject: 'physics',
    topicId: 'phys-solar-system',
    conceptCategory: 'Gravitation & Kepler’s Laws',
    difficulty: 'Intermediate',
    question: 'According to Kepler’s Second Law of Planetary Motion, when does a planet move at its fastest orbital speed?',
    options: [
      {
        text: 'At perihelion, when it is closest to the Sun along its elliptical path.',
        isCorrect: true,
        explanation: 'Correct! Kepler’s equal-area law states that planets sweep out equal orbital area in equal time intervals. Gravitational acceleration is highest at perihelion, causing the planet to travel fastest.'
      },
      {
        text: 'At aphelion, when it is farthest away from the Sun.',
        isCorrect: false,
        explanation: 'Incorrect. A planet travels slowest at aphelion because solar gravitational pull is at its minimum.'
      },
      {
        text: 'During planetary equinoxes when the planet tilts at 0 degrees.',
        isCorrect: false,
        explanation: 'Incorrect. Axial tilt determines seasonal weather, not orbital velocity.'
      },
      {
        text: 'Planetary orbital speed is strictly constant in all points of space.',
        isCorrect: false,
        explanation: 'Incorrect. Orbits are ellipses, not circles; speed continuously changes throughout the orbital year.'
      }
    ]
  },
  {
    id: 15,
    subject: 'physics',
    topicId: 'phys-em-wave',
    conceptCategory: 'Electromagnetic Spectrum',
    difficulty: 'Intermediate',
    question: 'What constitutes an electromagnetic (EM) wave and what is the relationship between frequency, wavelength, and wave speed (c = λ × f)?',
    options: [
      {
        text: 'Synchronized perpendicular oscillations of electric and magnetic fields; shorter wavelengths correspond to higher frequencies.',
        isCorrect: true,
        explanation: 'Correct! EM waves travel at the speed of light c = 300,000 km/s in vacuum. Because c is constant, wavelength and frequency are inversely proportional.'
      },
      {
        text: 'Physical vibrations of air molecules oscillating parallel to the travel direction.',
        isCorrect: false,
        explanation: 'Incorrect. That describes acoustic sound waves (longitudinal mechanical waves), which cannot travel through vacuum.'
      },
      {
        text: 'Static magnetic poles that can only travel through iron pipes.',
        isCorrect: false,
        explanation: 'Incorrect. EM waves propagate through the vacuum of outer space.'
      },
      {
        text: 'Longer wavelength waves always travel faster than shorter wavelength waves.',
        isCorrect: false,
        explanation: 'Incorrect. In a vacuum, all EM waves travel at the exact same speed (c).'
      }
    ]
  },

  // ========================================================
  // MATHEMATICS QUESTIONS
  // ========================================================
  {
    id: 16,
    subject: 'chemistry',
    topicId: 'math-ratios-chemistry',
    conceptCategory: 'Proportional Reasoning & Ratios',
    difficulty: 'Intermediate',
    question: 'In the water synthesis reaction 2H₂ + O₂ → 2H₂O, what is the mole ratio of Hydrogen to Oxygen, and what happens if you combine 10 moles of H₂ with only 2 moles of O₂?',
    options: [
      {
        text: 'The ratio is 2 : 1; Oxygen is the limiting reactant, capping production at 4 moles of H₂O with excess H₂ left over.',
        isCorrect: true,
        explanation: 'Correct! 2 moles of O₂ can only react with 4 moles of H₂ to produce 4 moles of H₂O. The remaining 6 moles of H₂ remain unreacted because Oxygen runs out first.'
      },
      {
        text: 'The ratio is 1 : 1; all 10 moles of H₂ react to produce 10 moles of H₂O.',
        isCorrect: false,
        explanation: 'Incorrect. The stoichiometric coefficients clearly require 2 molecules of H₂ per 1 molecule of O₂.'
      },
      {
        text: 'The ratio is 2 : 2; no reaction occurs without equal mole quantities.',
        isCorrect: false,
        explanation: 'Incorrect. Reactions proceed until the limiting reactant is completely consumed.'
      },
      {
        text: 'Hydrogen is the limiting reactant because it has a smaller atomic mass.',
        isCorrect: false,
        explanation: 'Incorrect. Limiting reactants are determined by mole proportions in the balanced equation, not individual atom weights.'
      }
    ]
  },
  {
    id: 17,
    subject: 'physics',
    topicId: 'math-motion-graphs',
    conceptCategory: 'Kinematics & Rate of Change',
    difficulty: 'Intermediate',
    question: 'On a Distance vs. Time (s–t) graph, what mathematical feature represents instantaneous speed, and what does an upward-curving parabola indicate?',
    options: [
      {
        text: 'The slope (Δs / Δt) represents speed; an upward parabola indicates constant positive acceleration (s = ½at²).',
        isCorrect: true,
        explanation: 'Correct! The slope of a distance-time curve is velocity (rate of change of distance). A quadratic curve bending upward means the slope is increasing each second (acceleration).'
      },
      {
        text: 'The area under the graph represents speed; a parabola means the cart has stopped completely.',
        isCorrect: false,
        explanation: 'Incorrect. Area under a velocity-time graph equals distance; slope of a distance graph equals speed.'
      },
      {
        text: 'A flat horizontal line represents maximum acceleration.',
        isCorrect: false,
        explanation: 'Incorrect. A flat horizontal line on a distance-time graph indicates zero motion (speed = 0).'
      },
      {
        text: 'A straight diagonal line indicates acceleration increasing quadratically.',
        isCorrect: false,
        explanation: 'Incorrect. A straight diagonal line represents constant steady speed with zero acceleration.'
      }
    ]
  },
  {
    id: 18,
    subject: 'mathematics',
    topicId: 'math-platonic-solids',
    conceptCategory: '3D Polyhedra & Euler’s Formula',
    difficulty: 'Foundation',
    question: 'Euler’s Polyhedron Formula states that for any convex 3D polyhedron, Vertices - Edges + Faces = 2 (V - E + F = 2). How does this apply to a standard Cube?',
    options: [
      {
        text: 'V = 8, E = 12, F = 6 → 8 - 12 + 6 = 2',
        isCorrect: true,
        explanation: 'Correct! A regular hexahedron (cube) has 8 corner vertices, 12 boundary edges, and 6 square faces: 8 - 12 + 6 = 2, confirming Euler’s topological invariant.'
      },
      {
        text: 'V = 6, E = 8, F = 12 → 6 - 8 + 12 = 10',
        isCorrect: false,
        explanation: 'Incorrect. A cube has 8 vertices and 6 faces, not 6 vertices and 12 faces.'
      },
      {
        text: 'V = 4, E = 6, F = 4 → 4 - 6 + 4 = 2',
        isCorrect: false,
        explanation: 'Incorrect. Those are the parameters for a 4-faced regular Tetrahedron, not a Cube.'
      },
      {
        text: 'Euler’s formula only applies to spheres and cylinders, not polyhedra with flat faces.',
        isCorrect: false,
        explanation: 'Incorrect. Euler’s formula applies specifically to polyhedra composed of flat polygonal faces.'
      }
    ]
  },
  {
    id: 19,
    subject: 'mathematics',
    topicId: 'math-vector-plane',
    conceptCategory: 'Vectors & Coordinate Geometry',
    difficulty: 'Foundation',
    question: 'If a vector on a 2D Cartesian plane has horizontal component Ax = 4 units East and vertical component Ay = 3 units North, what is the magnitude of the Resultant Vector (|R|)?',
    options: [
      {
        text: '5 units (using the Pythagorean theorem: |R| = √(4² + 3²) = √(16 + 9) = 5)',
        isCorrect: true,
        explanation: 'Correct! Orthogonal vector components form a right triangle. By the Pythagorean theorem, the resultant hypotenuse is √(16 + 9) = √25 = 5 units.'
      },
      {
        text: '7 units (by adding 4 + 3 directly)',
        isCorrect: false,
        explanation: 'Incorrect. Direct arithmetic addition only applies to parallel vectors pointing in the exact same direction, not perpendicular vectors.'
      },
      {
        text: '1 unit (by subtracting 4 - 3)',
        isCorrect: false,
        explanation: 'Incorrect. Subtraction would only apply if the vectors were in opposite parallel directions.'
      },
      {
        text: '12 units (by multiplying 4 × 3)',
        isCorrect: false,
        explanation: 'Incorrect. Multiplication is used for geometric area, not vector addition.'
      }
    ]
  },
  {
    id: 20,
    subject: 'mathematics',
    topicId: 'math-vector-plane',
    conceptCategory: 'Vector vs Scalar Quantities',
    difficulty: 'Intermediate',
    question: 'What is the fundamental scientific difference between a Scalar quantity and a Vector quantity?',
    options: [
      {
        text: 'Scalars have magnitude only (e.g., speed of 50 km/h); vectors have both magnitude AND specific direction (e.g., velocity of 50 km/h due North).',
        isCorrect: true,
        explanation: 'Correct! Scalars describe "how much" (mass, temperature, speed, energy), while vectors specify "how much and in what direction" (displacement, velocity, force, acceleration).'
      },
      {
        text: 'Scalars are always negative numbers; vectors are always positive fractions.',
        isCorrect: false,
        explanation: 'Incorrect. Sign conventions in vectors denote opposite directions (e.g., -y or -x).'
      },
      {
        text: 'Vectors can only be measured in outer space without atmospheric friction.',
        isCorrect: false,
        explanation: 'Incorrect. Vectors describe motion, forces, and electric fields in everyday physics on Earth.'
      },
      {
        text: 'Scalars require the Pythagorean theorem to calculate, while vectors do not.',
        isCorrect: false,
        explanation: 'Incorrect. Vector addition requires trigonometric or Pythagorean calculations; scalars are simple numerical values.'
      }
    ]
  },

  // ========================================================
  // EXPANDED BIO SCIENCE QUESTIONS (7 MORE -> 13 TOTAL)
  // ========================================================
  {
    id: 21,
    subject: 'biology',
    topicId: 'bio-ecosystems-energy',
    conceptCategory: 'Ecosystems & Energy Pyramids',
    difficulty: 'Foundation',
    question: 'If primary producers (plants) capture 10,000 kcal of solar energy, roughly how much energy reaches tertiary consumers (apex predators) at the 4th trophic level?',
    options: [
      {
        text: '10 kcal (following the 10% transfer rule across three steps)',
        isCorrect: true,
        explanation: 'Correct! 10,000 kcal → 1,000 kcal (herbivores) → 100 kcal (secondary consumers) → 10 kcal (apex predators). Roughly 90% leaves each level as heat.'
      },
      {
        text: '1,000 kcal (10% lost only once across the entire food chain)',
        isCorrect: false,
        explanation: 'Incorrect. Approximately 90% of energy is lost at EVERY trophic step, not just once.'
      },
      {
        text: '5,000 kcal (energy splits evenly between levels)',
        isCorrect: false,
        explanation: 'Incorrect. Cellular respiration and movement use far more than 50% of consumed energy.'
      },
      {
        text: '10,000 kcal (energy never decreases in ecosystems)',
        isCorrect: false,
        explanation: 'Incorrect. Matter cycles indefinitely, but usable energy decreases at every feeding level.'
      }
    ]
  },
  {
    id: 22,
    subject: 'biology',
    topicId: 'bio-ecosystems-energy',
    conceptCategory: 'Decomposers & Matter Cycling',
    difficulty: 'Intermediate',
    question: 'What is the fundamental difference between how energy moves and how matter moves inside an ecosystem?',
    options: [
      {
        text: 'Energy flows one way (exiting as heat), while matter like carbon and nitrogen cycles continuously.',
        isCorrect: true,
        explanation: 'Correct! Ecosystems need constant sunlight energy input because heat dissipates, whereas decomposers recycle mineral matter back to producers.'
      },
      {
        text: 'Matter leaves into space, while energy is permanently stored in soil rocks.',
        isCorrect: false,
        explanation: 'Incorrect. Earth is essentially closed to matter while open to incoming solar energy.'
      },
      {
        text: 'Both energy and matter disappear completely when predators die.',
        isCorrect: false,
        explanation: 'Incorrect. Atoms in dead organisms are broken down and reused by fungi, bacteria, and plants.'
      },
      {
        text: 'Only animals cycle nutrients; plants only destroy energy.',
        isCorrect: false,
        explanation: 'Incorrect. Plants drive photosynthesis and participate directly in carbon, water, and nitrogen cycles.'
      }
    ]
  },
  {
    id: 23,
    subject: 'biology',
    topicId: 'bio-enzyme-activity',
    conceptCategory: 'Enzyme Catalysts & Active Sites',
    difficulty: 'Foundation',
    question: 'Why does an enzyme protein usually catalyze only ONE specific chemical reaction?',
    options: [
      {
        text: 'Its 3D folded active site matches the exact shape of a specific substrate (lock-and-key model).',
        isCorrect: true,
        explanation: 'Correct! Active sites have complementary geometry and chemical charges tailored to bind one substrate type and lower its activation energy.'
      },
      {
        text: 'Enzymes are permanently destroyed after reacting once.',
        isCorrect: false,
        explanation: 'Incorrect. Enzymes are reusable catalysts that remain unchanged after releasing product molecules.'
      },
      {
        text: 'Enzymes raise the boiling point of cytoplasm to 100°C.',
        isCorrect: false,
        explanation: 'Incorrect. Enzymes speed reactions at mild body temperature (~37°C) so cells are not damaged.'
      },
      {
        text: 'Enzymes supply extra ATP fuel to every substrate molecule.',
        isCorrect: false,
        explanation: 'Incorrect. Enzymes lower activation energy without supplying ATP themselves.'
      }
    ]
  },
  {
    id: 24,
    subject: 'biology',
    topicId: 'bio-enzyme-activity',
    conceptCategory: 'Enzyme Denaturation',
    difficulty: 'Advanced',
    question: 'What happens to most human digestive enzymes when temperature climbs sharply above 60°C?',
    options: [
      {
        text: 'Weak internal bonds break, unfolding the active site (denaturation) so reaction rate plunges toward zero.',
        isCorrect: true,
        explanation: 'Correct! Heat disrupts hydrogen bonds maintaining the enzyme’s 3D fold, permanently preventing substrate binding.'
      },
      {
        text: 'The enzyme accelerates endlessly with no upper limit.',
        isCorrect: false,
        explanation: 'Incorrect. Rate increases only up to the thermal optimum (~37°C) before collapsing.'
      },
      {
        text: 'The enzyme converts directly into a carbohydrate sugar.',
        isCorrect: false,
        explanation: 'Incorrect. Denaturation unfolds shape; it does not turn protein into sugar.'
      },
      {
        text: 'Enzymes permanently freeze solid at 60°C.',
        isCorrect: false,
        explanation: 'Incorrect. Freezing slows motion temporarily without destroying shape.'
      }
    ]
  },
  {
    id: 25,
    subject: 'biology',
    topicId: 'plant-photosynthesis',
    conceptCategory: 'Photosynthesis Equation',
    difficulty: 'Intermediate',
    question: 'During photosynthesis, where does the oxygen gas (O₂) released into Earth’s atmosphere directly originate?',
    options: [
      {
        text: 'From splitting water molecules (H₂O) during the light-dependent reactions.',
        isCorrect: true,
        explanation: 'Correct! Photolysis splits H₂O inside thylakoids to supply electrons for chlorophyll and release O₂ gas.'
      },
      {
        text: 'From breaking apart carbon dioxide (CO₂) directly in the roots.',
        isCorrect: false,
        explanation: 'Incorrect. CO₂ carbon and oxygen become incorporated into glucose sugars inside the stroma.'
      },
      {
        text: 'From cellular respiration inside leaf mitochondria.',
        isCorrect: false,
        explanation: 'Incorrect. Cellular respiration consumes oxygen and releases CO₂.'
      },
      {
        text: 'From dissolved soil nitrogen absorbed by xylem tubes.',
        isCorrect: false,
        explanation: 'Incorrect. Nitrogen builds amino acids and DNA, not O₂ gas.'
      }
    ]
  },
  {
    id: 26,
    subject: 'biology',
    topicId: 'cell-organelles',
    conceptCategory: 'Plant vs Animal Cells',
    difficulty: 'Foundation',
    question: 'Which set of three structures is present in plant cells but ABSENT in typical animal cells?',
    options: [
      {
        text: 'Cellulose cell wall, chloroplasts, and a large central vacuole',
        isCorrect: true,
        explanation: 'Correct! Plant cells use cell walls for rigidity, chloroplasts for photosynthesis, and large central vacuoles for turgor pressure.'
      },
      {
        text: 'Nucleus, mitochondria, and ribosomes',
        isCorrect: false,
        explanation: 'Incorrect. Both plant and animal cells contain nuclei, mitochondria, and ribosomes.'
      },
      {
        text: 'Cell membrane, cytoplasm, and DNA',
        isCorrect: false,
        explanation: 'Incorrect. Every living cell contains a membrane, cytoplasm, and genetic material.'
      },
      {
        text: 'Golgi apparatus, smooth ER, and nuclear pores',
        isCorrect: false,
        explanation: 'Incorrect. All eukaryotes share the endomembrane system.'
      }
    ]
  },
  {
    id: 27,
    subject: 'biology',
    topicId: 'bio-dna-helix',
    conceptCategory: 'DNA Replication',
    difficulty: 'Advanced',
    question: 'Why is DNA replication described as "semiconservative"?',
    options: [
      {
        text: 'Each newly formed double helix retains one original parent strand and pairs it with one newly synthesized strand.',
        isCorrect: true,
        explanation: 'Correct! Helicase unzips the helix so DNA polymerase builds a complementary partner onto each existing template strand.'
      },
      {
        text: 'Only half of the cell’s chromosomes are copied before division.',
        isCorrect: false,
        explanation: 'Incorrect. The entire genome must be copied accurately before mitosis.'
      },
      {
        text: 'Half of the nucleotides randomly change into RNA during copying.',
        isCorrect: false,
        explanation: 'Incorrect. DNA polymerase uses deoxyribonucleotides, not RNA.'
      },
      {
        text: 'The original DNA breaks into free amino acids after replication.',
        isCorrect: false,
        explanation: 'Incorrect. Parent strands remain intact as templates.'
      }
    ]
  },

  // ========================================================
  // EXPANDED CHEMISTRY QUESTIONS (9 MORE -> 13 TOTAL)
  // ========================================================
  {
    id: 28,
    subject: 'chemistry',
    topicId: 'acid-base-ph',
    conceptCategory: 'Logarithmic pH Scale',
    difficulty: 'Intermediate',
    question: 'How many times MORE acidic is a solution with pH 3 compared to a solution with pH 5?',
    options: [
      {
        text: '100 times more acidic (10 × 10)',
        isCorrect: true,
        explanation: 'Correct! The pH scale is base-10 logarithmic: each 1-unit drop multiplies H⁺ concentration by 10.'
      },
      {
        text: '2 times more acidic (5 − 3)',
        isCorrect: false,
        explanation: 'Incorrect. pH changes multiplicatively by powers of 10, not linearly.'
      },
      {
        text: '20 times more acidic',
        isCorrect: false,
        explanation: 'Incorrect. Two steps equal 10² = 100×, not 2 × 10 = 20×.'
      },
      {
        text: '10 times more acidic',
        isCorrect: false,
        explanation: 'Incorrect. A 10× difference corresponds to just 1 pH unit (e.g., pH 4 vs pH 5).'
      }
    ]
  },
  {
    id: 29,
    subject: 'chemistry',
    topicId: 'acid-base-ph',
    conceptCategory: 'Neutralization Reactions',
    difficulty: 'Foundation',
    question: 'When hydrochloric acid (HCl) reacts completely with sodium hydroxide (NaOH), what two products form?',
    options: [
      {
        text: 'Table salt (NaCl) and neutral water (H₂O)',
        isCorrect: true,
        explanation: 'Correct! Acid + Base → Salt + Water. H⁺ combines with OH⁻ to form H₂O.'
      },
      {
        text: 'Pure sodium metal and chlorine gas',
        isCorrect: false,
        explanation: 'Incorrect. Ions remain dissolved cleanly as harmless NaCl in water.'
      },
      {
        text: 'Carbon dioxide gas and solid carbon',
        isCorrect: false,
        explanation: 'Incorrect. Neither reactant contains carbon atoms.'
      },
      {
        text: 'Stronger acid and oxygen bubbles',
        isCorrect: false,
        explanation: 'Incorrect. Combining acid and base neutralizes both toward pH 7.'
      }
    ]
  },
  {
    id: 30,
    subject: 'chemistry',
    topicId: 'states-of-matter',
    conceptCategory: 'Latent Heat & Heating Curves',
    difficulty: 'Advanced',
    question: 'Why does a thermometer stay flat at 100°C while liquid water vigorously boils even though heat is continuously supplied?',
    options: [
      {
        text: 'Added thermal energy is spent breaking intermolecular attractions (latent heat) rather than raising kinetic speed.',
        isCorrect: true,
        explanation: 'Correct! During a phase change plateau, energy separates liquid molecules into gas without increasing average temperature.'
      },
      {
        text: 'The thermometer automatically stops measuring above 100°C.',
        isCorrect: false,
        explanation: 'Incorrect. Steam can easily exceed 100°C once all liquid has vaporized.'
      },
      {
        text: 'Water destroys heat energy whenever bubbles appear.',
        isCorrect: false,
        explanation: 'Incorrect. Energy is strictly conserved and stored as potential energy in separated gas molecules.'
      },
      {
        text: 'Boiling releases cold air from the container glass.',
        isCorrect: false,
        explanation: 'Incorrect. Heat enters continuously from the burner.'
      }
    ]
  },
  {
    id: 31,
    subject: 'chemistry',
    topicId: 'periodic-table-intro',
    conceptCategory: 'Groups & Valence Electrons',
    difficulty: 'Intermediate',
    question: 'Why do elements placed in the same vertical column (Group) of the periodic table share remarkably similar chemical reactivity?',
    options: [
      {
        text: 'They share the exact same number of outer valence electrons.',
        isCorrect: true,
        explanation: 'Correct! Outer valence electrons govern how atoms gain, lose, or share electrons during reactions.'
      },
      {
        text: 'They all have identical atomic masses and densities.',
        isCorrect: false,
        explanation: 'Incorrect. Atomic mass increases steadily going down every group.'
      },
      {
        text: 'They all contain the same total number of electron shells.',
        isCorrect: false,
        explanation: 'Incorrect. Horizontal rows (Periods) share the same shell count.'
      },
      {
        text: 'They all exist strictly as noble gases at room temperature.',
        isCorrect: false,
        explanation: 'Incorrect. Only Group 18 consists of noble gases.'
      }
    ]
  },
  {
    id: 32,
    subject: 'chemistry',
    topicId: 'chem-water-molecule',
    conceptCategory: 'Density of Ice & Hydrogen Bonds',
    difficulty: 'Foundation',
    question: 'Why does solid ice float on top of liquid water instead of sinking to the bottom of lakes in winter?',
    options: [
      {
        text: 'Hydrogen bonds lock freezing water into an open hexagonal crystal lattice that is less dense than liquid water.',
        isCorrect: true,
        explanation: 'Correct! Expansion during freezing traps extra space inside ice crystals, insulating aquatic life beneath the surface.'
      },
      {
        text: 'Ice contains tiny trapped pockets of pure helium gas.',
        isCorrect: false,
        explanation: 'Incorrect. Even bubble-free pure ice floats because its molecular lattice is less dense.'
      },
      {
        text: 'Cold water molecules shrink to zero mass below 4°C.',
        isCorrect: false,
        explanation: 'Incorrect. Mass stays completely conserved during freezing.'
      },
      {
        text: 'Liquid water repels all solids magnetically.',
        isCorrect: false,
        explanation: 'Incorrect. Most dense solids like rocks sink straight through water.'
      }
    ]
  },
  {
    id: 33,
    subject: 'chemistry',
    topicId: 'chem-ionic-covalent-bonds',
    conceptCategory: 'Ionic vs Covalent Bonds',
    difficulty: 'Foundation',
    question: 'What happens to valence electrons when sodium (metal) bonds with chlorine (nonmetal) to create table salt (NaCl)?',
    options: [
      {
        text: 'Sodium transfers one electron to chlorine, forming attracted Na⁺ and Cl⁻ ions.',
        isCorrect: true,
        explanation: 'Correct! Full electron transfer creates opposite charges held together by strong ionic attraction.'
      },
      {
        text: 'Sodium and chlorine share 4 equal covalent electron pairs.',
        isCorrect: false,
        explanation: 'Incorrect. Equal sharing happens between similar nonmetals, not metal + nonmetal pairs.'
      },
      {
        text: 'Protons jump from chlorine into sodium’s outer shell.',
        isCorrect: false,
        explanation: 'Incorrect. Protons remain locked inside atomic nuclei during chemical bonding.'
      },
      {
        text: 'Both atoms eject all electrons permanently into space.',
        isCorrect: false,
        explanation: 'Incorrect. Chlorine gains sodium’s outer electron to achieve a full octet.'
      }
    ]
  },
  {
    id: 34,
    subject: 'chemistry',
    topicId: 'chem-ionic-covalent-bonds',
    conceptCategory: 'Electrical Conductivity of Bonds',
    difficulty: 'Intermediate',
    question: 'Why does dissolved saltwater conduct electricity strongly while dissolved sugar water barely conducts at all?',
    options: [
      {
        text: 'Ionic salt dissociates into free-moving charged Na⁺ and Cl⁻ ions, while covalent sugar stays neutral.',
        isCorrect: true,
        explanation: 'Correct! Electric current in liquid solutions requires mobile charged particles (ions).'
      },
      {
        text: 'Sugar molecules permanently destroy batteries on contact.',
        isCorrect: false,
        explanation: 'Incorrect. Sugar is simply an uncharged covalent molecule.'
      },
      {
        text: 'Salt adds extra protons directly to copper wires.',
        isCorrect: false,
        explanation: 'Incorrect. Conduction in solution happens via dissolved ions carrying charge.'
      },
      {
        text: 'Saltwater has no water molecules inside it.',
        isCorrect: false,
        explanation: 'Incorrect. Water surrounds and separates the dissolved salt ions.'
      }
    ]
  },
  {
    id: 35,
    subject: 'chemistry',
    topicId: 'chem-balancing-equations',
    conceptCategory: 'Balancing Chemical Equations',
    difficulty: 'Intermediate',
    question: 'Which balanced equation correctly obeys Conservation of Mass for the combustion of methane (CH₄)?',
    options: [
      {
        text: 'CH₄ + 2O₂ → CO₂ + 2H₂O',
        isCorrect: true,
        explanation: 'Correct! Both sides contain exactly 1 Carbon, 4 Hydrogen, and 4 Oxygen atoms.'
      },
      {
        text: 'CH₄ + O₂ → CO₂ + H₂O',
        isCorrect: false,
        explanation: 'Incorrect. Unbalanced: left has 4 H and 2 O; right has 2 H and 3 O.'
      },
      {
        text: 'CH₄ + 3O₂ → CO₂ + 2H₂O',
        isCorrect: false,
        explanation: 'Incorrect. Left side carries 6 O atoms while right has only 4.'
      },
      {
        text: 'CH₄ + O₂ → CO₂ + H₂O₂',
        isCorrect: false,
        explanation: 'Incorrect. Changing subscript H₂O to H₂O₂ alters chemical identity (hydrogen peroxide).'
      }
    ]
  },
  {
    id: 36,
    subject: 'chemistry',
    topicId: 'chem-balancing-equations',
    conceptCategory: 'Coefficients vs Subscripts',
    difficulty: 'Foundation',
    question: 'When balancing a chemical equation, which rule must you ALWAYS follow?',
    options: [
      {
        text: 'Adjust only coefficients in front of formulas—never change subscripts inside a formula.',
        isCorrect: true,
        explanation: 'Correct! Subscripts define what chemical compound a molecule is; coefficients scale how many molecules participate.'
      },
      {
        text: 'Erase any oxygen atoms that appear uneven.',
        isCorrect: false,
        explanation: 'Incorrect. Atoms cannot vanish; Conservation of Mass requires exact counts.'
      },
      {
        text: 'Change subscripts freely until both sides match.',
        isCorrect: false,
        explanation: 'Incorrect. Altering subscripts invents different chemical substances.'
      },
      {
        text: 'Balance only the heaviest atom and ignore hydrogen.',
        isCorrect: false,
        explanation: 'Incorrect. Every single element must balance identically.'
      }
    ]
  },

  // ========================================================
  // EXPANDED PHYSICS QUESTIONS (8 MORE -> 13 TOTAL)
  // ========================================================
  {
    id: 37,
    subject: 'physics',
    topicId: 'electric-circuits',
    conceptCategory: 'Series vs Parallel Circuits',
    difficulty: 'Foundation',
    question: 'Why are homes and classrooms wired in PARALLEL circuits rather than one single series loop?',
    options: [
      {
        text: 'Each appliance receives full source voltage and stays on independently if another device breaks or switches off.',
        isCorrect: true,
        explanation: 'Correct! Parallel branches operate independently, preventing one burned-out bulb from darkening the entire building.'
      },
      {
        text: 'Series circuits cannot carry alternating current.',
        isCorrect: false,
        explanation: 'Incorrect. AC flows in series too, but one broken device opens the whole circuit.'
      },
      {
        text: 'Parallel circuits eliminate all electrical resistance completely.',
        isCorrect: false,
        explanation: 'Incorrect. Lower combined resistance occurs, but individual appliances still draw normal resistive current.'
      },
      {
        text: 'Series loops use no copper wire.',
        isCorrect: false,
        explanation: 'Incorrect. Both wiring layouts require conductive wires.'
      }
    ]
  },
  {
    id: 38,
    subject: 'physics',
    topicId: 'light-optics-refraction',
    conceptCategory: 'Lenses & Fiber Optics',
    difficulty: 'Intermediate',
    question: 'How do undersea fiber-optic cables transmit high-speed internet light pulses across curved oceans without leaking?',
    options: [
      {
        text: 'Total internal reflection traps light rays inside the denser glass core whenever they strike above the critical angle.',
        isCorrect: true,
        explanation: 'Correct! Light reflects cleanly off the inner glass boundary repeatedly across thousands of kilometers.'
      },
      {
        text: 'Gravity curves the laser downward inside hollow copper tubes.',
        isCorrect: false,
        explanation: 'Incorrect. Fiber-optic cables guide light optically via refractive index difference.'
      },
      {
        text: 'Sound waves carry the light inside ocean water.',
        isCorrect: false,
        explanation: 'Incorrect. Fiber transmits electromagnetic light pulses directly.'
      },
      {
        text: 'Batteries spaced every meter absorb and redraw photons.',
        isCorrect: false,
        explanation: 'Incorrect. Repeaters exist far apart, while internal reflection guides light continuously.'
      }
    ]
  },
  {
    id: 39,
    subject: 'physics',
    topicId: 'forces-newtons-laws',
    conceptCategory: 'Newton’s Second Law',
    difficulty: 'Foundation',
    question: 'A net force of 20 Newtons pushes a 4 kg lab cart across a smooth track. What is its acceleration (a = F / m)?',
    options: [
      {
        text: '5 m/s²',
        isCorrect: true,
        explanation: 'Correct! Using F = ma → a = 20 N / 4 kg = 5 m/s².'
      },
      {
        text: '80 m/s²',
        isCorrect: false,
        explanation: 'Incorrect. You multiplied F × m instead of dividing F / m.'
      },
      {
        text: '0.2 m/s²',
        isCorrect: false,
        explanation: 'Incorrect. You inverted the ratio (m / F).'
      },
      {
        text: '16 m/s²',
        isCorrect: false,
        explanation: 'Incorrect. Do not subtract mass from force.'
      }
    ]
  },
  {
    id: 40,
    subject: 'physics',
    topicId: 'phys-solar-system',
    conceptCategory: 'Orbital Equilibrium',
    difficulty: 'Intermediate',
    question: 'Why does Earth continuously orbit the Sun instead of flying straight off into deep space or crashing inward?',
    options: [
      {
        text: 'Its sideways tangential velocity balances the Sun’s inward gravitational pull in continuous free fall.',
        isCorrect: true,
        explanation: 'Correct! Gravity supplies the centripetal force constantly bending Earth’s straight-line inertia into an elliptical path.'
      },
      {
        text: 'Solar wind pushes Earth outward with equal force to gravity.',
        isCorrect: false,
        explanation: 'Incorrect. Solar wind radiation pressure is far too tiny to counteract gravity.'
      },
      {
        text: 'Magnetic iron poles keep Earth locked onto an invisible track.',
        isCorrect: false,
        explanation: 'Incorrect. Planetary orbits are governed overwhelmingly by gravitation.'
      },
      {
        text: 'Gravity stops working beyond the Moon’s orbit.',
        isCorrect: false,
        explanation: 'Incorrect. Gravity reaches infinitely, weakening with distance squared.'
      }
    ]
  },
  {
    id: 41,
    subject: 'physics',
    topicId: 'phys-simple-machines',
    conceptCategory: 'Mechanical Advantage & Work',
    difficulty: 'Foundation',
    question: 'Pushing a 300 N crate up a smooth 6-meter ramp to a height of 2 meters (IMA = 3) requires how much ideal effort force?',
    options: [
      {
        text: '100 N (one-third of the load weight, spread over 3× the distance)',
        isCorrect: true,
        explanation: 'Correct! Effort = Load / IMA = 300 N / 3 = 100 N. Total work remains 600 J either way.'
      },
      {
        text: '900 N (three times harder than lifting straight up)',
        isCorrect: false,
        explanation: 'Incorrect. Ramps reduce effort force, never triple it.'
      },
      {
        text: '300 N (no mechanical advantage at all)',
        isCorrect: false,
        explanation: 'Incorrect. Lifting vertically (IMA = 1) requires 300 N.'
      },
      {
        text: '0 N (machines require zero force)',
        isCorrect: false,
        explanation: 'Incorrect. Work W = F × d still requires non-zero pushing force.'
      }
    ]
  },
  {
    id: 42,
    subject: 'physics',
    topicId: 'phys-simple-machines',
    conceptCategory: 'Work & Efficiency',
    difficulty: 'Intermediate',
    question: 'Why is the actual efficiency of real-world pulleys and ramps ALWAYS slightly less than 100%?',
    options: [
      {
        text: 'Friction converts a portion of input work into unusable thermal heat.',
        isCorrect: true,
        explanation: 'Correct! Energy is conserved overall, so wasted friction heat reduces useful mechanical output.'
      },
      {
        text: 'Simple machines slowly destroy Newtons over time.',
        isCorrect: false,
        explanation: 'Incorrect. Force is not a stored substance that decays.'
      },
      {
        text: 'Gravity vanishes halfway up every ramp.',
        isCorrect: false,
        explanation: 'Incorrect. Gravity acts uniformly throughout.'
      },
      {
        text: 'Metal ramps absorb oxygen and stop working.',
        isCorrect: false,
        explanation: 'Incorrect. Efficiency loss is primarily due to surface friction.'
      }
    ]
  },
  {
    id: 43,
    subject: 'physics',
    topicId: 'phys-sound-waves',
    conceptCategory: 'Frequency vs Amplitude',
    difficulty: 'Foundation',
    question: 'When a violinist plays the exact same musical note much LOUDER, which wave property increases while pitch stays unchanged?',
    options: [
      {
        text: 'Amplitude increases while frequency stays constant.',
        isCorrect: true,
        explanation: 'Correct! Amplitude dictates loudness (wave energy), whereas frequency controls pitch (Hertz).'
      },
      {
        text: 'Frequency doubles while amplitude drops to zero.',
        isCorrect: false,
        explanation: 'Incorrect. Doubling frequency raises the pitch by one full octave.'
      },
      {
        text: 'Wave speed triples instantly across the room.',
        isCorrect: false,
        explanation: 'Incorrect. Sound speed depends on the medium and temperature, not loudness.'
      },
      {
        text: 'Sound turns into transverse electromagnetic light.',
        isCorrect: false,
        explanation: 'Incorrect. Sound remains a longitudinal pressure wave.'
      }
    ]
  },
  {
    id: 44,
    subject: 'physics',
    topicId: 'phys-sound-waves',
    conceptCategory: 'Acoustic Wave Medium',
    difficulty: 'Intermediate',
    question: 'Why is outer space virtually silent even during massive asteroid collisions?',
    options: [
      {
        text: 'Sound is a mechanical longitudinal wave requiring air or solid particles to transmit vibrations.',
        isCorrect: true,
        explanation: 'Correct! Empty vacuum lacks molecules to compress and expand, so acoustic waves cannot propagate.'
      },
      {
        text: 'Asteroids move too slowly to produce any vibration.',
        isCorrect: false,
        explanation: 'Incorrect. Collisions release tremendous kinetic energy, yet no medium carries the sound.'
      },
      {
        text: 'Cold temperatures permanently cancel all Hertz frequencies.',
        isCorrect: false,
        explanation: 'Incorrect. Cold alters sound speed slightly in air, whereas absence of air stops sound entirely.'
      },
      {
        text: 'Human ears only detect electromagnetic radiation.',
        isCorrect: false,
        explanation: 'Incorrect. Eyes detect EM light; ears detect mechanical pressure waves.'
      }
    ]
  },

  // ========================================================
  // EXPANDED MATHEMATICS QUESTIONS (8 MORE -> 13 TOTAL)
  // ========================================================
  {
    id: 45,
    subject: 'chemistry',
    topicId: 'math-ratios-chemistry',
    conceptCategory: 'Unit Rates & Scaling',
    difficulty: 'Foundation',
    question: 'A lab dye recipe uses 15 mL of blue concentrate for every 60 mL of water. How much concentrate is needed for 200 mL of water?',
    options: [
      {
        text: '50 mL (preserving the 1 : 4 ratio)',
        isCorrect: true,
        explanation: 'Correct! 15/60 simplifies to 1/4, and 1/4 of 200 mL equals 50 mL.'
      },
      {
        text: '45 mL',
        isCorrect: false,
        explanation: 'Incorrect. Check the unit rate: 60 ÷ 15 = 4, and 200 ÷ 4 = 50.'
      },
      {
        text: '80 mL',
        isCorrect: false,
        explanation: 'Incorrect. That exceeds the 1:4 proportion.'
      },
      {
        text: '100 mL',
        isCorrect: false,
        explanation: 'Incorrect. 100 mL corresponds to a 1:2 ratio, not 1:4.'
      }
    ]
  },
  {
    id: 46,
    subject: 'physics',
    topicId: 'math-motion-graphs',
    conceptCategory: 'Velocity–Time Area',
    difficulty: 'Advanced',
    question: 'A drone flies at a steady velocity of 6 m/s for 8 seconds. On a velocity–time graph, what geometric quantity equals total distance traveled?',
    options: [
      {
        text: 'The shaded area beneath the horizontal line: 6 × 8 = 48 meters.',
        isCorrect: true,
        explanation: 'Correct! Area under a velocity–time curve accumulates total displacement (width × height = time × velocity).'
      },
      {
        text: 'The slope of the horizontal line: 0 meters.',
        isCorrect: false,
        explanation: 'Incorrect. Slope on a velocity–time graph equals acceleration, not distance.'
      },
      {
        text: 'The vertical intercept divided by time: 0.75 meters.',
        isCorrect: false,
        explanation: 'Incorrect. Dividing speed by time yields acceleration.'
      },
      {
        text: 'The sum of coordinates: 6 + 8 = 14 meters.',
        isCorrect: false,
        explanation: 'Incorrect. Distance requires multiplying velocity by time.'
      }
    ]
  },
  {
    id: 47,
    subject: 'mathematics',
    topicId: 'math-platonic-solids',
    conceptCategory: 'Why Only 5 Platonic Solids Exist',
    difficulty: 'Advanced',
    question: 'Why is it geometrically impossible to construct a 6th Platonic solid out of regular hexagonal tiles?',
    options: [
      {
        text: 'Three hexagons meeting at a corner sum to 3 × 120° = 360°, lying flat instead of folding into a 3D corner.',
        isCorrect: true,
        explanation: 'Correct! A convex 3D polyhedron vertex requires face angles summing strictly LESS than 360°.'
      },
      {
        text: 'Hexagons cannot touch along straight edges.',
        isCorrect: false,
        explanation: 'Incorrect. Honeycombs prove hexagons tile flat planes seamlessly!'
      },
      {
        text: 'Hexagons have curved sides with no vertices.',
        isCorrect: false,
        explanation: 'Incorrect. Every hexagon has 6 straight edges and 6 corners.'
      },
      {
        text: 'Euler’s formula forbids any solid with more than 4 sides per face.',
        isCorrect: false,
        explanation: 'Incorrect. The dodecahedron uses 12 regular pentagons (5 sides each).'
      }
    ]
  },
  {
    id: 48,
    subject: 'mathematics',
    topicId: 'math-linear-functions',
    conceptCategory: 'Slope & Intercept Models',
    difficulty: 'Foundation',
    question: 'A heated water beaker starts at 20°C and warms evenly by 4°C per minute. Which linear equation models temperature T after m minutes?',
    options: [
      {
        text: 'T = 4m + 20',
        isCorrect: true,
        explanation: 'Correct! Rate of change (slope) is 4°C/min and starting value (y-intercept) is 20°C.'
      },
      {
        text: 'T = 20m + 4',
        isCorrect: false,
        explanation: 'Incorrect. That swaps the starting temperature with the warming rate.'
      },
      {
        text: 'T = 24m',
        isCorrect: false,
        explanation: 'Incorrect. Starting temperature does not multiply by elapsed minutes.'
      },
      {
        text: 'T = 4m − 20',
        isCorrect: false,
        explanation: 'Incorrect. The beaker begins at +20°C, not −20°C.'
      }
    ]
  },
  {
    id: 49,
    subject: 'mathematics',
    topicId: 'math-linear-functions',
    conceptCategory: 'Parallel Lines & Slope',
    difficulty: 'Intermediate',
    question: 'How do the graphs of y = 2x + 3 and y = 2x − 4 relate to each other on the coordinate plane?',
    options: [
      {
        text: 'They are strictly parallel lines because both share the exact same slope (m = 2) with different intercepts.',
        isCorrect: true,
        explanation: 'Correct! Equal slopes guarantee constant separation and zero intersection.'
      },
      {
        text: 'They cross perpendicularly at a 90° angle.',
        isCorrect: false,
        explanation: 'Incorrect. Perpendicular slopes are negative reciprocals (e.g., 2 and −½).'
      },
      {
        text: 'They intersect at the origin (0, 0).',
        isCorrect: false,
        explanation: 'Incorrect. Neither line passes through (0, 0).'
      },
      {
        text: 'The first curves upward while the second forms a flat horizontal line.',
        isCorrect: false,
        explanation: 'Incorrect. Both are straight slanted linear lines.'
      }
    ]
  },
  {
    id: 50,
    subject: 'mathematics',
    topicId: 'math-linear-functions',
    conceptCategory: 'Finding x-Intercepts',
    difficulty: 'Intermediate',
    question: 'At what coordinate point does the linear equation y = 3x − 6 cross the horizontal x-axis (x-intercept)?',
    options: [
      {
        text: '(2, 0)',
        isCorrect: true,
        explanation: 'Correct! Set y = 0 → 0 = 3x − 6 → 3x = 6 → x = 2.'
      },
      {
        text: '(0, −6)',
        isCorrect: false,
        explanation: 'Incorrect. (0, −6) is the vertical y-intercept, not the x-intercept.'
      },
      {
        text: '(−2, 0)',
        isCorrect: false,
        explanation: 'Incorrect. Substituting x = −2 gives y = −12.'
      },
      {
        text: '(6, 0)',
        isCorrect: false,
        explanation: 'Incorrect. Remember to divide 6 by slope 3.'
      }
    ]
  },
  {
    id: 51,
    subject: 'mathematics',
    topicId: 'math-probability-trees',
    conceptCategory: 'Compound Events (AND Rule)',
    difficulty: 'Foundation',
    question: 'You flip two fair coins in a row. Using a probability tree, what is the chance of getting Heads BOTH times?',
    options: [
      {
        text: '25% (0.5 × 0.5 = 0.25)',
        isCorrect: true,
        explanation: 'Correct! Multiply independent branch probabilities: ½ × ½ = ¼ = 25%.'
      },
      {
        text: '50% (just like one coin flip)',
        isCorrect: false,
        explanation: 'Incorrect. There are 4 equally likely outcomes: HH, HT, TH, TT—only 1 is HH.'
      },
      {
        text: '100% (0.5 + 0.5)',
        isCorrect: false,
        explanation: 'Incorrect. Never add probabilities for sequential AND events.'
      },
      {
        text: '75%',
        isCorrect: false,
        explanation: 'Incorrect. 75% is the probability of getting AT LEAST one Head.'
      }
    ]
  },
  {
    id: 52,
    subject: 'mathematics',
    topicId: 'math-probability-trees',
    conceptCategory: 'Dependent Draws & Sample Space',
    difficulty: 'Intermediate',
    question: 'A bag holds 3 red marbles and 2 blue marbles. You draw one red marble and DO NOT put it back. What is the probability the second marble is also red?',
    options: [
      {
        text: '2/4 = 50% (2 red left out of 4 remaining marbles)',
        isCorrect: true,
        explanation: 'Correct! Without replacement, both the numerator (red count) and denominator (total marbles) drop by 1.'
      },
      {
        text: '3/5 = 60% (unchanged odds)',
        isCorrect: false,
        explanation: 'Incorrect. That only applies when drawing WITH replacement (independent).'
      },
      {
        text: '3/4 = 75%',
        isCorrect: false,
        explanation: 'Incorrect. One red marble was already removed from the bag.'
      },
      {
        text: '1/5 = 20%',
        isCorrect: false,
        explanation: 'Incorrect. Only 4 marbles remain inside the bag.'
      }
    ]
  }
];

// Backwards-compatibility alias for the original Heart questions
export const HEART_QUIZ_QUESTIONS = ALL_SUBJECTS_QUIZ_QUESTIONS.filter(
  (q) => q.topicId === 'heart-exploration'
);
