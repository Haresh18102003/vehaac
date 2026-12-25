import { CloudLessonSeed } from '../types';

export const OFFICIAL_CLOUD_LESSONS: CloudLessonSeed[] = [
  // ==================== BIOLOGY (6) ====================
  {
    id: 'heart-exploration',
    title: 'Explore the Human Heart: The Double-Pump Engine',
    subject: 'biology',
    grade: '7–9',
    difficulty: 'Intermediate',
    durationMinutes: 15,
    summary:
      'Trace oxygenated and deoxygenated blood through all four chambers, one-way valves, and the pulmonary and systemic circuits powering every cell.',
    contentMarkdown: `## Why the Heart Is a Double Pump
The human heart is a muscular organ roughly the size of a closed fist that beats around 100,000 times each day. Rather than moving blood through a single loop, mammals rely on a **double circulatory system** divided by the thick muscular **septum**.

- **Right side (pulmonary circuit):** Receives low-oxygen blood from the body via the vena cava and pumps it at gentle pressure to the lungs so red blood cells can pick up oxygen and release carbon dioxide.
- **Left side (systemic circuit):** Receives oxygen-rich blood returning from the lungs and drives it through the aorta to every tissue from head to toe.

## Chambers, Valves, and Pressure
The upper chambers (**atria**) act as receiving bays, while the lower chambers (**ventricles**) provide pumping power. Because the left ventricle must push blood across the entire body, its muscular wall is roughly **three times thicker** than the right ventricle's wall.

Four one-way valves—the **tricuspid**, **pulmonary**, **mitral (bicuspid)**, and **aortic** valves—snap shut to prevent backward flow. The classic "lub-dub" heartbeat sound comes from the coordinated closing of these valves, not from the muscle contracting alone.

## Connecting Structure to Function
Every beat alternates between **systole** (contraction and ejection) and **diastole** (relaxation and filling). Elastic arteries stretch to absorb pressure surges, capillaries slow flow to a single-file crawl for gas exchange, and veins rely on pocket valves plus skeletal muscle contractions to return blood upward against gravity.`,
    objectives: [
      'Distinguish between the pulmonary and systemic blood circuits.',
      'Explain why the left ventricular myocardium is thicker than the right.',
      'Sequence blood flow through all four chambers and four heart valves.',
    ],
    keyPoints: [
      'Septum keeps oxygen-rich and oxygen-poor blood completely separate.',
      'Arteries carry blood away from the heart; veins carry blood toward it.',
      'Lub = AV valves closing; Dub = semilunar valves closing.',
      'Average resting cardiac output is roughly 5 liters per minute.',
    ],
    tags: ['Anatomy', 'Circulation', 'Double Pump', 'Cardiovascular'],
    relatedLabId: 'heart-exploration',
    relatedVideoId: 'bio-heart-3d',
  },
  {
    id: 'plant-photosynthesis',
    title: 'Photosynthesis & Chloroplast Energy Factory',
    subject: 'biology',
    grade: '6–7',
    difficulty: 'Foundation',
    durationMinutes: 12,
    summary:
      'Discover how chloroplasts capture photons inside thylakoid stacks, split water molecules, release oxygen, and assemble glucose in the stroma.',
    contentMarkdown: `## Turning Sunlight into Stored Chemical Energy
Photosynthesis is the biochemical foundation of nearly every food web on Earth. Inside green leaf cells, organelles called **chloroplasts** convert radiant energy from sunlight into chemical bond energy locked inside **glucose**.

$$6CO_2 + 6H_2O + \\text{light energy} \\rightarrow C_6H_{12}O_6 + 6O_2$$

## Two Coordinated Stages
- **Light-Dependent Reactions (Thylakoid Membranes):** Chlorophyll absorbs red and blue wavelengths while reflecting green light. Photons energize electrons, split water ($H_2O$) into oxygen gas ($O_2$) and hydrogen ions, and charge energy carriers **ATP** and **NADPH**.
- **Calvin Cycle (Stroma):** Without directly needing sunlight, enzymes fix carbon dioxide ($CO_2$) from leaf stomata using ATP and NADPH to build three-carbon sugars that combine into glucose, starch, and cellulose.

## Limiting Factors in Nature
Plant growth rate is governed by the scarcest resource: **light intensity**, **carbon dioxide concentration**, or **temperature**. On hot, dry days, leaves partially close their stomata to conserve water, temporarily slowing gas intake and photosynthesis.`,
    objectives: [
      'State the balanced word and chemical equations for photosynthesis.',
      'Compare the roles of thylakoid membranes and the stroma.',
      'Identify how light, CO2, and temperature limit photosynthesis rate.',
    ],
    keyPoints: [
      'Chlorophyll absorbs blue and red light and reflects green.',
      'Oxygen released during photosynthesis comes from splitting water.',
      'Stomata regulate CO2 entry and water vapor exit.',
      'Glucose fuels cellular respiration and builds plant cellulose.',
    ],
    tags: ['Botany', 'Chloroplast', 'Energy Flow', 'Ecology'],
    relatedLabId: 'plant-photosynthesis',
    relatedVideoId: 'bio-chloroplast-3d',
  },
  {
    id: 'respiratory-gas-exchange',
    title: 'The Human Respiratory System & Alveoli',
    subject: 'biology',
    grade: '7–9',
    difficulty: 'Intermediate',
    durationMinutes: 14,
    summary:
      'See how pressure changes created by the diaphragm pull air through the bronchial tree into millions of capillary-wrapped alveoli for diffusion.',
    contentMarkdown: `## Breathing Mechanics: Pressure Drives Airflow
Your lungs have no muscles of their own. Instead, inhalation and exhalation obey **Boyle's Law**—changing chest cavity volume changes internal air pressure.

- **Inhalation:** The dome-shaped **diaphragm** contracts and flattens downward while rib muscles lift upward. Chest volume rises, lung pressure drops slightly below atmospheric pressure, and air rushes in.
- **Exhalation:** The diaphragm relaxes upward, shrinking chest volume. Elastic lung tissue recoils, pressure rises above atmospheric pressure, and carbon dioxide-rich air flows out.

## The Alveolar Gas Exchange Surface
At the tips of tiny bronchioles sit roughly **300–500 million alveoli**—microscopic air sacs that unfold to nearly the surface area of a tennis court. Each alveolus has a wall just one cell thick coated in **surfactant**, preventing collapse from surface tension.

## Passive Diffusion Across Membranes
Because incoming air holds more oxygen than returning capillary blood, oxygen passively diffuses into red blood cells and binds **hemoglobin**. Meanwhile, carbon dioxide flows in the opposite direction—from high concentration in blood to low concentration in alveolar air—without spending ATP.`,
    objectives: [
      'Explain how diaphragm contraction creates negative pressure to inhale.',
      'Describe three structural adaptations of alveoli for rapid gas exchange.',
      'Contrast oxygen and carbon dioxide diffusion gradients in capillaries.',
    ],
    keyPoints: [
      'Air moves from higher pressure to lower pressure.',
      'Alveoli maximize surface area with single-cell-thick moist walls.',
      'Hemoglobin transports oxygen throughout the bloodstream.',
      'Diffusion is passive and requires no cellular energy.',
    ],
    tags: ['Respiration', 'Alveoli', 'Diffusion', 'Physiology'],
    relatedLabId: 'respiratory-gas-exchange',
    relatedVideoId: 'bio-respiratory-lungs',
  },
  {
    id: 'cell-organelles',
    title: 'Inside the Animal & Plant Cell: Organelle Roles',
    subject: 'biology',
    grade: '5–6',
    difficulty: 'Foundation',
    durationMinutes: 10,
    summary:
      'Compare eukaryotic animal and plant cells while exploring how the nucleus, mitochondria, ribosomes, ER, and Golgi collaborate like a city.',
    contentMarkdown: `## Cells as Microscopic Cities
Every living organism is built from cells. **Eukaryotic cells** (plants, animals, fungi) house specialized membrane-bound compartments called **organelles** so incompatible chemical jobs can run simultaneously without interfering with one another.

## Core Organelles and Teamwork
- **Nucleus:** Stores genetic blueprints (DNA) and directs which proteins are produced.
- **Ribosomes & Rough ER:** Ribosomes read messenger RNA to assemble amino acids into proteins; rough ER folds and prepares those proteins for transport.
- **Golgi Apparatus:** Tags, sorts, and ships proteins inside lipid vesicles—just like a postal distribution center.
- **Mitochondria:** Convert chemical energy from glucose into usable **ATP** through aerobic cellular respiration.

## What Makes Plant Cells Unique?
Plant cells share most animal organelles but add three signature structures: a rigid cellulose **cell wall** for structural support, a large central **vacuole** that maintains turgor pressure, and **chloroplasts** for capturing sunlight.`,
    objectives: [
      'Identify the primary function of six core eukaryotic organelles.',
      'Explain how the nucleus, ribosomes, ER, and Golgi collaborate on proteins.',
      'Distinguish three structures found in plant cells but absent in animal cells.',
    ],
    keyPoints: [
      'Mitochondria produce ATP energy inside both plant and animal cells.',
      'Cell membrane is selectively permeable to regulate traffic.',
      'Central vacuole keeps plant leaves crisp via turgor pressure.',
      'Lysosomes recycle worn-out cellular parts.',
    ],
    tags: ['Cells', 'Organelles', 'Biology Basics', 'Microscopy'],
    relatedLabId: 'cell-organelles',
    relatedVideoId: 'bio-cell-organelles',
  },
  {
    id: 'bio-dna-helix',
    title: 'DNA Double Helix, Base Pairing & Replication',
    subject: 'biology',
    grade: '8–9',
    difficulty: 'Advanced',
    durationMinutes: 18,
    summary:
      'Unpack the antiparallel sugar-phosphate backbone, Chargaff base-pairing rules, semiconservative replication, and how point mutations arise.',
    contentMarkdown: `## The Molecular Blueprint of Life
DNA (**deoxyribonucleic acid**) stores hereditary instructions inside a twisted ladder called a **double helix**. Each repeating building block—a **nucleotide**—contains a deoxyribose sugar, a phosphate group, and one of four nitrogenous bases: **Adenine (A)**, **Thymine (T)**, **Cytosine (C)**, or **Guanine (G)**.

## Complementary Base Pairing
Two strands run in opposite (**antiparallel**) chemical directions and meet in the center through weak hydrogen bonds:
- **A always pairs with T** (two hydrogen bonds)
- **C always pairs with G** (three hydrogen bonds)

Because of this exact pairing rule (Chargaff's rule), knowing the sequence of one strand automatically tells you the sequence of its partner.

## Copying DNA Before Cell Division
During **semiconservative replication**, the enzyme **helicase** unzips the double helix, and **DNA polymerase** synthesizes a fresh complementary strand along each original template. Each daughter DNA molecule keeps one old strand and one newly built strand. Occasional copying errors produce **mutations**, which can be silent, harmful, or rarely beneficial drivers of evolution.`,
    objectives: [
      'Label the three components of a DNA nucleotide.',
      'Apply A–T and C–G pairing rules to predict complementary strands.',
      'Explain why DNA replication is called semiconservative.',
    ],
    keyPoints: [
      'Sugar-phosphate edges are covalently bonded for backbone strength.',
      'Hydrogen bonds hold base pairs gently so DNA can unzip.',
      'Three-base codons specify amino acids during protein synthesis.',
      'Mutations alter nucleotide sequence and introduce genetic variation.',
    ],
    tags: ['Genetics', 'DNA', 'Replication', 'Molecular Biology'],
    relatedLabId: 'bio-dna-helix',
    relatedVideoId: 'bio-dna-helix',
  },
  {
    id: 'bio-ecosystems-energy',
    title: 'Ecosystem Food Webs, Trophic Levels & the 10% Rule',
    subject: 'biology',
    grade: '5–8',
    difficulty: 'Foundation',
    durationMinutes: 13,
    summary:
      'Analyze how energy flows one way from producers to apex predators while carbon and nitrogen continuously cycle through living ecosystems.',
    contentMarkdown: `## Energy Flows, Matter Cycles
Healthy ecosystems depend on two distinct processes. **Energy** enters primarily as sunlight, moves upward through feeding (**trophic**) levels, and exits as thermal heat—it cannot be recycled. By contrast, **matter** (water, carbon, nitrogen) cycles continuously between organisms and the environment.

## Trophic Pyramids and the 10% Rule
- **Producers (Autotrophs):** Plants, algae, and cyanobacteria capture solar energy to build organic biomass.
- **Primary Consumers:** Herbivores eat producers and inherit roughly **10%** of their stored energy.
- **Secondary & Tertiary Consumers:** Carnivores and omnivores each receive only about **10%** of the previous level's energy.
- **Decomposers:** Fungi and bacteria break down dead matter, returning mineral nutrients to soil.

Where does the missing 90% go? Organisms spend it moving, staying warm, repairing tissues, and losing heat during cellular respiration. That sharp energy drop explains why ecosystems hold vast numbers of plants but very few top predators.`,
    objectives: [
      'Differentiate one-way energy flow from cyclic matter recycling.',
      'Calculate energy remaining across three to four trophic levels using the 10% rule.',
      'Explain why removing a keystone predator reshapes an entire food web.',
    ],
    keyPoints: [
      'Only ~10% of energy transfers between consecutive trophic levels.',
      'Decomposers prevent waste buildup and replenish soil nutrients.',
      'Food webs show overlapping feeding paths better than single chains.',
      'Biomagnification concentrates persistent toxins near top predators.',
    ],
    tags: ['Ecology', 'Food Webs', 'Trophic Levels', 'Sustainability'],
  },

  // ==================== CHEMISTRY (6) ====================
  {
    id: 'acid-base-ph',
    title: 'Acids, Bases & the Universal pH Indicator',
    subject: 'chemistry',
    grade: '7–8',
    difficulty: 'Intermediate',
    durationMinutes: 15,
    summary:
      'Master the logarithmic pH scale from 0 to 14, compare H+ and OH- ion balances, and explore how neutralization forms salt and water.',
    contentMarkdown: `## What Makes a Solution Acidic or Basic?
Acids and bases are defined by how they shift ion balance in water. **Acids** increase the concentration of hydrogen ions ($H^+$, forming hydronium $H_3O^+$), giving sour tastes and reactive behavior with metals. **Bases (alkalis)** release or accept protons to elevate hydroxide ions ($OH^-$), often feeling slippery and neutralizing acids.

## Reading the Logarithmic pH Scale
The **pH scale** runs from **0 to 14** with pure water sitting neutral at **pH 7**. Crucially, pH is **logarithmic**—every single step changes acidity by a factor of **10**.
- A solution of **pH 4** is **10 times** more acidic than **pH 5**.
- A solution of **pH 3** is **100 times** more acidic than **pH 5**.

## Neutralization Reactions
When an acid reacts with a base in balanced proportions, $H^+$ combines with $OH^-$ to form neutral water plus an ionic **salt**:
$$HCl + NaOH \\rightarrow NaCl + H_2O$$
Antacid tablets soothe heartburn using this exact neutralization principle inside the stomach.`,
    objectives: [
      'Compare ion concentrations in acidic, neutral, and basic solutions.',
      'Calculate tenfold acidity differences between pH values.',
      'Write balanced neutralization reactions producing salt and water.',
    ],
    keyPoints: [
      'pH < 7 is acidic; pH 7 is neutral; pH > 7 is basic.',
      'Each 1-unit pH shift equals a 10× change in H+ concentration.',
      'Universal indicator spans red (acid), green (neutral), violet (base).',
      'Neutralization produces water and a dissolved ionic salt.',
    ],
    tags: ['pH Scale', 'Acids', 'Bases', 'Neutralization'],
    relatedLabId: 'acid-base-ph',
    relatedVideoId: 'chem-acid-base-ph',
  },
  {
    id: 'states-of-matter',
    title: 'States of Matter: Solid, Liquid, Gas & Plasma',
    subject: 'chemistry',
    grade: '5–6',
    difficulty: 'Foundation',
    durationMinutes: 10,
    summary:
      'Visualize particle spacing, motion, and energy plateaus across melting, boiling, freezing, condensation, and sublimation.',
    contentMarkdown: `## Kinetic Particle Theory
All matter is constructed from tiny particles in nonstop motion. A substance's state—**solid**, **liquid**, **gas**, or **plasma**—depends on the tug-of-war between **thermal kinetic energy** (pushing particles apart) and **intermolecular attractions** (pulling them together).

- **Solids:** Particles vibrate in fixed lattice positions, giving definite shape and volume.
- **Liquids:** Particles slide closely past one another—fixed volume, fluid shape.
- **Gases:** Fast-moving particles bounce widely apart, expanding to fill any container.
- **Plasma:** Superheated gas where electrons strip free from atoms, conducting electricity (stars, lightning).

## Why Temperature Pauses During Phase Changes
When you boil water at $100^\\circ C$, adding extra heat does **not** raise its temperature until all liquid turns to steam. That hidden thermal energy (**latent heat**) is spent breaking attractions between molecules rather than speeding them up.`,
    objectives: [
      'Describe particle arrangement and speed across four states of matter.',
      'Name phase transitions including sublimation and deposition.',
      'Explain why heating curves show flat temperature plateaus during boiling.',
    ],
    keyPoints: [
      'Higher temperature means higher average particle kinetic energy.',
      'Mass stays conserved across every physical state change.',
      'Sublimation jumps directly from solid to gas (e.g., dry ice).',
      'Latent heat breaks intermolecular forces without raising temperature.',
    ],
    tags: ['Phase Change', 'Kinetic Theory', 'Matter', 'Thermodynamics'],
    relatedLabId: 'states-of-matter',
    relatedVideoId: 'chem-states-matter',
  },
  {
    id: 'periodic-table-intro',
    title: 'Decoding the Periodic Table: Atoms & Groups',
    subject: 'chemistry',
    grade: '8–9',
    difficulty: 'Intermediate',
    durationMinutes: 18,
    summary:
      'Read atomic numbers, electron shells, valence counts, and periodic trends across alkali metals, halogens, and noble gases.',
    contentMarkdown: `## Reading an Element Tile
Every element's identity comes from its **atomic number**—the exact count of positively charged **protons** in its nucleus.
- **Atomic Mass Number** $\\approx$ protons + neutrons.
- Neutral atoms carry equal numbers of protons and orbiting **electrons**.
- **Isotopes** share the same proton count but hold different neutron counts.

## Rows (Periods) and Columns (Groups)
Mendeleev's periodic table organizes elements so chemical behavior repeats rhythmically:
- **Periods (horizontal rows):** Show how many electron energy shells (K, L, M...) surround the nucleus.
- **Groups (vertical columns):** Elements in the same group share the same number of outer **valence electrons**, giving remarkably similar reactivity.

## Famous Chemical Families
- **Group 1 (Alkali Metals):** One valence electron—soft, shiny, fiercely reactive with water.
- **Group 17 (Halogens):** Seven valence electrons—eager to gain one electron to reach a full shell.
- **Group 18 (Noble Gases):** Full outer shells—exceptionally stable and unreactive.`,
    objectives: [
      'Calculate protons, neutrons, and electrons from element data.',
      'Predict electron shell counts from period numbers.',
      'Explain why elements in the same group react similarly.',
    ],
    keyPoints: [
      'Atomic number uniquely identifies an element by its protons.',
      'Valence electrons drive chemical bonding and reactivity.',
      'Metals sit left/center; nonmetals sit upper right.',
      'Noble gases resist reactions due to stable full outer shells.',
    ],
    tags: ['Atoms', 'Periodic Table', 'Valence Electrons', 'Elements'],
    relatedLabId: 'periodic-table-intro',
    relatedVideoId: 'chem-bohr-atom',
  },
  {
    id: 'chem-water-molecule',
    title: 'Water Polarity, Hydrogen Bonding & Life on Earth',
    subject: 'chemistry',
    grade: '7–9',
    difficulty: 'Intermediate',
    durationMinutes: 13,
    summary:
      'Explore why water’s bent 104.5° geometry creates partial charges, surface tension, capillary action, and ice that floats.',
    contentMarkdown: `## A Bent Molecule with Unequal Sharing
Water ($H_2O$) contains two hydrogen atoms covalently bonded to one oxygen atom at a **$104.5^\\circ$ bent angle**. Because oxygen is far more **electronegative** than hydrogen, shared electrons spend more time near oxygen—giving oxygen a slight negative charge ($\\delta^-$) and hydrogens slight positive charges ($\\delta^+$).

## Hydrogen Bonding Unlocks Superpowers
Opposite partial charges between neighboring water molecules form weak electrostatic bridges called **hydrogen bonds**. Together, trillions of hydrogen bonds explain why:
- **Surface tension** lets water striders walk across ponds.
- **Cohesion & adhesion** pull water upward inside tall plant xylem tubes.
- **High specific heat** helps oceans stabilize Earth's climate.
- **Solid ice floats** because hydrogen bonds lock molecules into an open hexagonal crystal that is *less dense* than liquid water, insulating aquatic life through winter.`,
    objectives: [
      'Explain why oxygen carries a partial negative charge in water.',
      'Link hydrogen bonding to cohesion, adhesion, and surface tension.',
      'Describe why floating ice protects underwater ecosystems.',
    ],
    keyPoints: [
      'Water’s bent shape prevents polar dipoles from canceling out.',
      'Hydrogen bonds are weaker than covalent bonds individually but strong in bulk.',
      'Water dissolves ionic salts and polar molecules effectively.',
      'Liquid water reaches maximum density around 4 °C.',
    ],
    tags: ['Polarity', 'Hydrogen Bonds', 'Water', 'Molecular Geometry'],
    relatedLabId: 'chem-water-molecule',
    relatedVideoId: 'chem-water-molecule',
  },
  {
    id: 'chem-ionic-covalent-bonds',
    title: 'Chemical Bonding: Ionic Transfer vs Covalent Sharing',
    subject: 'chemistry',
    grade: '8–9',
    difficulty: 'Intermediate',
    durationMinutes: 15,
    summary:
      'Contrast electron transfer in ionic salt crystals with shared electron pairs in covalent molecules, predicting melting point and conductivity.',
    contentMarkdown: `## Reaching Stability Through Bonding
Atoms rarely sit alone. Most form chemical bonds to achieve a stable full outer electron shell—often called the **octet rule**.

## Two Major Bonding Strategies
- **Ionic Bonding (Metal + Nonmetal):** A metal transfers one or more valence electrons to a nonmetal, forming positive **cations** and negative **anions**. Opposite charges attract into rigid 3D crystal lattices (such as table salt, $NaCl$). Ionic solids have high melting points and conduct electricity when melted or dissolved in water.
- **Covalent Bonding (Nonmetal + Nonmetal):** Two nonmetals *share* pairs of electrons inside single, double, or triple bonds (such as $H_2$, $O_2$, $CO_2$, and glucose). Covalent molecules typically exhibit lower melting points and do not conduct electricity in solution.

## Metallic Bonding at a Glance
In pure metals, valence electrons form a mobile "sea of electrons" shared across positive metal ions—explaining why copper wires conduct electricity and bend without shattering.`,
    objectives: [
      'Predict whether a compound is ionic or covalent from element types.',
      'Compare melting point and electrical conductivity of both bond types.',
      'Explain how single, double, and triple covalent bonds differ.',
    ],
    keyPoints: [
      'Ionic bonds transfer electrons and create charged ions.',
      'Covalent bonds share electron pairs between nonmetals.',
      'Dissolved ionic compounds conduct electricity via mobile ions.',
      'Metallic bonding creates malleability and electrical conductivity.',
    ],
    tags: ['Bonding', 'Ionic', 'Covalent', 'Octet Rule'],
  },
  {
    id: 'chem-balancing-equations',
    title: 'Conservation of Mass & Balancing Chemical Equations',
    subject: 'chemistry',
    grade: '7–9',
    difficulty: 'Advanced',
    durationMinutes: 16,
    summary:
      'Apply Lavoisier’s Law of Conservation of Mass to balance combustion, synthesis, and acid-base equations using stoichiometric coefficients.',
    contentMarkdown: `## Matter Is Never Created or Destroyed
In every ordinary chemical reaction, atoms simply rearrange into new combinations. **Antoine Lavoisier's Law of Conservation of Mass** guarantees that the exact same count of each element exists before and after the reaction arrow.

## Coefficients vs Subscripts
To balance an equation, you may adjust **coefficients** (large numbers in front of a formula), *never* subscripts (small numbers inside a formula). Changing $H_2O$ to $H_2O_2$ turns harmless drinking water into corrosive hydrogen peroxide!

## Step-by-Step Method (Combustion of Methane)
Start unbalanced:
$$CH_4 + O_2 \\rightarrow CO_2 + H_2O$$
1. Count atoms on each side: C = 1 vs 1, H = 4 vs 2, O = 2 vs 3.
2. Balance hydrogen by placing **2** before $H_2O$ (giving 4 H and 4 total O on the right).
3. Balance oxygen by placing **2** before $O_2$ on the left.

Balanced equation:
$$CH_4 + 2O_2 \\rightarrow CO_2 + 2H_2O$$`,
    objectives: [
      'Distinguish clearly between stoichiometric coefficients and subscripts.',
      'Verify conservation of mass by counting atoms on both sides.',
      'Balance synthesis, decomposition, and simple combustion equations.',
    ],
    keyPoints: [
      'Total mass of reactants always equals total mass of products.',
      'Balance oxygen and hydrogen last in most combustion equations.',
      'Check final counts of every element before finishing.',
      'Subscripts define chemical identity and must never be edited.',
    ],
    tags: ['Stoichiometry', 'Reactions', 'Conservation of Mass', 'Equations'],
  },

  // ==================== PHYSICS (6) ====================
  {
    id: 'electric-circuits',
    title: 'Building Electric Circuits: Series vs Parallel',
    subject: 'physics',
    grade: '6–8',
    difficulty: 'Intermediate',
    durationMinutes: 16,
    summary:
      'Connect voltage, current, and resistance with Ohm’s Law while contrasting brightness and reliability in series versus parallel loops.',
    contentMarkdown: `## The Three Pillars of Electricity
Every closed electric circuit relies on three measurable quantities linked by **Ohm's Law** ($V = I \\cdot R$):
- **Voltage ($V$, volts):** Electrical "pressure" pushing charges around the loop.
- **Current ($I$, amperes):** Rate of charge flow passing a point per second.
- **Resistance ($R$, ohms):** Opposition to current flow from filaments, wires, or resistors.

## Series Circuits (Single Path)
Components connect end-to-end along one continuous loop. Current stays **identical** everywhere, while total resistance adds up ($R_{total} = R_1 + R_2$). Adding extra bulbs dims every bulb—and if one breaks, the entire circuit opens and goes dark.

## Parallel Circuits (Multiple Branches)
Each branch connects directly across the battery, receiving full source voltage. If one bulb burns out, other branches keep shining brightly. That is why household lighting and outlets are wired in parallel (protected by circuit breakers).`,
    objectives: [
      'Solve for voltage, current, or resistance using V = I × R.',
      'Predict how adding a bulb affects brightness in series vs parallel.',
      'Explain why household circuits use parallel wiring.',
    ],
    keyPoints: [
      'Current requires an unbroken closed conductive path.',
      'Series: same current, shared voltage, higher combined resistance.',
      'Parallel: same voltage, split current, lower combined resistance.',
      'Short circuits bypass load resistance and cause overheating.',
    ],
    tags: ['Electricity', 'Ohms Law', 'Circuits', 'Current'],
    relatedLabId: 'electric-circuits',
    relatedVideoId: 'phys-electric-circuit',
  },
  {
    id: 'light-optics-refraction',
    title: 'Optics Lab: Light Rays, Reflection & Lenses',
    subject: 'physics',
    grade: '8–9',
    difficulty: 'Intermediate',
    durationMinutes: 14,
    summary:
      'Investigate Snell’s Law bending across air and glass, converging lenses, prisms splitting white light, and total internal reflection.',
    contentMarkdown: `## Why Does Light Bend?
In a vacuum, light travels at nearly $300,000\\text{ km/s}$. When rays enter a denser medium like water or glass, light slows down and bends—a phenomenon called **refraction**.

- Entering a **slower (higher $n$)** medium bends rays **toward** the normal line.
- Exiting into a **faster (lower $n$)** medium bends rays **away** from the normal line.

## Prisms and Color Dispersion
White sunlight blends every visible wavelength together. Because shorter **violet** wavelengths slow slightly more inside glass than longer **red** wavelengths, a triangular prism fans white light into a crisp rainbow spectrum.

## Lenses and Fiber Optics
A **convex (converging)** lens focuses parallel rays to a focal point to magnify images or correct farsightedness, while a **concave (diverging)** lens spreads rays outward. Above the **critical angle**, light traps entirely inside glass via **total internal reflection**—carrying internet data across oceans inside fiber-optic cables.`,
    objectives: [
      'Predict ray bending direction across air-to-glass boundaries.',
      'Explain how dispersion separates white light into a spectrum.',
      'Contrast converging convex lenses with diverging concave lenses.',
    ],
    keyPoints: [
      'Angle of incidence equals angle of reflection on flat mirrors.',
      'Snell’s Law: n₁ sin θ₁ = n₂ sin θ₂.',
      'Violet refracts more strongly than red in ordinary glass.',
      'Fiber optics operate via total internal reflection.',
    ],
    tags: ['Optics', 'Refraction', 'Lenses', 'Light'],
    relatedLabId: 'light-optics-refraction',
    relatedVideoId: 'phys-optics-refraction',
  },
  {
    id: 'forces-newtons-laws',
    title: 'Forces & Motion: Newton’s 3 Laws in Action',
    subject: 'physics',
    grade: '5–7',
    difficulty: 'Foundation',
    durationMinutes: 12,
    summary:
      'Connect inertia, net force acceleration, action-reaction pairs, and momentum conservation using real-world collisions and Newton’s cradle.',
    contentMarkdown: `## The Three Rules That Govern Everyday Motion
1. **First Law (Inertia):** An object stays at rest or moves at constant velocity unless an unbalanced net force acts on it. Mass measures an object's inertia.
2. **Second Law ($F_{net} = m \\cdot a$):** Net force equals mass multiplied by acceleration. Doubling force doubles acceleration; doubling mass halves acceleration.
3. **Third Law (Action–Reaction):** Whenever object A pushes object B, object B pushes back on A with an equal-sized force in the opposite direction.

## Momentum in Collisions
**Momentum** ($p = m \\cdot v$) measures "mass in motion." Inside a closed system like Newton's cradle, total momentum stays conserved during impact—meaning kinetic motion transfers cleanly from the striking steel ball through the center balls to launch the far ball upward.`,
    objectives: [
      'Apply Newton’s First Law to explain seatbelts and frictionless motion.',
      'Calculate acceleration from mass and net force using F = m × a.',
      'Identify equal-and-opposite force pairs acting on different objects.',
    ],
    keyPoints: [
      'Balanced forces yield zero acceleration (rest or constant velocity).',
      '1 Newton accelerates a 1 kg mass at 1 m/s².',
      'Action and reaction forces act on two separate objects.',
      'Total momentum is conserved in isolated collisions.',
    ],
    tags: ['Mechanics', 'Newtons Laws', 'Momentum', 'Forces'],
    relatedLabId: 'forces-newtons-laws',
    relatedVideoId: 'phys-newtons-cradle',
  },
  {
    id: 'phys-solar-system',
    title: 'Planetary Orbits, Gravity & Kepler’s Laws',
    subject: 'physics',
    grade: '7–9',
    difficulty: 'Intermediate',
    durationMinutes: 15,
    summary:
      'Discover how gravity sustains elliptical planetary orbits, why planets move fastest near the Sun, and how orbital periods scale with distance.',
    contentMarkdown: `## Gravity Is the Invisible Tether
Every orbit is a continuous balance between a planet's forward sideways velocity and the Sun's inward **gravitational pull**. Planets do not fall into the Sun because they keep moving forward fast enough to "fall around" its curve.

## Kepler’s Three Laws of Planetary Motion
1. **Law of Ellipses:** Every planet follows an elliptical orbit with the Sun positioned at one of two focus points.
2. **Law of Equal Areas:** A line joining a planet to the Sun sweeps equal areas in equal time—meaning planets speed up at **perihelion** (closest point) and slow down at **aphelion** (farthest point).
3. **Harmonic Law ($T^2 \\propto r^3$):** Outer planets travel much slower and take vastly longer years to complete one revolution.`,
    objectives: [
      'Explain why orbiting satellites remain in free fall without crashing.',
      'Compare planetary orbital speeds at perihelion versus aphelion.',
      'Describe how orbital period changes with distance from the Sun.',
    ],
    keyPoints: [
      'Gravitational force strengthens with mass and weakens with distance squared.',
      'Orbital paths are ellipses, with circles as a special case.',
      'Gravity provides the centripetal force curving planetary paths.',
      'Angular momentum conservation drives faster motion near the Sun.',
    ],
    tags: ['Astronomy', 'Gravity', 'Orbits', 'Keplers Laws'],
    relatedLabId: 'phys-solar-system',
    relatedVideoId: 'phys-solar-system',
  },
  {
    id: 'phys-em-wave',
    title: 'Electromagnetic Waves & the Invisible Spectrum',
    subject: 'physics',
    grade: '8–9',
    difficulty: 'Advanced',
    durationMinutes: 16,
    summary:
      'Visualize perpendicular electric and magnetic fields traveling at the speed of light from radio waves through visible color to gamma rays.',
    contentMarkdown: `## Self-Sustaining Light Waves
Unlike sound waves, **electromagnetic (EM) waves** require no medium—they cross empty space between stars. Oscillating electric fields generate oscillating magnetic fields at right angles to both each other and the wave's direction of travel (**transverse wave**).

## The Wave Equation and Photon Energy
Every EM wave travels at light speed $c \\approx 3 \\times 10^8\\text{ m/s}$ in a vacuum:
$$c = \\lambda \\cdot f$$
Because $c$ is fixed, shorter wavelength ($\\lambda$) always forces higher frequency ($f$) and higher photon energy ($E = h \\cdot f$).

## Touring the Full Spectrum (Low to High Energy)
- **Radio & Microwaves:** Broadcast signals, Wi-Fi, radar, and water-heating ovens.
- **Infrared:** Thermal warmth, remote controls, and night-vision imaging.
- **Visible Light:** Narrow slice detected by human eyes (red $\\rightarrow$ violet).
- **Ultraviolet, X-Rays & Gamma Rays:** Ionizing high-energy waves useful for medical imaging and sterilization—requiring shielding to protect cellular DNA.`,
    objectives: [
      'Relate wavelength, frequency, and light speed using c = λf.',
      'Order all seven regions of the electromagnetic spectrum by energy.',
      'Distinguish ionizing radiation from lower-energy non-ionizing waves.',
    ],
    keyPoints: [
      'Electric and magnetic fields vibrate perpendicular to wave motion.',
      'All EM waves travel at the same speed in vacuum.',
      'Shorter wavelength means higher frequency and greater photon energy.',
      'Visible light forms only a tiny fraction of the EM spectrum.',
    ],
    tags: ['Waves', 'Spectrum', 'Photons', 'Radiation'],
    relatedLabId: 'phys-em-wave',
    relatedVideoId: 'phys-em-wave',
  },
  {
    id: 'phys-simple-machines',
    title: 'Simple Machines, Work & Mechanical Advantage',
    subject: 'physics',
    grade: '5–7',
    difficulty: 'Foundation',
    durationMinutes: 11,
    summary:
      'See how levers, pulleys, ramps, and wedges trade extra distance for smaller lifting force without violating energy conservation.',
    contentMarkdown: `## Work Equals Force Times Distance
In physics, **mechanical work** transfers energy when a force moves an object across a displacement:
$$W = F \\cdot d$$
Machines do *not* create free energy—they redirect force or trade pushing distance for lower effort force.

## Six Classical Simple Machines
- **Lever:** Pivots on a fulcrum (scissors, seesaws, wheelbarrows).
- **Inclined Plane (Ramp):** Spreads vertical lifting over a gentler slope.
- **Pulley System:** Changes pulling direction or multiplies force with extra rope segments.
- **Wheel & Axle, Wedge, and Screw:** Everyday force multipliers built into doorknobs, axes, and jar lids.

**Mechanical Advantage (MA)** compares output load force to input effort force: $MA = F_{out} / F_{in}$. Real machines always lose a small fraction of work to **friction** as heat.`,
    objectives: [
      'Calculate mechanical work done in Joules using W = F × d.',
      'Compute ideal mechanical advantage for ramps and levers.',
      'Explain why a machine cannot output more energy than you put in.',
    ],
    keyPoints: [
      'Simple machines trade larger distance for smaller applied force.',
      'Friction reduces real machine efficiency below 100%.',
      'Levers are grouped by fulcrum, load, and effort positions.',
      '1 Joule equals 1 Newton pushed across 1 meter.',
    ],
    tags: ['Work', 'Energy', 'Simple Machines', 'Engineering'],
  },

  // ==================== MATHEMATICS (6) ====================
  {
    id: 'math-ratios-chemistry',
    title: 'Ratios & Proportions in Chemical Solutions',
    subject: 'chemistry',
    grade: '7–8',
    difficulty: 'Intermediate',
    durationMinutes: 12,
    summary:
      'Solve real lab dilution, concentration, and 2:1 molecular stoichiometry problems using equivalent ratios and unit rates.',
    contentMarkdown: `## Why Ratios Power Real Laboratories
Chemistry recipes behave just like kitchen scaling—every reactant combines in exact **proportional ratios**. In water synthesis ($2H_2 + O_2 \\rightarrow 2H_2O$), hydrogen and oxygen molecules react in a strict **2 : 1** ratio.

## Setting Up Clean Proportions
To scale a reaction up from 3 moles of oxygen:
$$\\frac{2\\text{ H}_2}{1\\text{ O}_2} = \\frac{x\\text{ H}_2}{3\\text{ O}_2} \\implies x = 6\\text{ H}_2$$

## Finding the Limiting Ingredient
If you mix **6 hydrogen molecules** with **5 oxygen molecules**, you only have enough hydrogen to react with **3 oxygen molecules**. Hydrogen runs out first (**limiting reactant**), leaving **2 oxygen molecules** untouched. Proportional reasoning lets scientists predict yield accurately and avoid wasted materials.`,
    objectives: [
      'Write and simplify equivalent ratios from chemical formulas.',
      'Solve proportional scaling problems using unit rates or cross-multiplication.',
      'Identify the limiting ingredient in mismatched reactant mixtures.',
    ],
    keyPoints: [
      'Equivalent ratios preserve the same quotient (constant of proportionality).',
      'Match identical units in corresponding numerators and denominators.',
      'Concentration measures solute amount per unit of solution volume.',
      'Limiting reactant stops the reaction even if other ingredients remain.',
    ],
    tags: ['Ratios', 'Proportions', 'Unit Rates', 'Lab Math'],
    relatedLabId: 'math-ratios-chemistry',
    relatedVideoId: 'math-chemical-ratios',
  },
  {
    id: 'math-motion-graphs',
    title: 'Interpreting Graphs: Distance vs Time Curves',
    subject: 'physics',
    grade: '6–8',
    difficulty: 'Intermediate',
    durationMinutes: 14,
    summary:
      'Translate slope, flat plateaus, steep segments, and curved lines on position-time and velocity-time graphs into real motion stories.',
    contentMarkdown: `## Graphs Turn Motion into Instant Pictures
A **distance–time graph** plots elapsed time on the horizontal $x$-axis and position on the vertical $y$-axis. Reading its **slope (gradient)** reveals speed immediately:
$$\\text{Slope} = \\frac{\\text{Rise}}{\\text{Run}} = \\frac{\\Delta d}{\\Delta t} = \\text{Speed}$$

## Decoding Four Key Graph Shapes
- **Horizontal flat line:** Slope = 0; the object is stationary (at rest).
- **Straight diagonal line upward:** Constant positive speed moving away.
- **Steeper diagonal line:** Faster speed covering more meters per second.
- **Upward curving line:** Increasing slope—meaning **positive acceleration**.

## Bonus: Velocity–Time Graphs
On a velocity–time graph, the **slope** equals **acceleration**, while the **shaded area beneath the curve** gives total distance traveled.`,
    objectives: [
      'Calculate average speed from any two points on a distance–time line.',
      'Identify rest, constant speed, and acceleration from graph shape.',
      'Find distance traveled as the area under a velocity–time graph.',
    ],
    keyPoints: [
      'Steeper slope on a position–time graph means higher speed.',
      'Flat horizontal segment means stopped—not moving steadily.',
      'Negative slope on position–time indicates returning toward start.',
      'Units of slope equal vertical units divided by horizontal units.',
    ],
    tags: ['Slope', 'Graphs', 'Kinematics', 'Coordinate Plane'],
    relatedLabId: 'math-motion-graphs',
    relatedVideoId: 'math-motion-graphs',
  },
  {
    id: 'math-platonic-solids',
    title: 'Platonic Solids, Symmetry & Euler’s Formula',
    subject: 'mathematics',
    grade: '7–9',
    difficulty: 'Advanced',
    durationMinutes: 15,
    summary:
      'Discover why geometry permits exactly five regular convex polyhedra and verify Euler’s invariant V − E + F = 2 on every solid.',
    contentMarkdown: `## Five Perfect Shapes of 3D Space
A **Platonic solid** is a convex 3D polyhedron whose faces are all identical regular polygons, with the same number of faces meeting at every corner (vertex). Remarkably, **only five exist** across all of geometry:
1. **Tetrahedron** — 4 equilateral triangles
2. **Cube (Hexahedron)** — 6 squares
3. **Octahedron** — 8 equilateral triangles
4. **Dodecahedron** — 12 regular pentagons
5. **Icosahedron** — 20 equilateral triangles

## Why Not a Sixth?
Every 3D corner requires at least **3 faces** whose corner angles add to strictly **less than $360^\\circ$** (at $360^\\circ$ they lie completely flat like floor tiles!). Six triangles or four squares hit $360^\\circ$, preventing a closed 3D corner.

## Euler’s Amazing Formula
For every convex polyhedron, counting vertices ($V$), edges ($E$), and faces ($F$) always satisfies:
$$V - E + F = 2$$`,
    objectives: [
      'Name all five Platonic solids and their regular polygon faces.',
      'Explain geometrically why no sixth Platonic solid can exist.',
      'Verify Euler’s formula V − E + F = 2 across multiple solids.',
    ],
    keyPoints: [
      'Sum of face angles at a convex corner must be < 360°.',
      'Cube: 8 − 12 + 6 = 2; Tetrahedron: 4 − 6 + 4 = 2.',
      'Platonic symmetry appears in virus shells and mineral crystals.',
      'Hexagons tile flat planes perfectly (3 × 120° = 360°).',
    ],
    tags: ['Geometry', '3D Solids', 'Eulers Formula', 'Symmetry'],
    relatedLabId: 'math-platonic-solids',
    relatedVideoId: 'math-platonic-solids',
  },
  {
    id: 'math-vector-plane',
    title: 'Vectors, Coordinates & Resultant Force Addition',
    subject: 'mathematics',
    grade: '8–9',
    difficulty: 'Advanced',
    durationMinutes: 16,
    summary:
      'Break diagonal arrows into horizontal and vertical components, add vectors head-to-tail, and compute exact magnitudes with Pythagoras.',
    contentMarkdown: `## Magnitude Plus Direction
A **scalar** quantity like mass ($5\\text{ kg}$) or temperature ($22^\\circ C$) needs only a single number. A **vector** quantity—such as velocity, displacement, or force—needs both **size (magnitude)** and **direction**.

## Component Form on the Coordinate Plane
Writing a vector as $\\vec{v} = \\langle x, y \\rangle$ tracks horizontal movement ($x$) and vertical movement ($y$) separately. To add two vectors $\\vec{a} + \\vec{b}$, simply add matching components:
$$\\langle 3, 2 \\rangle + \\langle 1, 4 \\rangle = \\langle 4, 6 \\rangle$$

## Finding Exact Length
By placing horizontal and vertical components at a right angle, the **Pythagorean Theorem** returns the vector's true magnitude:
$$|\\vec{v}| = \\sqrt{x^2 + y^2}$$
For $\\langle 3, 4 \\rangle$, magnitude is $\\sqrt{9 + 16} = \\sqrt{25} = 5$.`,
    objectives: [
      'Contrast scalar quantities with vector quantities using real examples.',
      'Add two 2D vectors both graphically (head-to-tail) and by components.',
      'Compute vector magnitude using the Pythagorean Theorem.',
    ],
    keyPoints: [
      'Vectors have equal value regardless of starting position on the plane.',
      'Opposite vectors sum to the zero vector (static equilibrium).',
      'Component addition breaks complex angled forces into right triangles.',
      'Resultant represents the single net combined effect.',
    ],
    tags: ['Vectors', 'Coordinate Geometry', 'Pythagoras', 'Forces'],
    relatedLabId: 'math-vector-plane',
    relatedVideoId: 'math-vector-plane',
  },
  {
    id: 'math-linear-functions',
    title: 'Linear Functions, Intercepts & Real-World Models',
    subject: 'mathematics',
    grade: '7–9',
    difficulty: 'Foundation',
    durationMinutes: 13,
    summary:
      'Model phone plans, tank drainage, and lab heating rates with y = mx + b, linking algebraic terms directly to slope and starting value.',
    contentMarkdown: `## The Blueprint of Steady Change
Whenever a quantity changes by a **constant amount** for every equal step of input, it follows a **linear function**:
$$y = mx + b$$
- **$m$ (slope):** Constant rate of change ("rise over run"). Positive values climb; negative values descend.
- **$b$ ($y$-intercept):** Starting value when $x = 0$.

## Modeling a Real Science Experiment
Suppose a water beaker begins at $20^\\circ C$ and warms evenly by $4^\\circ C$ per minute. Its temperature equation is:
$$T(t) = 4t + 20$$
After 8 minutes, $T(8) = 4(8) + 20 = 52^\\circ C$. Recognizing $m$ and $b$ lets you forecast future outcomes immediately without extending a long data table.`,
    objectives: [
      'Interpret slope m and intercept b in real-world word problems.',
      'Graph a linear line directly from slope-intercept form.',
      'Write a linear equation from two coordinate points.',
    ],
    keyPoints: [
      'Constant first differences in a table confirm linearity.',
      'Parallel lines share identical slopes with different intercepts.',
      'x-intercept occurs where y = 0.',
      'Vertical lines have undefined slope; horizontal lines have slope 0.',
    ],
    tags: ['Algebra', 'Linear Equations', 'Functions', 'Modeling'],
  },
  {
    id: 'math-probability-trees',
    title: 'Probability Trees, Independent Events & Expected Value',
    subject: 'mathematics',
    grade: '6–9',
    difficulty: 'Intermediate',
    durationMinutes: 12,
    summary:
      'Calculate compound event odds using tree diagrams, distinguish independent vs dependent draws, and measure fair averages over repeated trials.',
    contentMarkdown: `## Visualizing Compound Outcomes
When two or more random events happen in sequence—like flipping coins, rolling dice, or drawing genetics alleles—a **probability tree diagram** maps every possible path clearly.

## Two Core Probability Rules
- **Multiply along branches** to find the probability of *both* events occurring (AND rule).
- **Add across winning endings** to find combined chances (OR rule).

All final branch totals in a valid tree always sum cleanly to **1.00 (100%)**.

## Independent vs Dependent Events
Flipping a coin is **independent**—heads now never alters the odds of heads next. Drawing marbles *without replacement* is **dependent**, shrinking the denominator on the second branch. Multiplying each outcome by its probability and summing gives the long-run **expected value**.`,
    objectives: [
      'Construct labeled probability trees for two-stage experiments.',
      'Apply multiplication along branches and addition across outcomes.',
      'Distinguish independent events from draws without replacement.',
    ],
    keyPoints: [
      'Every probability lies between 0 (impossible) and 1 (certain).',
      'Complementary rule: P(not A) = 1 − P(A).',
      'Experimental probability approaches theoretical probability over many trials.',
      'Expected value guides fair decision-making under uncertainty.',
    ],
    tags: ['Probability', 'Statistics', 'Tree Diagrams', 'Data'],
  },
];
