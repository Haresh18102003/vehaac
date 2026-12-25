import { Subject3DVideo } from '../types';

export const SUBJECT_3D_VIDEOS: Subject3DVideo[] = [
  // ==========================================
  // BIOLOGY 3D LESSON SIMULATIONS
  // ==========================================
  {
    id: 'bio-heart-3d',
    title: '3D Human Heart: The Living Double Pump',
    subject: 'biology',
    grade: 'Grades 7–9',
    duration: '2:15',
    durationSeconds: 135,
    modelType: 'heart-3d',
    description: 'Explore a fully 3D pulsating human heart with anatomical cutaways showing the four muscular chambers, aortic arch, and dual blood circulation.',
    topics: ['Cardiac Chambers', 'Aorta & Vena Cava', 'Systole & Diastole', 'Hemodynamics'],
    keyTakeaway: 'The left ventricle has thick muscular walls to propel oxygenated blood to the whole body, while the right ventricle pumps gently to the lungs.',
    realWorldAnalogy: 'Two synchronized hydraulic water pumps working inside a compact engine house.',
    suggestedAIQuestion: 'Why does the left ventricle have to generate 5 times more pressure than the right ventricle in this 3D heart model?',
    narrationScript: [
      { timeSeconds: 0, text: 'Welcome to the 3D cardiac laboratory! Observe the synchronized rhythmic pumping of the human heart.' },
      { timeSeconds: 15, text: 'The blue-tinted right side collects oxygen-depleted blood returning from your body organs.' },
      { timeSeconds: 35, text: 'Notice how the right ventricle gently squeezes blood up the pulmonary trunk toward the lungs for gas exchange.' },
      { timeSeconds: 65, text: 'Freshly oxygenated bright-red blood returns into the left atrium and enters the heavy muscular left ventricle.' },
      { timeSeconds: 95, text: 'With high-pressure force, the left ventricle contracts, launching blood through the curving aortic arch.' },
      { timeSeconds: 120, text: 'This complete dual-circulation loop repeats approximately 100,000 times every single day!' }
    ]
  },
  {
    id: 'bio-chloroplast-3d',
    title: '3D Plant Chloroplast: Photosynthesis Engine',
    subject: 'biology',
    grade: 'Grades 6–7',
    duration: '2:00',
    durationSeconds: 120,
    modelType: 'chloroplast-3d',
    description: 'Explore the internal architecture of a chloroplast: double membranes, green stacked thylakoid discs (grana), stroma fluid, and sunlight photon absorption.',
    topics: ['Chloroplast Organelle', 'Thylakoid Grana', 'Stroma Fluid', 'Chlorophyll', 'Solar Light Reactions'],
    keyTakeaway: 'Chlorophyll pigments inside thylakoid membranes capture photons of sunlight to split water molecules, generating chemical energy and oxygen.',
    realWorldAnalogy: 'A microscopic solar-powered green bakery where sunlight and carbon dioxide bake fresh glucose loaves.',
    suggestedAIQuestion: 'How do the stacked thylakoid discs inside this 3D chloroplast maximize the amount of sunlight a plant can absorb?',
    narrationScript: [
      { timeSeconds: 0, text: 'Step inside the green powerhouse of plant cells: the 3D Chloroplast!' },
      { timeSeconds: 15, text: 'Notice the smooth outer membrane and the selectively permeable inner envelope.' },
      { timeSeconds: 35, text: 'The green stacks inside are thylakoids arranged like piles of coins called grana.' },
      { timeSeconds: 60, text: 'Golden incoming photon beams strike chlorophyll pigments embedded directly inside the thylakoid membranes.' },
      { timeSeconds: 85, text: 'Water molecules are split, releasing vital oxygen gas as a byproduct into the atmosphere.' },
      { timeSeconds: 105, text: 'In the surrounding stroma fluid, the Calvin cycle synthesizes energy-rich glucose sugar for the plant!' }
    ]
  },
  {
    id: 'bio-respiratory-lungs',
    title: '3D Respiratory System: Trachea, Bronchi & Alveoli',
    subject: 'biology',
    grade: 'Grades 7–9',
    duration: '2:10',
    durationSeconds: 130,
    modelType: 'respiratory-lungs-3d',
    description: 'Inspect the 3D airway tree from the cartilage-ringed trachea down through primary bronchi into expanding lungs and microscopic alveolar sacs with pulsating capillaries.',
    topics: ['Trachea & Cartilage Rings', 'Bronchial Tree', 'Lung Lobes', 'Alveolar Gas Exchange', 'Diaphragm Motion'],
    keyTakeaway: 'Millions of microscopic spherical alveoli create a huge surface area (the size of a tennis court) allowing oxygen to diffuse into blood capillaries in milliseconds.',
    realWorldAnalogy: 'An upside-down hollow tree where the trunk is the trachea and the leaves are microscopic air balloons wrapped in red and blue capillary yarn.',
    suggestedAIQuestion: 'Why are alveoli spherical shaped instead of flat tubes, and how does this help gas exchange in this 3D model?',
    narrationScript: [
      { timeSeconds: 0, text: 'Inhale! Here is the human respiratory system modeled in dynamic 3D space.' },
      { timeSeconds: 18, text: 'Air enters down the trachea, supported by strong C-shaped rings of cartilage so it never collapses.' },
      { timeSeconds: 40, text: 'The airway bifurcates into the left and right primary bronchi, entering the lung lobes.' },
      { timeSeconds: 65, text: 'Notice the rhythmic breathing expansion and contraction as the thoracic diaphragm moves.' },
      { timeSeconds: 90, text: 'At the branch tips sit clusters of microscopic alveoli, densely webbed by blue and red blood capillaries.' },
      { timeSeconds: 115, text: 'Oxygen molecules cross into red blood cells while carbon dioxide waste diffuses out to be exhaled.' }
    ]
  },
  {
    id: 'bio-cell-organelles',
    title: '3D Eukaryotic Cell: The Microscopic City',
    subject: 'biology',
    grade: 'Grades 5–6',
    duration: '2:20',
    durationSeconds: 140,
    modelType: 'cell-organelles-3d',
    description: 'Explore a cross-section of a living eukaryotic animal cell with central nucleus, nucleolus, folded endoplasmic reticulum, mitochondria, and Golgi body.',
    topics: ['Cell Membrane', 'Nucleus & DNA', 'Mitochondria Powerhouse', 'Endoplasmic Reticulum', 'Golgi Apparatus'],
    keyTakeaway: 'Organelles are specialized cellular machines enclosed in membranes that work together to synthesize proteins, generate ATP, and eliminate waste.',
    realWorldAnalogy: 'A bustling walled medieval city: city hall is the nucleus, power plants are mitochondria, and postal distribution is the Golgi apparatus.',
    suggestedAIQuestion: 'Why do mitochondria in this 3D cell model have deeply folded inner membranes called cristae?',
    narrationScript: [
      { timeSeconds: 0, text: 'Welcome into the fundamental unit of all complex life: a eukaryotic cell in full 3D!' },
      { timeSeconds: 20, text: 'Enclosing the cell is the flexible lipid bilayer membrane, guarding what enters and exits.' },
      { timeSeconds: 45, text: 'At the center lies the golden nucleus with nuclear pores, safeguarding the organism’s genetic chromosomes.' },
      { timeSeconds: 75, text: 'Notice the bean-shaped red mitochondria with folded cristae inside, converting food nutrients into ATP energy!' },
      { timeSeconds: 105, text: 'Surrounding the nucleus is the endoplasmic reticulum and Golgi complex, packaging proteins into transport vesicles.' },
      { timeSeconds: 125, text: 'Thousands of biochemical reactions occur simultaneously inside this microscopic metropolis every second!' }
    ]
  },
  {
    id: 'bio-dna-helix',
    title: '3D DNA Structure: The Code of Life',
    subject: 'biology',
    grade: 'Grades 6–9',
    duration: '2:00',
    durationSeconds: 120,
    modelType: 'dna-helix',
    description: 'Rotate and inspect the iconic 3D double helix discovered by Watson, Crick, and Franklin, displaying nitrogenous base pairing (A-T, G-C).',
    topics: ['Double Helix', 'Nucleotides', 'Adenine & Thymine', 'Guanine & Cytosine', 'Hydrogen Bonds'],
    keyTakeaway: 'Base pairing is strict: Adenine always pairs with Thymine (2 hydrogen bonds), and Guanine with Cytosine (3 hydrogen bonds).',
    realWorldAnalogy: 'A spiral twisting staircase where each step is made of two interlocking puzzle pieces.',
    suggestedAIQuestion: 'How does the complementary base pairing of DNA allow cells to replicate their genetic code without errors?',
    narrationScript: [
      { timeSeconds: 0, text: 'Here is Deoxyribonucleic Acid, or DNA: the microscopic instruction manual for every living organism.' },
      { timeSeconds: 20, text: 'Notice the two spiraling ribbons on the outside. These are the sugar-phosphate backbones running antiparallel.' },
      { timeSeconds: 45, text: 'The colorful rungs inside are nitrogenous bases: Adenine in red pairs strictly with Thymine in green.' },
      { timeSeconds: 75, text: 'Guanine in blue pairs with Cytosine in yellow, linked by invisible electrostatic hydrogen bonds.' },
      { timeSeconds: 105, text: 'During cell division, enzymes unzip these rungs to copy each strand with astounding precision!' }
    ]
  },

  // ==========================================
  // CHEMISTRY 3D LESSON SIMULATIONS
  // ==========================================
  {
    id: 'chem-acid-base-ph',
    title: '3D Acid-Base Lab: Reaction Flask & Universal Indicator',
    subject: 'chemistry',
    grade: 'Grades 7–8',
    duration: '2:05',
    durationSeconds: 125,
    modelType: 'acid-base-ph-3d',
    description: 'Mix acids and bases inside a 3D Erlenmeyer flask on a laboratory magnetic stirrer, watching dynamic liquid color shifts across the pH 1 to 14 spectrum.',
    topics: ['Universal Indicator', 'pH 1-14 Scale', 'Hydronium vs Hydroxide', 'Neutralization', 'Magnetic Lab Stirrer'],
    keyTakeaway: 'Acids release hydrogen ions (H+) turning indicators red, while bases accept protons or release OH- ions turning indicators violet-blue. Neutral pH 7 is green.',
    realWorldAnalogy: 'A color-changing mood ring for chemical liquids that reveals how sour or soapy the solution is.',
    suggestedAIQuestion: 'What chemical event happens at molecular level when an acid and base neutralize each other at exactly pH 7?',
    narrationScript: [
      { timeSeconds: 0, text: 'Step into the virtual chemistry laboratory! On the lab bench sits a 3D Erlenmeyer flask with active stirring.' },
      { timeSeconds: 18, text: 'As hydrochloric acid is added, universal indicator turns bright scarlet red, registering pH 1 to 3.' },
      { timeSeconds: 42, text: 'Notice the magnetic stir bar spinning rapidly, dispersing bubbles and ions throughout the liquid volume.' },
      { timeSeconds: 70, text: 'As alkaline sodium hydroxide is titrated in, notice the rapid neutralization transition through emerald green at pH 7.' },
      { timeSeconds: 95, text: 'Adding excess base shifts the solution to deep royal purple, indicating a high concentration of hydroxide ions.' },
      { timeSeconds: 115, text: 'Acids and bases neutralize to produce harmless water and crystalline mineral salt!' }
    ]
  },
  {
    id: 'chem-states-matter',
    title: '3D States of Matter: Molecular Thermal Motion',
    subject: 'chemistry',
    grade: 'Grades 5–6',
    duration: '1:55',
    durationSeconds: 115,
    modelType: 'states-of-matter-3d',
    description: 'Control thermal heat inside a transparent 3D container, observing molecules transition from rigid vibrating Solid lattice to fluid Liquid to bouncing Gas particles.',
    topics: ['Solid, Liquid, Gas', 'Thermal Kinetic Energy', 'Melting & Boiling Points', 'Intermolecular Forces', 'Phase Transitions'],
    keyTakeaway: 'Temperature is a measure of average molecular kinetic energy! Heating doesn’t change the molecules themselves; it changes how fast they vibrate and move apart.',
    realWorldAnalogy: 'Students in a gym: sitting quietly in assigned chairs (solid), walking in a crowded hallway (liquid), or sprinting randomly in open field (gas).',
    suggestedAIQuestion: 'Why does ice take up more space than liquid water even though solid molecules usually pack closer together?',
    narrationScript: [
      { timeSeconds: 0, text: 'Here is a 3D chamber of molecules undergoing thermal phase transitions.' },
      { timeSeconds: 18, text: 'At low temperatures in the solid state, molecules form a tightly locked, vibrating crystalline lattice.' },
      { timeSeconds: 45, text: 'As heat increases from the burner below, molecular kinetic energy breaks the rigid bonds: melting begins!' },
      { timeSeconds: 70, text: 'In the liquid state, molecules stay closely packed together but are free to slide and tumble over one another.' },
      { timeSeconds: 95, text: 'At boiling point, thermal energy overcomes intermolecular attraction completely: gas molecules bounce at high speeds!' }
    ]
  },
  {
    id: 'chem-bohr-atom',
    title: '3D Rutherford-Bohr Atom: Nucleus & Electron Shells',
    subject: 'chemistry',
    grade: 'Grades 8–9',
    duration: '1:50',
    durationSeconds: 110,
    modelType: 'bohr-atom',
    description: 'Inspect a 3D carbon atom featuring packed nuclear protons and neutrons surrounded by orbiting electrons in discrete energy shells.',
    topics: ['Protons & Neutrons', 'Electrons', 'Valence Shells', 'Atomic Number', 'Electrostatic Attraction'],
    keyTakeaway: 'Atoms are mostly empty space! The tiny dense nucleus holds 99.9% of the mass, while electrons orbit in high-speed energy levels.',
    realWorldAnalogy: 'A marble sitting in the center of a football stadium, with buzzing gnats orbiting the top stadium rows.',
    suggestedAIQuestion: 'Why don’t negatively charged electrons crash directly into the positively charged protons in the nucleus?',
    narrationScript: [
      { timeSeconds: 0, text: 'Step inside the atomic realm! This is a 3D model of a Carbon atom, the foundational element of all known life.' },
      { timeSeconds: 20, text: 'At the exact center is the nucleus: 6 positive protons (red) and 6 neutral neutrons (silver) bound by the strong nuclear force.' },
      { timeSeconds: 50, text: 'Surrounding the nucleus is the inner K-shell containing 2 electrons revolving at phenomenal speeds.' },
      { timeSeconds: 80, text: 'Further out is the valence L-shell holding 4 electrons. These outer electrons allow carbon to form four stable chemical bonds!' },
      { timeSeconds: 100, text: 'Notice how vast the empty space is between the nucleus and the orbiting electron cloud.' }
    ]
  },
  {
    id: 'chem-water-molecule',
    title: '3D Water (H₂O) Molecule: Covalent Dipole Bonds',
    subject: 'chemistry',
    grade: 'Grades 7–9',
    duration: '1:45',
    durationSeconds: 105,
    modelType: 'water-molecule',
    description: 'Visualize the bent 104.5° geometry of H₂O, electronegativity differences, and the polar dipole that gives water its unique life-giving properties.',
    topics: ['Covalent Bonds', 'Bent Geometry 104.5°', 'Electronegativity', 'Polar Dipole', 'Hydrogen Bonding'],
    keyTakeaway: 'Oxygen pulls electrons closer than hydrogen, giving oxygen a partial negative charge (δ-) and hydrogen a partial positive charge (δ+).',
    realWorldAnalogy: 'A Mickey Mouse head where the ears have positive charges and the chin has a negative charge, acting like a tiny magnet.',
    suggestedAIQuestion: 'How does water’s 104.5° bent polar shape explain why ice floats on liquid water?',
    narrationScript: [
      { timeSeconds: 0, text: 'Behold the universal solvent: a single molecule of water, H₂O.' },
      { timeSeconds: 20, text: 'One central Oxygen atom in red is covalently bonded to two Hydrogen atoms in white.' },
      { timeSeconds: 45, text: 'Notice the angle: it is not straight! The two unshared electron pairs push the hydrogens into a bent 104.5-degree angle.' },
      { timeSeconds: 70, text: 'Oxygen is strongly electronegative, hoarding shared electrons to create a negative dipole on top and positive dipoles on the hydrogen ears.' },
      { timeSeconds: 95, text: 'This polarity causes water molecules to stick to each other, creating surface tension and capillary action in plants!' }
    ]
  },

  // ==========================================
  // PHYSICS 3D LESSON SIMULATIONS
  // ==========================================
  {
    id: 'phys-electric-circuit',
    title: '3D Electric Circuit: Series vs Parallel Breadboard',
    subject: 'physics',
    grade: 'Grades 6–8',
    duration: '2:15',
    durationSeconds: 135,
    modelType: 'electric-circuit-3d',
    description: 'Examine a 3D electronic circuit breadboard with battery cell, brass knife switch, filament lightbulbs, and glowing streams of flowing electron charges.',
    topics: ['Current & Voltage', 'Series & Parallel', 'Knife Switch', 'Filament Lightbulb', 'Ohm’s Law V=IR'],
    keyTakeaway: 'Current flows in a closed loop! When the switch closes, potential difference drives negative electrons through conductors to light up the incandescent filament.',
    realWorldAnalogy: 'A closed water canal with a pump (battery), a valve (switch), and a paddle waterwheel (lightbulb).',
    suggestedAIQuestion: 'Why does opening the knife switch instantly turn off all lightbulbs in this 3D series circuit?',
    narrationScript: [
      { timeSeconds: 0, text: 'Welcome to the 3D circuit laboratory! On the breadboard rests a DC power supply battery, switch, and lamp.' },
      { timeSeconds: 20, text: 'When the brass knife switch is open, the conductive circuit path is broken and current cannot flow.' },
      { timeSeconds: 45, text: 'Watch as the switch snaps closed! Electric potential difference propels electrons through the copper wiring.' },
      { timeSeconds: 75, text: 'High electrical resistance inside the tungsten lamp filament generates intense thermal heat and visible light emissions!' },
      { timeSeconds: 105, text: 'Notice the flowing particle sparks indicating the drift velocity of charge carriers around the loop.' }
    ]
  },
  {
    id: 'phys-optics-refraction',
    title: '3D Optics Bench: Laser Refraction & Prisms',
    subject: 'physics',
    grade: 'Grades 8–9',
    duration: '2:00',
    durationSeconds: 120,
    modelType: 'optics-refraction-3d',
    description: 'Fire a 3D laser beam through a glass triangular prism and biconvex lens, demonstrating Snell’s Law, refractive index, focal points, and chromatic dispersion.',
    topics: ['Snell’s Law', 'Refraction & Lenses', 'Glass Triangular Prism', 'Focal Point', 'Speed of Light in Glass'],
    keyTakeaway: 'Light slows down when entering denser materials like glass, bending toward the surface normal. Different wavelengths bend at different angles, creating a rainbow spectrum.',
    realWorldAnalogy: 'A lawnmower rolling from a smooth sidewalk onto thick grass: when one wheel hits grass first, the entire mower pivots and changes direction.',
    suggestedAIQuestion: 'How does Snell’s Law calculate the exact angle of refraction when light enters this 3D glass prism?',
    narrationScript: [
      { timeSeconds: 0, text: 'Power up the laser! This is an interactive 3D optics demonstration bench.' },
      { timeSeconds: 20, text: 'A concentrated light ray travels through air and encounters a dense crown-glass triangular prism.' },
      { timeSeconds: 45, text: 'Because glass is optically denser than air, light slows down from 300,000 to 200,000 km/s, bending at the interface!' },
      { timeSeconds: 75, text: 'Upon exiting the second face, the beam disperses into its constituent spectral frequencies: red, green, and violet.' },
      { timeSeconds: 105, text: 'Next to it, a biconvex lens bends parallel rays inward, converging them to an intensely sharp focal point!' }
    ]
  },
  {
    id: 'phys-newtons-cradle',
    title: '3D Newton’s Cradle: Momentum & Energy Conservation',
    subject: 'physics',
    grade: 'Grades 5–7',
    duration: '1:50',
    durationSeconds: 110,
    modelType: 'newtons-cradle-3d',
    description: 'Observe 5 suspended steel pendulum balls swinging in harmonic collision, demonstrating conservation of linear momentum ($p = mv$) and kinetic energy.',
    topics: ['Newton’s Third Law', 'Conservation of Momentum', 'Elastic Collisions', 'Kinetic vs Potential Energy', 'Inertia'],
    keyTakeaway: 'In an elastic collision, total momentum and total kinetic energy are conserved. The impact shockwave travels through the stationary center balls to propel the end ball.',
    realWorldAnalogy: 'A line of pool billiard balls: striking the first ball shoots the last ball away, leaving the balls in the middle motionless.',
    suggestedAIQuestion: 'Why does pulling and releasing two balls from one side cause exactly two balls to fly out from the opposite side in this 3D cradle?',
    narrationScript: [
      { timeSeconds: 0, text: 'Pull back the first steel pendulum ball and let go! Welcome to Newton’s famous cradle.' },
      { timeSeconds: 20, text: 'Gravitational potential energy converts smoothly into maximum kinetic energy at the bottom of the swing.' },
      { timeSeconds: 45, text: 'CLACK! The first ball impacts the row. Notice how the three center balls remain virtually motionless!' },
      { timeSeconds: 75, text: 'A compression shockwave propagates through the atoms of the steel, transferring momentum directly to the far end ball.' },
      { timeSeconds: 95, text: 'As Newton’s Third Law dictates: for every action force, there is an equal and opposite reaction force.' }
    ]
  },
  {
    id: 'phys-solar-system',
    title: '3D Solar System: Gravitational Orbits & Kepler’s Laws',
    subject: 'physics',
    grade: 'Grades 5–8',
    duration: '2:20',
    durationSeconds: 140,
    modelType: 'solar-system',
    description: 'Watch the Sun and the inner planets revolve in 3D gravitational space, illustrating Kepler’s laws and orbital velocity differentials.',
    topics: ['Gravity', 'Orbital Velocity', 'Kepler’s Laws', 'Planetary Motion', 'Centripetal Force'],
    keyTakeaway: 'Planets closer to the Sun (like Mercury) orbit significantly faster because the Sun’s gravitational pull is vastly stronger at shorter distances.',
    realWorldAnalogy: 'Swinging a tetherball on a short string vs a long rope: short strings whip around much faster to balance the pull.',
    suggestedAIQuestion: 'Why does Mercury complete an orbit in only 88 days while Earth takes 365 days?',
    narrationScript: [
      { timeSeconds: 0, text: 'Look down upon our inner solar neighborhood from interplanetary space!' },
      { timeSeconds: 20, text: 'At the center burns the Sun, possessing 99.8% of all the mass in the entire solar system.' },
      { timeSeconds: 45, text: 'Innermost Mercury zips past at nearly 47 kilometers per second, completing an orbit in just 88 days.' },
      { timeSeconds: 75, text: 'Venus, Earth with its orbiting Moon, and rust-colored Mars follow in harmonious elliptical paths.' },
      { timeSeconds: 105, text: 'As Kepler discovered, gravitational force drops with the square of the distance, slowing down outer worlds.' },
      { timeSeconds: 130, text: 'Gravity provides the exact centripetal acceleration needed to keep each world in eternal free-fall.' }
    ]
  },
  {
    id: 'phys-em-wave',
    title: '3D Electromagnetic Wave: Light & Field Oscillation',
    subject: 'physics',
    grade: 'Grades 7–9',
    duration: '1:55',
    durationSeconds: 115,
    modelType: 'em-wave',
    description: 'Watch light propagate through space as mutually perpendicular Electric (E-field) and Magnetic (B-field) waves oscillating at 90 degrees.',
    topics: ['Electromagnetic Spectrum', 'Transverse Waves', 'Electric & Magnetic Fields', 'Speed of Light c', 'Wavelength & Frequency'],
    keyTakeaway: 'Light requires no medium to travel through! A changing electric field generates a magnetic field, which in turn regenerates the electric field.',
    realWorldAnalogy: 'Two synchronized acrobats holding hands at right angles, leaping forward forever in the vacuum of space.',
    suggestedAIQuestion: 'How can an electromagnetic wave travel through the total vacuum of deep space without any air or water?',
    narrationScript: [
      { timeSeconds: 0, text: 'What is light? Here is an electromagnetic wave traveling through the cosmos at 300,000 kilometers per second!' },
      { timeSeconds: 25, text: 'The red vertical sine wave represents the oscillating Electric Field on the vertical Y-axis.' },
      { timeSeconds: 55, text: 'Perpendicular to it on the horizontal Z-axis is the blue Magnetic Field, oscillating in perfect lockstep at 90 degrees.' },
      { timeSeconds: 85, text: 'As James Clerk Maxwell proved, an oscillating electric field creates a magnetic field, and vice versa.' },
      { timeSeconds: 105, text: 'This self-sustaining oscillation is what allows sunlight and radio signals to cross millions of miles of empty space!' }
    ]
  },

  // ==========================================
  // MATHEMATICS 3D LESSON SIMULATIONS
  // ==========================================
  {
    id: 'math-chemical-ratios',
    title: '3D Chemistry: Stoichiometric Ratios & Balance Scale',
    subject: 'chemistry',
    grade: 'Grades 7–8',
    duration: '2:00',
    durationSeconds: 120,
    modelType: 'chemical-ratios-3d',
    description: 'Explore proportional reasoning in science with 3D graduated cylinders and an animated mechanical balance scale showing 2:1 molecular stoichiometry ($2H_2 + O_2 \\rightarrow 2H_2O$).',
    topics: ['Ratios & Proportions', 'Stoichiometry 2:1', 'Balance Scale Physics', 'Conservation of Mass', 'Unit Conversion'],
    keyTakeaway: 'Chemical equations are mathematical proportion balances: the number of atoms on the reactant side must exactly equal the product side.',
    realWorldAnalogy: 'A bicycle factory: you always need exactly 2 wheels for every 1 frame to build 1 complete bicycle.',
    suggestedAIQuestion: 'How does proportional reasoning ensure chemical engineers don’t waste expensive raw materials in manufacturing?',
    narrationScript: [
      { timeSeconds: 0, text: 'Mathematics is the language of scientific laboratories! Here is a 3D stoichiometric ratio scale.' },
      { timeSeconds: 20, text: 'Observe the balance fulcrum: to synthesize water, we must combine Hydrogen and Oxygen in an exact 2-to-1 ratio.' },
      { timeSeconds: 50, text: 'Two diatomic hydrogen molecules balance with one diatomic oxygen molecule.' },
      { timeSeconds: 80, text: 'Notice the graduated measuring cylinders: scaling up the reactants from grams to kilograms preserves the exact mathematical ratio!' },
      { timeSeconds: 105, text: 'Conservation of mass is verified: not a single atom is lost or gained in the reaction.' }
    ]
  },
  {
    id: 'math-motion-graphs',
    title: '3D Kinematics: Distance-Time & Velocity-Time Curves',
    subject: 'physics',
    grade: 'Grades 6–8',
    duration: '2:10',
    durationSeconds: 130,
    modelType: 'motion-graphs-3d',
    description: 'A 3D kinetic vehicle accelerates along a test track while generating real-time distance-time ($s=0.5at^2$) and velocity-time ($v=at$) mathematical curve ribbons in 3D coordinate space.',
    topics: ['Slope & Rate of Change', 'Distance vs Time Curves', 'Velocity Vectors', 'Quadratic Acceleration', 'Coordinate Plotting'],
    keyTakeaway: 'The slope of a distance-time graph represents speed (velocity), and the slope of a velocity-time graph represents acceleration!',
    realWorldAnalogy: 'Looking at the speedometer and odometer of a sports car while riding a curved roller coaster.',
    suggestedAIQuestion: 'Why does steady acceleration create a parabolic curve on a distance-time graph instead of a straight line?',
    narrationScript: [
      { timeSeconds: 0, text: 'Watch mathematics leap off the graph paper! A kinetic vehicle begins moving down a 3D track.' },
      { timeSeconds: 22, text: 'As the vehicle travels with constant speed, the green line traces a steady linear slope.' },
      { timeSeconds: 50, text: 'Now the vehicle accelerates! The distance-time curve bends upward into a quadratic parabola.' },
      { timeSeconds: 80, text: 'Look at the vertical slope tangent: the steeper the angle, the higher the instantaneous velocity!' },
      { timeSeconds: 110, text: 'By graphing motion in 3D space, mathematicians and physics engineers can predict rocket trajectories with pinpoint accuracy!' }
    ]
  },
  {
    id: 'math-platonic-solids',
    title: '3D Platonic Solids: Spatial Symmetry & Polyhedra',
    subject: 'mathematics',
    grade: 'Grades 6–9',
    duration: '2:10',
    durationSeconds: 130,
    modelType: 'platonic-solids',
    description: 'Interact with the 5 regular convex polyhedra in 3D: Tetrahedron, Cube, Octahedron, Dodecahedron, and Icosahedron, proving Euler’s formula V - E + F = 2.',
    topics: ['Platonic Solids', 'Euler’s Formula', 'Spatial Symmetry', 'Faces, Edges, Vertices', 'Regular Polygons'],
    keyTakeaway: 'There are ONLY 5 regular Platonic solids in all of geometry because identical regular polygon faces cannot meet around a vertex in any other combination.',
    realWorldAnalogy: 'The fundamental geometric dice of the universe, each with perfect rotational balance.',
    suggestedAIQuestion: 'Why is it mathematically impossible to have a 6th regular Platonic solid in three dimensions?',
    narrationScript: [
      { timeSeconds: 0, text: 'Welcome to spatial geometry! There are only five regular Platonic solids in the entire universe.' },
      { timeSeconds: 20, text: 'First is the Tetrahedron with 4 triangular faces. Notice every face is an equilateral triangle and every vertex connects 3 faces.' },
      { timeSeconds: 45, text: 'Next is the familiar Hexahedron (Cube) with 6 square faces, and the Octahedron with 8 triangular faces.' },
      { timeSeconds: 75, text: 'Behold the Dodecahedron: 12 regular pentagons fitting together in breathtaking mathematical symmetry.' },
      { timeSeconds: 100, text: 'Finally, the Icosahedron has 20 triangular faces, commonly seen in modern virus capsids and soccer ball structures.' },
      { timeSeconds: 120, text: 'Every one of these shapes obeys Euler’s formula: Vertices minus Edges plus Faces ALWAYS equals 2!' }
    ]
  },
  {
    id: 'math-vector-plane',
    title: '3D Vectors & Coordinate Space: R³ Geometry',
    subject: 'mathematics',
    grade: 'Grades 7–9',
    duration: '2:00',
    durationSeconds: 120,
    modelType: 'vector-plane',
    description: 'Explore the 3D Cartesian coordinate system (X, Y, Z axes) with dynamic vector addition, spatial displacement, and a parametric mathematical surface.',
    topics: ['3D Coordinates (X, Y, Z)', 'Vector Magnitude', 'Vector Addition', 'Resultant Vector', 'Parametric Surfaces'],
    keyTakeaway: 'A vector in 3D space possesses both magnitude (length calculated with the 3D Pythagorean theorem) and spatial direction.',
    realWorldAnalogy: 'Navigating a drone in an open park: how many meters forward (X), how many meters right (Y), and how many meters up into the sky (Z).',
    suggestedAIQuestion: 'How does the 3D Pythagorean theorem calculate the exact distance between two points in 3D coordinate space?',
    narrationScript: [
      { timeSeconds: 0, text: 'Step beyond flat 2D paper into three-dimensional Cartesian vector space: R-cubed!' },
      { timeSeconds: 20, text: 'The red axis is X (length), the green axis is Y (height), and the blue axis is Z (depth).' },
      { timeSeconds: 45, text: 'Observe vector A in gold and vector B in cyan. By placing vector B at the tip of vector A, we perform vector addition.' },
      { timeSeconds: 75, text: 'The bright magenta arrow is the Resultant Vector, connecting the origin directly to the final coordinate.' },
      { timeSeconds: 105, text: 'Notice the undulating wave grid underneath: this is a 3D parametric surface defined by z = sin(x) * cos(y)!' }
    ]
  }
];
