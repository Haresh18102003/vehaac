import { TopicNote } from '../types';

export const ALL_TOPIC_NOTES: TopicNote[] = [
  // ==========================================
  // 1. BIOLOGY: HUMAN HEART & CIRCULATION
  // ==========================================
  {
    id: 'heart-exploration',
    title: 'The Human Heart: Anatomy, Dual Circulation & Hemodynamics',
    shortTitle: 'Human Heart & Circulation',
    subject: 'biology',
    grade: 'Grades 7–9',
    curriculumStandard: 'NGSS MS-LS1-3: Multicellular Organisms & Interacting Body Systems',
    readTimeMinutes: 5,
    badge: 'Anatomy & Physiology',
    summary: 'The human heart is a four-chambered, double-sided muscular pump roughly the size of a clenched fist. Operating around 100,000 times each day, it simultaneously drives two circulatory circuits: pulmonary circulation (pumping oxygen-poor blood to the lungs for gas exchange) and systemic circulation (delivering oxygenated blood and nutrients to the rest of the body).',
    coreConcepts: [
      {
        title: 'Four-Chamber Architecture & Separation',
        explanation: 'The heart is divided into right and left halves by a thick muscular wall called the septum. The upper chambers (atria) collect incoming blood under low pressure, while the lower chambers (ventricles) feature heavy myocardium to forcefully expel blood into high-pressure arterial networks.',
        bulletPoints: [
          'Right Atrium receives oxygen-depleted blood from body tissues via the Superior and Inferior Vena Cava.',
          'Right Ventricle sends blood across the pulmonary valve to the lungs via the Pulmonary Artery.',
          'Left Atrium receives oxygen-rich blood returning from the lungs via four Pulmonary Veins.',
          'Left Ventricle contracts with massive force, expelling oxygenated blood through the Aorta to the entire body.'
        ]
      },
      {
        title: 'The Cardiac Cycle: Systole vs. Diastole',
        explanation: 'Blood moves strictly in one direction thanks to four one-way valves. The cardiac cycle alternates between contraction (Systole) and relaxation with ventricular filling (Diastole).',
        bulletPoints: [
          'Atrioventricular (AV) Valves: Tricuspid (right) and Bicuspid/Mitral (left) prevent backflow into the atria during ventricular contraction.',
          'Semilunar Valves: Pulmonary and Aortic valves prevent backflow into ventricles when the heart relaxes.',
          'The heartbeat sound "LUB-DUB": "Lub" is AV valve closure; "Dub" is semilunar valve closure.'
        ]
      },
      {
        title: 'Left Ventricle Muscle Thickness Rationale',
        explanation: 'The left ventricle wall is approximately 3 times thicker than the right ventricle. The right ventricle only pumps blood ~15–20 cm away to adjacent spongy lungs under gentle pressure (~25 mmHg) to avoid pulmonary edema. The left ventricle must propel blood against systemic vascular resistance to the top of the skull and down to the toes under ~120 mmHg.',
      }
    ],
    vocabulary: [
      {
        term: 'Myocardium',
        definition: 'The thick middle layer of specialized, involuntarily contracting cardiac muscle fibers.',
        memoryAid: 'Myo = Muscle, Cardium = Heart'
      },
      {
        term: 'Septum',
        definition: 'The muscular central barrier separating the oxygenated left side from the deoxygenated right side.',
        memoryAid: 'Septum sounds like "separator"'
      },
      {
        term: 'Systole',
        definition: 'The active contraction phase of cardiac muscle, especially the ventricles, generating peak arterial pressure.',
        memoryAid: 'S in Systole = Squeeze'
      },
      {
        term: 'Diastole',
        definition: 'The relaxation phase of the cardiac cycle when heart chambers expand and fill with blood.',
        memoryAid: 'D in Diastole = Down/Dilate/Drop pressure'
      },
      {
        term: 'Pulmonary Loop',
        definition: 'The circuit carrying deoxygenated blood from the heart to the lungs for gas exchange and returning oxygenated blood.',
        memoryAid: 'Pulmo is Latin for Lung'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Cardiac Output Equation',
        formula: 'CO = HR × SV',
        explanation: 'Cardiac Output (CO, liters/min) equals Heart Rate (HR, beats/min) multiplied by Stroke Volume (SV, mL expelled per beat). An average resting adult pumps ~5 L/min.'
      },
      {
        name: 'Blood Pressure Ratio',
        formula: 'BP = Systolic / Diastolic (mmHg)',
        explanation: 'Normal resting BP is ~120/80 mmHg. The numerator represents maximum ventricular contraction pressure; the denominator represents resting arterial pressure.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'Dual-Cylinder Hydraulic Pump',
        description: 'Think of the heart as two synchronized mechanical pumps sitting side-by-side in one housing: one low-pressure pump for local cooling pipes (lungs) and one high-pressure booster pump for the skyscraper water grid (entire body).'
      },
      {
        title: 'Revolving One-Way Security Doors',
        description: 'Heart valves act like spring-loaded one-way turnstiles. Blood surges forward freely, but any backward rush forces the flaps shut, blocking retrograde flow.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Deoxygenated blood inside human veins is blue.',
        scientificReality: 'Human blood is NEVER blue. Oxygenated blood is bright scarlet red; deoxygenated blood is dark maroon-red. Veins appear bluish through the skin because fat and subcutaneous tissue scatter shorter blue light wavelengths while absorbing red wavelengths.',
        whyItMatters: 'Medical diagrams color veins blue strictly as a conceptual code, not as literal physiological coloring.'
      },
      {
        myth: 'The heart sits on the far left side of the human chest.',
        scientificReality: 'The heart is positioned in the mediastinum behind the sternum in the exact center of the chest, but its apex tilts approximately 20 degrees to the left.',
        whyItMatters: 'We feel the heartbeat on the left because the powerful left ventricle strikes the left chest wall during systole.'
      }
    ],
    examTips: [
      'Remember "LORD": Left Oxygenated, Right Deoxygenated.',
      'Remember "A = Away": Arteries carry blood Away from the heart. Veins Visit the heart.',
      'Pulmonary artery is the ONLY artery in the human body carrying deoxygenated blood; Pulmonary veins are the ONLY veins carrying oxygenated blood.',
      'Always examine valve flap orientation on diagrams to determine flow direction.'
    ],
    flashcards: [
      {
        question: 'Why does the left ventricle have significantly thicker muscular walls than the right ventricle?',
        answer: 'The left ventricle must generate enough hydraulic pressure (~120 mmHg) to pump blood throughout systemic circulation to the entire body, whereas the right ventricle only pumps low-pressure blood (~25 mmHg) a short distance to the delicate adjacent lungs.',
        hint: 'Compare the distance to the lungs vs the distance to the head and toes.'
      },
      {
        question: 'What creates the characteristic "lub-dub" sound heard with a stethoscope?',
        answer: 'The "lub" sound is the simultaneous snapping shut of the atrioventricular (Tricuspid and Mitral) valves at the onset of systole. The "dub" sound is the closure of the semilunar (Aortic and Pulmonary) valves at the onset of diastole.',
        hint: 'It is the snapping shut of valves, not the contraction of muscle.'
      },
      {
        question: 'Which blood vessels carry oxygen-rich blood back from the lungs to the heart?',
        answer: 'The Pulmonary Veins (four in total, entering the left atrium).',
        hint: 'Veins return blood to the heart.'
      }
    ],
    relatedLabId: 'heart-exploration',
    relatedVideoId: 'bio-heart-3d'
  },

  // ==========================================
  // 2. BIOLOGY: PLANT PHOTOSYNTHESIS
  // ==========================================
  {
    id: 'plant-photosynthesis',
    title: 'Photosynthesis & Chloroplast Bio-Energetics',
    shortTitle: 'Photosynthesis & Chloroplasts',
    subject: 'biology',
    grade: 'Grades 6–7',
    curriculumStandard: 'NGSS MS-LS1-6: Photosynthesis & Energy Transfer in Plants',
    readTimeMinutes: 4,
    badge: 'Botany & Energy',
    summary: 'Photosynthesis is the fundamental biological process by which autotrophic plants, algae, and cyanobacteria convert light photon energy into stable chemical potential energy stored in glucose sugar bonds. Occurring within specialized green organelles called chloroplasts, it powers virtually all life on Earth and generates atmospheric oxygen.',
    coreConcepts: [
      {
        title: 'Chloroplast Ultrastructure',
        explanation: 'Chloroplasts possess a double-membrane envelope containing an aqueous fluid called the stroma and a system of interconnected disc-shaped sacs called thylakoids, stacked into columns called grana.',
        bulletPoints: [
          'Thylakoid Membrane: Houses chlorophyll pigments, photosystems I & II, and ATP synthase for light-dependent reactions.',
          'Grana Stacks: Maximize surface area for photon capture.',
          'Stroma: Fluid matrix containing enzymes for the Calvin cycle (light-independent carbon fixation).'
        ]
      },
      {
        title: 'Two-Stage Reaction Mechanism',
        explanation: 'Photosynthesis takes place in two tightly coupled stages: Light-Dependent Reactions and the Light-Independent Calvin Cycle.',
        bulletPoints: [
          'Light-Dependent Reactions (in thylakoids): Photons strike chlorophyll, splitting water (photolysis) to release O₂ gas, protons (H+), and energized electrons to make ATP and NADPH.',
          'Calvin Cycle (in stroma): ATP and NADPH from the light stage power the chemical reduction of CO₂ gas into high-energy glucose (C₆H₁₂O₆).'
        ]
      }
    ],
    vocabulary: [
      {
        term: 'Chlorophyll',
        definition: 'The primary green photoreceptor pigment that absorbs blue and red wavelengths of light while reflecting green.',
        memoryAid: 'Chloros = Pale green, phyll = leaf'
      },
      {
        term: 'Thylakoid',
        definition: 'Flattened, membrane-bound sac inside chloroplasts where light absorption and photolysis take place.',
        memoryAid: 'Looks like a green coin'
      },
      {
        term: 'Stroma',
        definition: 'The dense fluid surrounding thylakoids where the Calvin cycle synthesizes sugars.',
        memoryAid: 'Stroma = Soup inside chloroplast'
      },
      {
        term: 'Photolysis',
        definition: 'The enzymatic splitting of water molecules (H₂O) by light energy into oxygen, electrons, and hydrogen ions.',
        memoryAid: 'Photo = light, lysis = splitting'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Chemical Equation for Photosynthesis',
        formula: '6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂',
        explanation: 'Six molecules of carbon dioxide plus six molecules of water, powered by light photons, yield one molecule of glucose and six molecules of oxygen gas.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'Solar-Powered Automated Bakery',
        description: 'The thylakoid roof has solar panels (chlorophyll) that generate immediate electricity (ATP). Downstairs in the bakery kitchen (stroma), workers use that electricity plus delivered flour and air (CO₂) to bake bread loaves (glucose).'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Plants only perform photosynthesis and do not respire.',
        scientificReality: 'Plants perform cellular respiration 24 hours a day using their mitochondria. Photosynthesis only occurs when light is present. At night, plants consume oxygen and release CO₂.',
        whyItMatters: 'During the day, net oxygen output exceeds respiratory intake by 10- to 20-fold.'
      },
      {
        myth: 'Plants get their bulk mass from minerals absorbed from soil.',
        scientificReality: 'Over 95% of a dry tree’s mass comes from invisible carbon dioxide gas absorbed directly from the air through microscopic leaf pores (stomata).',
        whyItMatters: 'Jan Baptist van Helmont proved this in 1648 by weighing a willow tree and its soil over 5 years.'
      }
    ],
    examTips: [
      'Identify the inputs (reactants) and outputs (products) of both stages.',
      'Chlorophyll absorbs violet-blue and red light best; it reflects green light, which is why healthy foliage appears green.',
      'Oxygen gas released during photosynthesis originates exclusively from water (H₂O), NOT from carbon dioxide!'
    ],
    flashcards: [
      {
        question: 'What is the exact source of the oxygen gas (O₂) released into Earth’s atmosphere during photosynthesis?',
        answer: 'The photolysis (splitting) of water molecules (H₂O) in the thylakoid membrane during the light-dependent reactions.',
        hint: 'It comes from liquid absorbed by roots, not the gas from leaves.'
      },
      {
        question: 'Where do the light-dependent reactions and the Calvin cycle take place within the chloroplast?',
        answer: 'Light-dependent reactions occur in the thylakoid membranes; the Calvin cycle occurs in the surrounding fluid stroma.',
        hint: 'Membrane coins vs fluid matrix.'
      }
    ],
    relatedLabId: 'plant-photosynthesis',
    relatedVideoId: 'bio-chloroplast-3d'
  },

  // ==========================================
  // 3. BIOLOGY: RESPIRATORY SYSTEM & GAS EXCHANGE
  // ==========================================
  {
    id: 'respiratory-gas-exchange',
    title: 'Human Respiratory System: Anatomy, Alveoli & Gas Diffusion',
    shortTitle: 'Respiratory System & Alveoli',
    subject: 'biology',
    grade: 'Grades 7–9',
    curriculumStandard: 'NGSS MS-LS1-3: Organ Systems & Oxygen Transport',
    readTimeMinutes: 4,
    badge: 'Physiology & Gas Exchange',
    summary: 'The human respiratory system delivers life-sustaining oxygen from the external atmosphere into circulating blood while expelling cellular metabolic waste in the form of carbon dioxide. The system culminates in approximately 480 million microscopic alveolar sacs, providing an enormous surface area optimized for rapid passive diffusion.',
    coreConcepts: [
      {
        title: 'Conducting Airway Architecture',
        explanation: 'Air enters through the nasal cavity (where it is filtered, warmed, and humidified), descends through the pharynx and larynx past the vocal cords, and enters the trachea.',
        bulletPoints: [
          'Trachea: Reinforced by C-shaped rings of rigid hyaline cartilage that prevent collapse under negative thoracic inhalation pressure.',
          'Bronchial Tree: Bifurcates into primary left and right bronchi, branching through secondary and tertiary bronchi into narrow bronchioles.',
          'Cilia & Mucus Escalator: Rhythmic hair-like cilia sweep trapped dust and microbes upward toward the throat for swallowing.'
        ]
      },
      {
        title: 'The Alveolar Capillary Membrane: Fick’s Law in Action',
        explanation: 'Alveoli are microscopic grape-like clusters wrapped in dense networks of pulmonary capillaries. The barrier between air in the alveolus and red blood cells in the capillary is less than 0.5 micrometers thick.',
        bulletPoints: [
          'Oxygen Diffusion: Partial pressure of O₂ in alveolar air is high (~104 mmHg) compared to incoming venous blood (~40 mmHg), causing oxygen to rapidly diffuse across the thin squamous epithelium into hemoglobin.',
          'Carbon Dioxide Diffusion: CO₂ partial pressure in blood is high (~45 mmHg) compared to alveolar air (~40 mmHg), driving CO₂ out to be exhaled.'
        ]
      },
      {
        title: 'The Mechanics of Breathing: Boyle’s Law',
        explanation: 'Breathing operates on pressure gradients created by muscle contraction. During inhalation, the dome-shaped diaphragm contracts and flattens downward while external intercostal muscles lift the ribcage upward and outward. This increases thoracic cavity volume, dropping internal lung pressure below atmospheric pressure so air rushes in.',
      }
    ],
    vocabulary: [
      {
        term: 'Alveoli',
        definition: 'Microscopic spherical air sacs in the lungs where gas exchange with blood capillaries occurs.',
        memoryAid: 'Alveoli = Tiny air balloons'
      },
      {
        term: 'Diaphragm',
        definition: 'The dome-shaped sheet of skeletal muscle separating the thoracic chest cavity from the abdomen.',
        memoryAid: 'Flattens down to inhale, arches up to exhale'
      },
      {
        term: 'Diffusion',
        definition: 'Passive movement of gas molecules from an area of higher partial pressure/concentration to lower partial pressure.',
        memoryAid: 'Natural spreading out without ATP energy'
      },
      {
        term: 'Surfactant',
        definition: 'A phospholipid coating inside alveoli that reduces surface tension of water, preventing alveolar collapse.',
        memoryAid: 'Surface Active Agent = Surfactant'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Boyle’s Law for Ventilation',
        formula: 'P₁V₁ = P₂V₂ (Temperature constant)',
        explanation: 'Pressure is inversely proportional to volume. When thoracic volume increases during inhalation, intra-alveolar pressure drops from 760 mmHg to ~758 mmHg, causing ambient air to rush in.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'Upside-Down Spreading Oak Tree',
        description: 'The respiratory system is like a hollow upside-down tree: the trunk is the trachea, the main boughs are bronchi, smaller twigs are bronchioles, and clusters of leaves are alveoli.'
      },
      {
        title: 'Bicycle Tire Hand Pump',
        description: 'Pulling the piston out expands volume and lowers pressure inside the chamber, sucking air in. Pushing the piston down compresses volume and raises pressure, forcing air out.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Air is actively pulled into the lungs by lung muscles.',
        scientificReality: 'Lungs contain zero muscular tissue! Lungs are passive elastic sponges. They expand and contract entirely because surrounding chest muscles (diaphragm and intercostals) expand the pleural cavity volume.',
        whyItMatters: 'If chest wall is punctured (pneumothorax), vacuum seal is lost and lung collapses.'
      },
      {
        myth: 'Exhaled air contains zero oxygen.',
        scientificReality: 'Inhaled air is ~21% oxygen and 0.04% CO₂. Exhaled air is ~16% oxygen and 4% CO₂. We extract only about one-quarter of available oxygen per breath, which is why mouth-to-mouth CPR works!',
        whyItMatters: 'Demonstrates gas diffusion reaches equilibrium based on partial pressures.'
      }
    ],
    examTips: [
      'Know the structural adaptations of alveoli: huge surface area (~70 m², size of a singles tennis court), single-cell thin walls, moist lining, dense capillary network.',
      'Remember: inhalation is an ACTIVE muscular process requiring ATP; resting exhalation is PASSIVE recoil.',
      'Cartilage rings are absent in bronchioles, which is why asthma affects bronchioles with bronchoconstriction.'
    ],
    flashcards: [
      {
        question: 'Why are the cartilage rings of the human trachea C-shaped rather than complete O-shaped circles?',
        answer: 'The open posterior gap of the C-shape faces the esophagus, allowing the esophagus to expand slightly when swallowing large boluses of food without compressing the airway.',
        hint: 'Consider what organ runs directly behind the trachea.'
      },
      {
        question: 'State two physical adaptations of alveoli that maximize the rate of gas diffusion according to Fick’s Law.',
        answer: '1. Extremely thin diffusion barrier (single layer of squamous epithelial cells, <0.5 µm). 2. Immense cumulative surface area (~70 square meters across both lungs).',
        hint: 'Thickness and surface area.'
      }
    ],
    relatedLabId: 'respiratory-gas-exchange',
    relatedVideoId: 'bio-respiratory-lungs'
  },

  // ==========================================
  // 4. BIOLOGY: CELL ORGANELLES
  // ==========================================
  {
    id: 'cell-organelles',
    title: 'Inside the Eukaryotic Cell: Organelle Architecture & Division of Labor',
    shortTitle: 'Cell Organelles & Structure',
    subject: 'biology',
    grade: 'Grades 5–6',
    curriculumStandard: 'NGSS MS-LS1-2: Cell Theory, Function & Organelle Specialization',
    readTimeMinutes: 4,
    badge: 'Cell Biology',
    summary: 'The cell is the structural and functional unit of all living organisms. In eukaryotic cells, cellular tasks are partitioned into membrane-bound compartments called organelles. This compartmentalization creates specialized micro-environments that dramatically increase biochemical efficiency.',
    coreConcepts: [
      {
        title: 'The Nucleus: Master Command Center',
        explanation: 'Surrounded by a double membrane with nuclear pores, the nucleus encloses chromosomes composed of DNA and histone proteins.',
        bulletPoints: [
          'Nucleolus: Dense central region where ribosomal RNA (rRNA) is synthesized and ribosomes are assembled.',
          'Nuclear Pores: Protein channels regulating transport of mRNA transcripts and proteins between nucleus and cytoplasm.'
        ]
      },
      {
        title: 'Endomembrane System & Protein Secretion',
        explanation: 'Proteins destined for secretion or membranes are processed through a coordinated assembly line.',
        bulletPoints: [
          'Rough Endoplasmic Reticulum (RER): Studded with ribosomes; folds newly translated polypeptides into tertiary structures.',
          'Smooth Endoplasmic Reticulum (SER): Lacks ribosomes; synthesizes lipids/phospholipids and detoxifies drugs/toxins.',
          'Golgi Apparatus: Flattened cisternae stacks that chemically modify, tag (glycosylate), package, and route proteins into transport vesicles.'
        ]
      },
      {
        title: 'Mitochondria: Cellular Power Plants',
        explanation: 'Double-membraned organelles that carry out cellular aerobic respiration, converting pyruvate into ATP energy. The inner membrane is heavily folded into cristae to maximize the surface area for the electron transport chain.',
      }
    ],
    vocabulary: [
      {
        term: 'Organelle',
        definition: 'A specialized subcellular structure enclosed in a membrane that performs a distinct metabolic function.',
        memoryAid: 'Organelle = Little organ'
      },
      {
        term: 'Mitochondria',
        definition: 'The metabolic site of cellular respiration where glucose and oxygen yield adenosine triphosphate (ATP).',
        memoryAid: 'Mighty Mitochondria = Powerhouse'
      },
      {
        term: 'Ribosome',
        definition: 'Molecular machine composed of RNA and proteins that translates mRNA into polypeptide protein chains.',
        memoryAid: 'Ribosome = Protein factory'
      },
      {
        term: 'Cytoskeleton',
        definition: 'Dynamic network of microfilaments, intermediate filaments, and microtubules maintaining cell shape and driving intracellular transport.',
        memoryAid: 'Cell skeleton and highway system'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Aerobic Cellular Respiration Equation',
        formula: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 36–38 ATP',
        explanation: 'One molecule of glucose oxidized in the presence of oxygen produces carbon dioxide, water, and usable cellular energy in the form of ATP.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'The Walled Industrial City',
        description: 'The cell wall/membrane is the city security wall; the nucleus is City Hall containing master municipal blueprints; ribosomes are manufacturing workers; mitochondria are electrical power stations; Golgi apparatus is the post office/UPS distribution hub; and lysosomes are municipal recycling/waste management plants.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Plant cells have chloroplasts instead of mitochondria.',
        scientificReality: 'Plant cells have BOTH chloroplasts and mitochondria! Chloroplasts make sugars using sunlight; mitochondria break those sugars down to provide usable ATP for cellular work day and night.',
        whyItMatters: 'All eukaryotic organisms require mitochondria for cellular energy.'
      },
      {
        myth: 'The cell interior is an empty liquid balloon.',
        scientificReality: 'The cytoplasm is a dense, crowded gel packed with structural microtubules, motor proteins, microfilaments, and molecular machinery operating at extreme speeds.',
        whyItMatters: 'Cellular processes are highly organized structural pathways, not random drifting.'
      }
    ],
    examTips: [
      'Compare Plant vs Animal cells: Plant cells have a rigid cellulose cell wall, large central vacuole, and chloroplasts; animal cells have centrioles and lysosomes.',
      'Endosymbiotic Theory: Mitochondria and chloroplasts have their own circular DNA and double membranes, indicating they evolved from engulfed prokaryotes.',
      'Surface area to volume ratio: As a cell grows larger, volume increases faster than surface area ($r^3$ vs $r^2$), limiting maximum cell size.'
    ],
    flashcards: [
      {
        question: 'Which organelle modifies, sorts, and packages newly synthesized proteins before they are shipped to their final destinations?',
        answer: 'The Golgi Apparatus (or Golgi Body / Complex).',
        hint: 'The cellular postal packaging hub.'
      },
      {
        question: 'Why do mitochondria have deeply folded inner membranes (cristae)?',
        answer: 'The folds dramatically expand the available surface area for the electron transport chain enzymes and ATP synthase complexes, maximizing ATP production.',
        hint: 'Think about maximizing working surface area in a compact volume.'
      }
    ],
    relatedLabId: 'cell-organelles',
    relatedVideoId: 'bio-cell-organelles'
  },

  // ==========================================
  // 5. BIOLOGY: DNA DOUBLE HELIX
  // ==========================================
  {
    id: 'bio-dna-helix',
    title: 'DNA Structure: The Double Helix, Nucleotides & Genetic Information',
    shortTitle: 'DNA Double Helix & Genetics',
    subject: 'biology',
    grade: 'Grades 6–9',
    curriculumStandard: 'NGSS MS-LS3-1: Genes, Chromosomes & Inheritance',
    readTimeMinutes: 5,
    badge: 'Molecular Genetics',
    summary: 'Deoxyribonucleic acid (DNA) is the polymer molecule containing the universal genetic instructions used in the development, functioning, growth, and reproduction of all known living organisms and many viruses. Discovered in its three-dimensional double helix form in 1953, DNA encodes biological information through sequences of four nitrogenous bases.',
    coreConcepts: [
      {
        title: 'Nucleotide Subunits & Antiparallel Strands',
        explanation: 'Each DNA strand is a polymer built from repeating monomers called nucleotides. Each nucleotide consists of three chemical parts:',
        bulletPoints: [
          'Deoxyribose: A 5-carbon pentose sugar.',
          'Phosphate Group: Alternates with deoxyribose to form the structural sugar-phosphate backbone.',
          'Nitrogenous Base: One of four molecules (Adenine, Thymine, Guanine, Cytosine).',
          'Antiparallel Direction: The two strands run in opposite directions—one runs 5′ to 3′ while its complementary partner runs 3′ to 5′.'
        ]
      },
      {
        title: 'Chargaff’s Rules & Complementary Base Pairing',
        explanation: 'Across the double helix, bases pair strictly via hydrogen bonds between a purine (two-ring base) and a pyrimidine (single-ring base):',
        bulletPoints: [
          'Adenine (A) always pairs with Thymine (T) via 2 hydrogen bonds (A = T).',
          'Guanine (G) always pairs with Cytosine (C) via 3 hydrogen bonds (G ≡ C).',
          'Consequence: The width of the double helix remains constant at exactly 2.0 nanometers.'
        ]
      },
      {
        title: 'Semi-Conservative DNA Replication',
        explanation: 'During the S phase of the cell cycle, DNA helicase unzips the two strands. DNA polymerase reads each template strand and synthesizes a complementary daughter strand. Each new DNA molecule retains one original parental strand and one newly synthesized strand.',
      }
    ],
    vocabulary: [
      {
        term: 'Double Helix',
        definition: 'The three-dimensional spiraling ladder geometry formed by two antiparallel polynucleotide strands.',
        memoryAid: 'Twisted spiral staircase'
      },
      {
        term: 'Nucleotide',
        definition: 'The fundamental monomer subunit of DNA consisting of a sugar, phosphate, and nitrogen base.',
        memoryAid: 'Sugar + Phosphate + Base = Nucleotide'
      },
      {
        term: 'Hydrogen Bond',
        definition: 'A weak electrostatic bond between hydrogen and electronegative nitrogen or oxygen atoms that links base pairs.',
        memoryAid: 'Gentle chemical velcro holding rungs together'
      },
      {
        term: 'Codon',
        definition: 'A three-nucleotide sequence in mRNA that codes for a specific amino acid during protein translation.',
        memoryAid: '3 letters = 1 amino acid instruction'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Chargaff’s Equivalence Ratios',
        formula: '%A = %T and %G = %C',
        explanation: 'In any double-stranded DNA sample, the molar amount of Adenine equals Thymine, and Guanine equals Cytosine. Thus %A + %T + %G + %C = 100%.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'The Spiral Staircase & Zipper',
        description: 'The two handrails of the staircase are the repeating sugar-phosphate backbones. The steps you walk on are the complementary base pairs. When cells divide, molecular zippers unzip the steps down the middle so two matching staircases can be rebuilt.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'The hydrogen bonds in DNA are strong covalent bonds that never break.',
        scientificReality: 'Hydrogen bonds are deliberately weak (about 1/20th the strength of covalent bonds). This allows cellular enzymes like helicase to easily "unzip" the strands for transcription and replication without destroying the backbone.',
        whyItMatters: 'Replication requires reversible opening without high heat.'
      },
      {
        myth: 'Humans share no genetic code with other organisms.',
        scientificReality: 'The genetic code is universal! The same 3-letter codon (e.g., AUG for Methionine) codes for the exact same amino acid in humans, trees, bacteria, and mushrooms.',
        whyItMatters: 'Proves a single common evolutionary origin for all terrestrial life and enables modern biotechnology (e.g., inserting human insulin genes into bacteria).'
      }
    ],
    examTips: [
      'If given 30% Adenine in a sample, immediately deduce: 30% Thymine (total 60%). Remaining 40% is split equally: 20% Guanine and 20% Cytosine.',
      'G-C pairs have 3 hydrogen bonds, making GC-rich DNA more heat-resistant than AT-rich DNA.',
      'DNA has Thymine; RNA replaces Thymine with Uracil (U).'
    ],
    flashcards: [
      {
        question: 'If a sample of double-stranded DNA contains 28% Cytosine, what percentage of Adenine does it contain?',
        answer: '22% Adenine. (Explanation: By Chargaff’s rule, Cytosine = Guanine = 28%, total 56%. The remaining 44% must be divided equally between Adenine and Thymine, so 44% / 2 = 22% Adenine.)',
        hint: 'Recall %A + %T + %G + %C = 100% and G = C.'
      },
      {
        question: 'Why does Guanine strictly pair with Cytosine rather than Thymine in DNA?',
        answer: 'Guanine and Cytosine form three matching hydrogen bond donors and acceptors with identical geometric spacing, while Thymine only forms two compatible bonds with Adenine.',
        hint: 'Number of hydrogen bonds and geometric molecular fit.'
      }
    ],
    relatedLabId: 'heart-exploration',
    relatedVideoId: 'bio-dna-helix'
  },

  // ==========================================
  // 6. CHEMISTRY: ACIDS, BASES & PH
  // ==========================================
  {
    id: 'acid-base-ph',
    title: 'Acids, Bases & the Universal pH Scale: Ions, Reactions & Indicators',
    shortTitle: 'Acids, Bases & pH Scale',
    subject: 'chemistry',
    grade: 'Grades 7–8',
    curriculumStandard: 'NGSS MS-PS1-2: Chemical Properties & Reactions of Solutions',
    readTimeMinutes: 4,
    badge: 'Chemical Solutions',
    summary: 'Aqueous solutions are classified as acidic, basic (alkaline), or neutral based on the concentration of hydrogen/hydronium ions ($H^+/H_3O^+$) versus hydroxide ions ($OH^-$). The pH scale provides an intuitive logarithmic measure from 0 to 14, where pH 7 represents neutrality, values below 7 indicate acidity, and values above 7 indicate alkalinity.',
    coreConcepts: [
      {
        title: 'Arrhenius & Brønsted-Lowry Definitions',
        explanation: 'Acids and bases are defined by what ions they release or accept in aqueous solution:',
        bulletPoints: [
          'Acid: A substance that donates protons ($H^+$ ions) or increases $[H_3O^+]$ concentration (e.g., $HCl \\rightarrow H^+ + Cl^-$).',
          'Base: A substance that accepts protons or releases hydroxide ions ($OH^-$) in water (e.g., $NaOH \\rightarrow Na^+ + OH^-$).',
          'Neutral Water: Self-ionizes equally into $[H^+] = 1.0 \\times 10^{-7}$ M and $[OH^-] = 1.0 \\times 10^{-7}$ M at 25°C.'
        ]
      },
      {
        title: 'The Logarithmic pH Scale',
        explanation: 'The pH scale is logarithmic (base 10), meaning that each whole pH number represents a tenfold (10×) change in hydrogen ion concentration.',
        bulletPoints: [
          'A solution of pH 3 has 10 times more $H^+$ ions than pH 4.',
          'A solution of pH 3 has 100 times ($10 \\times 10$) more $H^+$ ions than pH 5.',
          'A solution of pH 2 has 1,000 times more $H^+$ ions than pH 5.'
        ]
      },
      {
        title: 'Neutralization Reactions',
        explanation: 'When an acid reacts stoichiometrically with a base, the $H^+$ ions from the acid combine with $OH^-$ ions from the base to form neutral water and an ionic crystalline salt: Acid + Base → Water + Salt.',
      }
    ],
    vocabulary: [
      {
        term: 'pH',
        definition: 'A logarithmic measure of hydronium ion concentration, calculated as $pH = -\\log[H^+]$.',
        memoryAid: 'Potential of Hydrogen'
      },
      {
        term: 'Hydronium Ion',
        definition: 'The positively charged ion ($H_3O^+$) formed when a free hydrogen proton binds to a water molecule.',
        memoryAid: '$H^+ + H_2O = H_3O^+$'
      },
      {
        term: 'Hydroxide Ion',
        definition: 'The negatively charged diatomic anion ($OH^-$) characteristic of basic aqueous solutions.',
        memoryAid: 'Oxygen + Hydrogen with negative charge'
      },
      {
        term: 'Universal Indicator',
        definition: 'A blend of pH indicator compounds displaying a continuous spectrum of color from red (strong acid) to green (neutral) to purple (strong base).',
        memoryAid: 'Rainbow liquid for chemical pH testing'
      }
    ],
    equationsAndLaws: [
      {
        name: 'The pH Equation',
        formula: 'pH = -\\log₁₀[H⁺]',
        explanation: 'At neutral $[H^+] = 10^{-7}$ M, $pH = -(-7) = 7.0$. If $[H^+] = 10^{-2}$ M, $pH = 2.0$.'
      },
      {
        name: 'Standard Neutralization Reaction',
        formula: 'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)',
        explanation: 'Hydrochloric acid reacts with sodium hydroxide to produce sodium chloride (table salt) and water.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'The Chemical Teeter-Totter',
        description: 'Imagine a playground teeter-totter with $[H^+]$ on the left and $[OH^-]$ on the right. When balanced equally in the middle, the solution is neutral (pH 7). If $[H^+]$ pushes down, it tilts into the red acid zone. If $[OH^-]$ pushes down, it tilts into the purple base zone.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Strong acids are dangerous, but strong bases are harmless.',
        scientificReality: 'Strong bases (like sodium hydroxide / lye) are just as corrosive and dangerous as strong concentrated acids! Bases saponify skin lipids and denature proteins, causing severe chemical burns.',
        whyItMatters: 'Drain cleaners and bleach are concentrated bases and require full eye and skin protection.'
      },
      {
        myth: 'A pH change from 6 to 3 is just a 3-fold increase in acidity.',
        scientificReality: 'Because the scale is logarithmic ($10^n$), a decrease of 3 pH units means the solution is $10^3 = 1,000$ times more acidic!',
        whyItMatters: 'Small changes in environmental water pH (e.g. lake drops from 6.5 to 5.5) have massive ecological consequences.'
      }
    ],
    examTips: [
      'Universal indicator colors: pH 1–3 = Red/Orange (Strong acid), pH 4–6 = Yellow (Weak acid), pH 7 = Emerald Green (Neutral), pH 8–10 = Blue (Weak base), pH 11–14 = Violet/Purple (Strong base).',
      'Acids taste sour (lemons, vinegar); bases taste bitter and feel slippery (soap). Never taste chemicals in a lab!',
      'Litmus paper rule: Acid turns Blue litmus RED; Base turns Red litmus BLUE (B for Base = Blue).'
    ],
    flashcards: [
      {
        question: 'How many times more concentrated in hydrogen ions ($H^+$) is a lemon juice solution at pH 2 compared to black coffee at pH 5?',
        answer: '1,000 times more concentrated ($10^{5-2} = 10^3 = 1,000$).',
        hint: 'Remember the logarithmic rule: $10^{\\Delta pH}$.'
      },
      {
        question: 'What are the two products formed when sulfuric acid ($H_2SO_4$) reacts with potassium hydroxide ($KOH$)?',
        answer: 'Water ($H_2O$) and potassium sulfate salt ($K_2SO_4$).',
        hint: 'Acid + Base → Water + Salt.'
      }
    ],
    relatedLabId: 'acid-base-ph',
    relatedVideoId: 'chem-acid-base-ph'
  },

  // ==========================================
  // 7. CHEMISTRY: STATES OF MATTER
  // ==========================================
  {
    id: 'states-of-matter',
    title: 'States of Matter: Kinetic Molecular Theory, Thermal Energy & Phase Changes',
    shortTitle: 'States of Matter & Kinetics',
    subject: 'chemistry',
    grade: 'Grades 5–6',
    curriculumStandard: 'NGSS MS-PS1-4: Molecular Motion, Temperature & States of Matter',
    readTimeMinutes: 4,
    badge: 'Thermodynamics & Matter',
    summary: 'All matter in the universe is composed of microscopic atoms or molecules in constant motion. The macroscopic state of a substance (solid, liquid, or gas) is determined by the competition between the thermal kinetic energy of its particles (which drives them apart) and intermolecular attractive forces (which pull them together).',
    coreConcepts: [
      {
        title: 'The Three Classical States of Matter',
        explanation: 'Matter transitions between states as thermal energy is added or removed:',
        bulletPoints: [
          'Solid: Definite shape and definite volume. Particles are locked in fixed crystalline positions, vibrating in place. Intermolecular forces dominate.',
          'Liquid: Indefinite shape (takes the shape of container bottom) but definite volume. Particles are packed closely together but possess enough kinetic energy to slide and roll over one another.',
          'Gas: Indefinite shape and indefinite volume (expands to fill entire container). Particles move at high velocities in random straight lines; intermolecular forces are negligible.'
        ]
      },
      {
        title: 'Temperature as Kinetic Energy',
        explanation: 'Temperature is not a measure of "heat content"; it is a direct measure of the average translational kinetic energy of the particles within a substance ($KE_{avg} = \\frac{1}{2}mv^2$). Heating a substance accelerates its particles.',
      },
      {
        title: 'Phase Change Plateaus (Latent Heat)',
        explanation: 'During a phase change (such as melting ice or boiling water), temperature remains completely constant despite continuous heat input. The added thermal energy is consumed breaking intermolecular bonds rather than increasing particle speed.',
      }
    ],
    vocabulary: [
      {
        term: 'Kinetic Energy',
        definition: 'The energy possessed by particles due to their motion ($KE = \\frac{1}{2}mv^2$).',
        memoryAid: 'Motion energy'
      },
      {
        term: 'Sublimation',
        definition: 'Direct phase transition from solid to gas without passing through the liquid phase (e.g., dry ice $CO_2$).',
        memoryAid: 'Solid straight to gas'
      },
      {
        term: 'Deposition',
        definition: 'Direct phase transition from gas to solid without passing through liquid (e.g., frost formation).',
        memoryAid: 'Gas depositing directly into crystals'
      },
      {
        term: 'Intermolecular Forces',
        definition: 'Weak electromagnetic attractions between neighboring molecules that hold them together in solids and liquids.',
        memoryAid: 'Sticky molecular glue'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Average Kinetic Energy of Molecules',
        formula: 'KE_{avg} = \\frac{3}{2} k_B T',
        explanation: 'Average kinetic energy of ideal gas particles is directly proportional to absolute temperature in Kelvin ($T$). If Kelvin temperature doubles, average kinetic energy doubles.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'Students in the School Building',
        description: 'Solid: Students sitting quietly in assigned classroom desks, wiggling in their chairs. Liquid: Passing period in the hallway, where students are shoulder-to-shoulder, flowing and walking past one another. Gas: Students released into a huge open football field, running at full speed and occasionally bouncing off fences.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'When water boils, the bubbles are made of air or hydrogen gas.',
        scientificReality: 'The bubbles in boiling water are pure gaseous water vapor ($H_2O$ steam)! The covalent bonds inside the $H_2O$ molecules do not break; only the intermolecular hydrogen bonds between separate water molecules separate.',
        whyItMatters: 'Boiling is a PHYSICAL phase change, not a chemical decomposition reaction.'
      },
      {
        myth: 'Molecules stop moving completely in cold solids.',
        scientificReality: 'Particles in solids vibrate constantly. Particle motion only theoretically ceases at Absolute Zero (0 Kelvin = -273.15°C).',
        whyItMatters: 'Even ice at -50°C has actively vibrating molecules.'
      }
    ],
    examTips: [
      'Phase Change Names: Solid → Liquid = Melting; Liquid → Solid = Freezing; Liquid → Gas = Vaporization / Boiling; Gas → Liquid = Condensation; Solid → Gas = Sublimation; Gas → Solid = Deposition.',
      'Remember heating curve flat lines: The horizontal plateau represents melting/boiling where temperature stays flat while latent heat breaks bonds.',
      'Water anomaly: Ice is less dense than liquid water because hydrogen bonds lock molecules into an open hexagonal lattice.'
    ],
    flashcards: [
      {
        question: 'Why does the temperature of a beaker of ice water stay at 0°C while it is melting on a hot stove burner?',
        answer: 'The thermal energy absorbed by the mixture is used as latent heat of fusion to break the crystalline hydrogen bonds between water molecules, rather than increasing particle kinetic energy (temperature).',
        hint: 'Think about where the heat energy is being directed during a phase transition.'
      },
      {
        question: 'What is the phase change called when solid dry ice transitions directly into carbon dioxide gas without becoming liquid?',
        answer: 'Sublimation.',
        hint: 'Opposite of deposition.'
      }
    ],
    relatedLabId: 'states-of-matter',
    relatedVideoId: 'chem-states-matter'
  },

  // ==========================================
  // 8. CHEMISTRY: BOHR ATOM & PERIODIC TABLE
  // ==========================================
  {
    id: 'periodic-table-intro',
    title: 'Atomic Structure & The Periodic Table: Protons, Neutrons & Electron Orbitals',
    shortTitle: 'Atomic Structure & Bohr Model',
    subject: 'chemistry',
    grade: 'Grades 8–9',
    curriculumStandard: 'NGSS MS-PS1-1: Atomic Composition & Periodic Trends',
    readTimeMinutes: 5,
    badge: 'Atomic Chemistry',
    summary: 'Atoms are the fundamental building blocks of all chemical elements. An atom consists of an extremely dense central nucleus containing positively charged protons and neutral neutrons, surrounded by negatively charged electrons occupying quantized energy levels (shells). The configuration of valence electrons dictates how elements interact in the Periodic Table.',
    coreConcepts: [
      {
        title: 'Subatomic Particles & Nuclear Structure',
        explanation: 'Atoms are composed of three primary subatomic particles:',
        bulletPoints: [
          'Proton: Located in nucleus, charge +1, relative mass = 1 amu. Defines the Atomic Number ($Z$) and element identity.',
          'Neutron: Located in nucleus, charge 0, relative mass = 1 amu. Contributes to mass number and atomic stability.',
          'Electron: Located in outer shells, charge -1, relative mass ~ 1/1836 amu. Responsible for chemical bonding.',
          'Most of the atom is empty space: If the nucleus were a marble on the 50-yard line of a stadium, electrons would orbit in the highest bleachers.'
        ]
      },
      {
        title: 'Bohr Quantum Shell Capacity ($2n^2$ Rule)',
        explanation: 'In the Bohr model, electrons occupy discrete spherical energy levels at fixed distances from the nucleus:',
        bulletPoints: [
          'Shell n=1 (K shell): Maximum 2 electrons ($2(1)^2 = 2$).',
          'Shell n=2 (L shell): Maximum 8 electrons ($2(2)^2 = 8$).',
          'Shell n=3 (M shell): Maximum 18 electrons ($2(3)^2 = 18$), but fills first 8 before transitions.'
        ]
      },
      {
        title: 'Valence Electrons & Periodic Groups',
        explanation: 'Elements in the same vertical column (Group) of the Periodic Table possess the same number of valence (outermost shell) electrons and consequently exhibit nearly identical chemical properties (e.g., Alkali Metals in Group 1 have 1 valence electron and react violently with water).',
      }
    ],
    vocabulary: [
      {
        term: 'Atomic Number (Z)',
        definition: 'The number of protons in the nucleus of an atom; defines the chemical identity of an element.',
        memoryAid: 'Proton count = Atomic ID'
      },
      {
        term: 'Mass Number (A)',
        definition: 'The total number of protons plus neutrons in an atom’s nucleus ($A = Z + N$).',
        memoryAid: 'Protons + Neutrons = Mass'
      },
      {
        term: 'Isotope',
        definition: 'Atoms of the same element with the same number of protons but different numbers of neutrons (e.g., Carbon-12 vs Carbon-14).',
        memoryAid: 'Same protons, different neutrons'
      },
      {
        term: 'Valence Electrons',
        definition: 'Electrons located in the outermost principal energy level that participate in chemical bonding.',
        memoryAid: 'Outermost bonding electrons'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Mass Number Equation',
        formula: 'A = Z + N',
        explanation: 'Mass Number ($A$) equals Atomic Number ($Z$, protons) plus Neutron count ($N$). Thus $N = A - Z$.'
      },
      {
        name: 'The Octet Rule',
        formula: '8 valence electrons = stable closed shell',
        explanation: 'Atoms gain, lose, or share electrons to achieve the energetically favorable 8-electron electron configuration of noble gases.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'Concentric Stadium Seating',
        description: 'The nucleus is the VIP stage. Shell 1 is the front row with only 2 seats. Shell 2 has 8 seats. Once a row fills up completely, new incoming fans must take seats in the next row further back.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Electrons orbit the nucleus like planets orbiting the Sun in flat circles.',
        scientificReality: 'The Bohr circular orbit is a simplified pedagogical model. In quantum mechanics, electrons exist in 3D probability clouds (orbitals) where their exact position cannot be simultaneously determined with velocity (Heisenberg Uncertainty Principle).',
        whyItMatters: 'Bohr model is an invaluable conceptual tool for valence accounting, but orbitals are 3D probability clouds.'
      },
      {
        myth: 'Mass of an atom is distributed evenly across its diameter.',
        scientificReality: '99.94% of an atom’s mass is concentrated in the microscopic nucleus. The surrounding electron cloud accounts for almost all of the atom’s spatial volume but almost none of its mass.',
        whyItMatters: 'Rutherford’s gold foil experiment proved this by showing most alpha particles passed straight through foil.'
      }
    ],
    examTips: [
      'To find number of neutrons: Subtract Atomic Number from Mass Number (Neutrons = Mass - Atomic).',
      'Neutral atom: Number of protons equals number of electrons.',
      'Ion notation: $Na^+$ means it lost 1 electron (11 protons, 10 electrons); $Cl^-$ means it gained 1 electron (17 protons, 18 electrons).'
    ],
    flashcards: [
      {
        question: 'An atom of Potassium has an atomic number of 19 and a mass number of 39. How many protons, neutrons, and electrons does a neutral potassium atom possess?',
        answer: '19 protons, 20 neutrons (39 - 19 = 20), and 19 electrons.',
        hint: 'Use $Z$ for protons/electrons and $A - Z$ for neutrons.'
      },
      {
        question: 'Why are the Noble Gases (Group 18: Helium, Neon, Argon) chemically inert and unreactive?',
        answer: 'Their outermost valence electron shells are completely filled (Helium has 2, others have 8), satisfying the octet rule so they do not need to gain, lose, or share electrons.',
        hint: 'Look at the valence shell capacity.'
      }
    ],
    relatedLabId: 'periodic-table-intro',
    relatedVideoId: 'chem-bohr-atom'
  },

  // ==========================================
  // 9. CHEMISTRY: WATER MOLECULE & POLARITY
  // ==========================================
  {
    id: 'chem-water-molecule',
    title: 'Water (H₂O) Molecule: Covalent Dipole Bonds & Hydrogen Bonding',
    shortTitle: 'Water Molecule & Dipole Polarity',
    subject: 'chemistry',
    grade: 'Grades 7–9',
    curriculumStandard: 'NGSS MS-PS1-1: Molecular Structure & Unique Properties of Water',
    readTimeMinutes: 4,
    badge: 'Molecular Chemistry',
    summary: 'Water is a polar covalent molecule whose unique geometry gives rise to properties essential for all biochemical life. The bent 104.5° angle and electronegativity differential between oxygen and hydrogen produce a strong permanent dipole, enabling extensive intermolecular hydrogen bonding networks.',
    coreConcepts: [
      {
        title: 'Polar Covalent Bonding & Electronegativity',
        explanation: 'Oxygen has an electronegativity of 3.44, while hydrogen is 2.20. Because oxygen is much more electronegative, it pulls the shared bonding electrons closer to its nucleus.',
        bulletPoints: [
          'Partial Negative Charge (δ-): Located at the oxygen vertex.',
          'Partial Positive Charge (δ+): Located at the two hydrogen vertices.',
          'Permanent Dipole: Creates a polar molecule that acts like a microscopic magnet.'
        ]
      },
      {
        title: 'Bent Molecular Geometry (VSEPR Theory)',
        explanation: 'Oxygen has 4 electron pairs in its valence shell (2 bonding pairs with hydrogen and 2 unshared lone pairs). The lone pairs exert strong electrostatic repulsion, compressing the bond angle from the ideal tetrahedral 109.5° down to 104.5°.',
      },
      {
        title: 'Emergent Life-Sustaining Properties',
        explanation: 'Intermolecular hydrogen bonds between water molecules produce unique macro properties:',
        bulletPoints: [
          'High Specific Heat Capacity: Resists rapid temperature changes, stabilizing Earth’s climate and organism body temps.',
          'Cohesion & Surface Tension: Water molecules stick to each other, allowing water striders to walk on ponds.',
          'Adhesion & Capillary Action: Water sticks to xylem vessel walls, allowing trees to transport water 100 meters up.',
          'Density Anomaly: Ice floats! Ice is less dense than liquid water because hydrogen bonds lock molecules into an open hexagonal crystal lattice.'
        ]
      }
    ],
    vocabulary: [
      {
        term: 'Electronegativity',
        definition: 'A measure of the tendency of an atom to attract a bonding pair of electrons toward itself.',
        memoryAid: 'Chemical electron greediness'
      },
      {
        term: 'Hydrogen Bond',
        definition: 'An intermolecular attraction between a partially positive hydrogen atom in one molecule and an electronegative atom (O, N, or F) in another.',
        memoryAid: 'Weak sticky bridge between polar molecules'
      },
      {
        term: 'Cohesion',
        definition: 'The attractive force that holds molecules of the same substance together.',
        memoryAid: 'Co = together (water sticking to water)'
      },
      {
        term: 'Adhesion',
        definition: 'The attractive force between unlike molecules, such as water and glass or plant cell walls.',
        memoryAid: 'Adhesive tape (water sticking to surfaces)'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Water Molecular Bond Angle',
        formula: 'θ = 104.5°',
        explanation: 'The bent angle resulting from 2 bonding pairs and 2 lone pairs on the central oxygen atom.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'Mickey Mouse Magnet',
        description: 'A water molecule looks like Mickey Mouse: the big oxygen face is partially negative, and the two round hydrogen ears are partially positive. When you put thousands of them together, ears stick to faces in an endless fluid dance.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Water is a universal solvent that can dissolve anything.',
        scientificReality: 'Water only dissolves polar and ionic substances ("like dissolves like"). Nonpolar substances (like cooking oil, gasoline, and fats) cannot form hydrogen bonds with water and therefore do not dissolve.',
        whyItMatters: 'Cell membranes are made of nonpolar lipids specifically so water does not dissolve our cells.'
      },
      {
        myth: 'Hydrogen bonds are inside the water molecule holding H to O.',
        scientificReality: 'The bonds inside the molecule holding H to O are STRONG INTRAMOLECULAR POLAR COVALENT BONDS. Hydrogen bonds are the WEAKER INTERMOLECULAR ATTRACTIONS between separate water molecules.',
        whyItMatters: 'Crucial distinction between chemical reactions and phase changes.'
      }
    ],
    examTips: [
      'Remember bond angle: 104.5 degrees (bent shape).',
      'Ice anomaly: Water reaches maximum density at 4°C. Below 4°C it expands as ice crystals form. This is why lakes freeze from the top down, preserving aquatic life below.',
      'High heat of vaporization makes sweating an extremely effective evaporative cooling mechanism for humans.'
    ],
    flashcards: [
      {
        question: 'Why does solid ice float on top of liquid water, unlike almost every other substance on Earth?',
        answer: 'As water cools below 4°C toward freezing, hydrogen bonds lock into an open hexagonal crystalline lattice with large empty voids, making solid ice approximately 9% less dense than liquid water.',
        hint: 'Examine the geometric spacing of hydrogen bonds in frozen crystal structure.'
      },
      {
        question: 'What causes the unshared electron pairs on oxygen to squeeze the H-O-H bond angle down to 104.5°?',
        answer: 'Unshared electron lone pairs take up more space and exert stronger electrostatic repulsion than shared bonding pairs, compressing the bond angle.',
        hint: 'VSEPR electron pair repulsion.'
      }
    ],
    relatedLabId: 'states-of-matter',
    relatedVideoId: 'chem-water-molecule'
  },

  // ==========================================
  // 10. PHYSICS: ELECTRIC CIRCUITS & OHM'S LAW
  // ==========================================
  {
    id: 'electric-circuits',
    title: 'Electric Circuits: Current, Voltage, Resistance & Series vs Parallel Topologies',
    shortTitle: 'Electric Circuits & Ohm’s Law',
    subject: 'physics',
    grade: 'Grades 6–8',
    curriculumStandard: 'NGSS MS-PS3-6: Electric Fields, Current & Energy Transfer',
    readTimeMinutes: 5,
    badge: 'Electrodynamics',
    summary: 'An electric circuit is a closed conducting pathway through which charged particles (electrons) flow driven by an electric potential difference (voltage). Circuits can be connected in series (single continuous loop) or in parallel (multiple independent branches), each governing voltage drops and current distributions governed by Ohm’s Law and Kirchhoff’s Laws.',
    coreConcepts: [
      {
        title: 'The Trinity of Electricity: V, I, and R',
        explanation: 'Every electrical circuit is governed by three fundamental quantities:',
        bulletPoints: [
          'Voltage ($V$, Volts): The electric potential difference or electrical "pressure" that drives charges through a conductor.',
          'Current ($I$, Amperes): The rate of flow of electric charge ($1 \\text{ Ampere} = 1 \\text{ Coulomb per second} \\approx 6.24 \\times 10^{18} \\text{ electrons/s}$).',
          'Resistance ($R$, Ohms $\\Omega$): The opposition to the flow of charge, caused by electrons colliding with atomic lattice ions in the wire.'
        ]
      },
      {
        title: 'Ohm’s Law: The Fundamental Circuit Law',
        explanation: 'At constant temperature, electric current is directly proportional to voltage and inversely proportional to resistance: $V = I \\times R$. Doubling the voltage doubles the current; doubling the resistance cuts the current in half.',
      },
      {
        title: 'Series vs. Parallel Circuit Topologies',
        explanation: 'Circuits behave very differently depending on how components are wired:',
        bulletPoints: [
          'Series Circuit: Single pathway. Current is IDENTICAL through every component ($I_{total} = I_1 = I_2$). Total resistance adds up ($R_{total} = R_1 + R_2$). If one bulb burns out, the circuit is broken and ALL bulbs go dark.',
          'Parallel Circuit: Multiple branching pathways. Voltage across each branch is IDENTICAL to battery voltage ($V_{total} = V_1 = V_2$). Total current divides across branches ($I_{total} = I_1 + I_2$). If one bulb is removed, other branches stay lit. Household outlets are wired in parallel!'
        ]
      }
    ],
    vocabulary: [
      {
        term: 'Voltage',
        definition: 'Electric potential energy per unit charge, measured in Volts ($1\\text{ V} = 1\\text{ J/C}$).',
        memoryAid: 'Electrical water pressure'
      },
      {
        term: 'Current',
        definition: 'The rate at which electric charge passes a given point in a circuit, measured in Amperes ($A$).',
        memoryAid: 'Flow rate of electrons'
      },
      {
        term: 'Resistance',
        definition: 'A material’s measure of opposition to the flow of electrical current, measured in Ohms ($\\Omega$).',
        memoryAid: 'Friction against electron flow'
      },
      {
        term: 'Short Circuit',
        definition: 'An unintended low-resistance connection that bypasses the electrical load, causing dangerously high current flow and heat.',
        memoryAid: 'Path of zero resistance leading to blown fuse'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Ohm’s Law',
        formula: 'V = I × R   (or I = V / R, R = V / I)',
        explanation: 'Voltage equals current times resistance. Useful for calculating voltage drops and circuit currents.'
      },
      {
        name: 'Electrical Power Equation',
        formula: 'P = V × I = I²R = V² / R',
        explanation: 'Electrical power (Watts) represents the rate of energy transformation into heat or light.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'The Water Pipe System',
        description: 'Voltage is the water pump providing pressure. Current is the liters per second flowing through the pipes. Resistance is a narrow constriction or sand filter slowing the water down. A switch is a shutoff valve.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Electrons travel at the speed of light through wires.',
        scientificReality: 'Individual electrons drift through copper wires at a surprisingly slow snail’s pace of just a few millimeters per MINUTE! What travels near the speed of light (~90% c) is the electromagnetic wave energy signal through the surrounding field.',
        whyItMatters: 'Turning on a light switch transmits electric field instantly, like pushing a pipe already packed with marbles.'
      },
      {
        myth: 'Current gets "used up" as it travels through a lightbulb.',
        scientificReality: 'Current is conserved! Every electron that enters the lightbulb leaves the lightbulb ($I_{in} = I_{out}$). What gets converted into heat and light is the POTENTIAL ENERGY (voltage) carried by the electrons, not the electrons themselves.',
        whyItMatters: 'Demonstrates Kirchhoff’s Current Law and conservation of charge.'
      }
    ],
    examTips: [
      'In series: $R_{eq} = R_1 + R_2 + R_3$. Adding more resistors increases total resistance and dims bulbs.',
      'In parallel: $\\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2}$. Adding more parallel branches DECREASES total equivalent resistance and draws MORE total current from the battery.',
      'A voltmeter is always connected in PARALLEL; an ammeter is always connected in SERIES.'
    ],
    flashcards: [
      {
        question: 'A 9V battery is connected to a circuit with a total resistance of 3 Ohms. What current flows through the circuit?',
        answer: '3 Amperes. (Using Ohm’s Law: $I = V / R = 9\\text{V} / 3\\,\\Omega = 3\\text{A}$).',
        hint: 'Use $I = V / R$.'
      },
      {
        question: 'Why are all the electrical wall outlets and lights in modern homes wired in parallel circuits rather than in series?',
        answer: 'Two reasons: 1) Each appliance receives full line voltage (120V) regardless of how many other devices are on. 2) If one device is turned off or breaks, the other branches remain powered and functional.',
        hint: 'Consider what happens when you turn off one lamp in your bedroom.'
      }
    ],
    relatedLabId: 'electric-circuits',
    relatedVideoId: 'phys-electric-circuit'
  },

  // ==========================================
  // 11. PHYSICS: LIGHT OPTICS & REFRACTION
  // ==========================================
  {
    id: 'light-optics-refraction',
    title: 'Light Optics: Reflection, Snell’s Law, Refraction & Lenses',
    shortTitle: 'Optics, Refraction & Lenses',
    subject: 'physics',
    grade: 'Grades 8–9',
    curriculumStandard: 'NGSS MS-PS4-2: Wave Reflection, Absorption & Refraction through Materials',
    readTimeMinutes: 5,
    badge: 'Wave Optics',
    summary: 'Light behaves both as an electromagnetic wave and as photons. When light encounters the boundary between two transparent optical media with different refractive indices (such as air and glass), its wave velocity changes. This speed differential causes the wavefront to pivot and bend—a phenomenon known as refraction, described mathematically by Snell’s Law.',
    coreConcepts: [
      {
        title: 'Speed of Light & Refractive Index ($n$)',
        explanation: 'In a vacuum, light travels at constant speed $c \\approx 3.00 \\times 10^8$ m/s. When light enters denser optical media, interactions with atomic electron clouds slow it down.',
        bulletPoints: [
          'Index of Refraction ($n = c / v$): Measures how much light slows down in that medium.',
          'Air: $n \\approx 1.00$ ($v \\approx 300,000$ km/s).',
          'Water: $n \\approx 1.33$ ($v \\approx 225,000$ km/s).',
          'Crown Glass: $n \\approx 1.52$ ($v \\approx 197,000$ km/s).',
          'Diamond: $n \\approx 2.42$ ($v \\approx 124,000$ km/s).'
        ]
      },
      {
        title: 'Snell’s Law & The Normal Line',
        explanation: 'Angles of incidence and refraction are always measured relative to the imaginary perpendicular line called the Normal ($\perp$ to surface):',
        bulletPoints: [
          'From Less Dense to Denser (Air → Glass): Light slows down and bends TOWARD the normal ($r < i$).',
          'From Denser to Less Dense (Glass → Air): Light speeds up and bends AWAY from the normal ($r > i$).',
          'Total Internal Reflection: If light tries to exit dense medium past the Critical Angle, it cannot escape and reflects 100% internally (basis of fiber-optic cables!).'
        ]
      },
      {
        title: 'Lenses: Convex vs. Concave',
        explanation: 'Lenses utilize curved glass boundaries to redirect light rays systematically:',
        bulletPoints: [
          'Convex (Converging) Lens: Thicker in the middle than edges; bends parallel incident light rays inward to a single focal point ($F$). Used in magnifying glasses, human eyes, and cameras.',
          'Concave (Diverging) Lens: Thinner in the middle; spreads parallel light rays outward as if originating from a virtual focus behind the lens. Used to correct nearsightedness (myopia).'
        ]
      }
    ],
    vocabulary: [
      {
        term: 'Refraction',
        definition: 'The change in direction of a wave propagating from one medium to another caused by a change in wave speed.',
        memoryAid: 'Bending of light due to speed change'
      },
      {
        term: 'Normal Line',
        definition: 'An imaginary reference line constructed perpendicular (at 90°) to the optical surface at the point of ray incidence.',
        memoryAid: '90-degree reference line'
      },
      {
        term: 'Focal Length (f)',
        definition: 'The distance from the center of a lens or curved mirror to its principal focal point.',
        memoryAid: 'Distance to focal hotspot'
      },
      {
        term: 'Chromatic Dispersion',
        definition: 'The separation of white light into its constituent rainbow colors because higher frequencies (violet) refract more than lower frequencies (red).',
        memoryAid: 'Prism splitting rainbow colors'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Snell’s Law of Refraction',
        formula: 'n₁ × sin(θ₁) = n₂ × sin(θ₂)',
        explanation: 'Where $n_1, n_2$ are refractive indices of the two media and $\\theta_1, \\theta_2$ are angles measured from the normal line.'
      },
      {
        name: 'Thin Lens Equation',
        formula: '1/f = 1/dₒ + 1/dᵢ',
        explanation: 'Relates focal length ($f$), object distance ($d_o$), and image distance ($d_i$).'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'Lawnmower Hitting Thick Mud',
        description: 'Picture a lawnmower rolling fast on smooth concrete toward a strip of thick mud at an angle. The right wheel hits the mud first and slows down instantly, while the left wheel is still rolling fast on concrete. This speed difference forces the lawnmower to pivot and change direction!'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Light bends inside the glass block because it is tired or deflected by atoms.',
        scientificReality: 'Light travels in a completely straight path inside the glass block! The bending occurs ONLY at the boundary interface where the velocity changes between media.',
        whyItMatters: 'Straight ray propagation is preserved within any homogeneous medium.'
      },
      {
        myth: 'Angles of incidence and refraction are measured from the flat mirror or glass surface.',
        scientificReality: 'In optical physics, angles are ALWAYS measured from the imaginary perpendicular NORMAL line (90° to surface).',
        whyItMatters: 'Measuring from surface results in incorrect trigonometry calculations in Snell’s Law.'
      }
    ],
    examTips: [
      'Snell’s Law mnemonic: "Fast to Slow, toward Normal go; Slow to Fast, away Normal blast!"',
      'Dispersion: Violet bends the most because it has the shortest wavelength and highest refractive index in glass; Red bends the least.',
      'Rainbows form through combined refraction, total internal reflection, and dispersion inside microscopic suspended raindrops.'
    ],
    flashcards: [
      {
        question: 'When a ray of light passes from air ($n=1.00$) into water ($n=1.33$) at an angle of 45°, does the refracted ray bend toward or away from the normal line?',
        answer: 'It bends TOWARD the normal line because water is optically denser and light slows down ($v_{water} < v_{air}$).',
        hint: 'Light slows down in water.'
      },
      {
        question: 'What optical phenomenon makes fiber optic cables capable of carrying internet laser data across thousands of miles without light leaking through the glass walls?',
        answer: 'Total Internal Reflection (TIR), which occurs because light hits the core-cladding boundary at an angle greater than the critical angle.',
        hint: '100% reflection inside the glass.'
      }
    ],
    relatedLabId: 'light-optics-refraction',
    relatedVideoId: 'phys-optics-refraction'
  },

  // ==========================================
  // 12. PHYSICS: NEWTON'S LAWS & MOMENTUM
  // ==========================================
  {
    id: 'forces-newtons-laws',
    title: 'Forces & Motion: Newton’s 3 Laws of Motion & Conservation of Momentum',
    shortTitle: 'Newton’s Laws & Momentum',
    subject: 'physics',
    grade: 'Grades 5–7',
    curriculumStandard: 'NGSS MS-PS2-1, MS-PS2-2: Forces, Collisions & Newton’s Laws',
    readTimeMinutes: 5,
    badge: 'Classical Mechanics',
    summary: 'Classical mechanics describes the motion of macroscopic objects governed by Isaac Newton’s three laws of motion published in 1687. These laws connect the concept of force (a push or pull) to inertia, acceleration, and interactive action-reaction pairs, laying the groundwork for the conservation of linear momentum in elastic and inelastic collisions.',
    coreConcepts: [
      {
        title: 'Newton’s First Law: The Law of Inertia',
        explanation: 'An object at rest stays at rest, and an object in uniform motion stays in motion at a constant velocity, unless acted upon by a non-zero net external force.',
        bulletPoints: [
          'Inertia: An object’s natural resistance to changes in its state of motion.',
          'Mass is the direct measure of inertia: A massive freight train requires vastly more force to start or stop than a bicycle.'
        ]
      },
      {
        title: 'Newton’s Second Law: Force & Acceleration ($F = ma$)',
        explanation: 'The acceleration of an object is directly proportional to the net force acting upon it and inversely proportional to its mass: $a = F_{net} / m$ or $F_{net} = m \\times a$.',
        bulletPoints: [
          'Force unit: Newton (N), where $1\\text{ N} = 1\\text{ kg} \\cdot \\text{m/s}^2$.',
          'Doubling the applied force doubles acceleration. Doubling the mass cuts acceleration in half.'
        ]
      },
      {
        title: 'Newton’s Third Law: Action & Reaction',
        explanation: 'For every action force, there is an equal in magnitude and opposite in direction reaction force. Forces ALWAYS occur in matched pairs acting on TWO DIFFERENT objects.',
        bulletPoints: [
          'Rocket Propulsion: The rocket engine exerts downward force on burning exhaust gas (action); the exhaust gas exerts an equal upward force on the rocket (reaction).',
          'Walking: Your foot pushes backward on Earth; Earth pushes forward on your foot.'
        ]
      },
      {
        title: 'Conservation of Linear Momentum',
        explanation: 'Linear momentum ($p = mv$) is conserved in any closed, isolated system: $p_{initial} = p_{final}$. In Newton’s cradle, when one swinging ball strikes the row, momentum and kinetic energy propagate through stationary center balls to eject exactly one ball on the opposite end.',
      }
    ],
    vocabulary: [
      {
        term: 'Inertia',
        definition: 'The tendency of an object to resist any change in its velocity (speed or direction).',
        memoryAid: 'Reluctance to accelerate'
      },
      {
        term: 'Net Force',
        definition: 'The vector sum of all individual forces acting upon an object simultaneously.',
        memoryAid: 'Resultant pulling or pushing force'
      },
      {
        term: 'Momentum (p)',
        definition: 'The product of an object’s mass and its velocity: $p = m \\times v$, measured in kg·m/s.',
        memoryAid: 'Quantity of motion = mass in motion'
      },
      {
        term: 'Elastic Collision',
        definition: 'A collision in which both total momentum and total kinetic energy are conserved without permanent deformation or heat loss.',
        memoryAid: 'Bouncy collision with zero kinetic energy loss'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Newton’s Second Law',
        formula: 'F_net = m × a',
        explanation: 'Net force equals mass (kg) times acceleration (m/s²).'
      },
      {
        name: 'Linear Momentum & Conservation',
        formula: 'p = m × v   and   m₁v₁ + m₂v₂ = m₁v₁\' + m₂v₂\'',
        explanation: 'Total initial momentum equals total final momentum before and after any collision.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'Skater on frictionless ice',
        description: 'If you stand on ice skates on frictionless ice holding a heavy medicine ball and throw it forward with force, you will glide backward with equal momentum. The ball moves fast because it has low mass; you move slower because you have high mass, but total momentum balances to zero.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'A continuous force is required to keep an object moving at constant speed.',
        scientificReality: 'According to Newton’s 1st law, an object in motion continues moving forever at constant velocity with ZERO force! On Earth, objects slow down only because invisible frictional forces and air resistance push back against them.',
        whyItMatters: 'In deep space, a Voyager spacecraft coasts billions of miles with its rocket engines turned off.'
      },
      {
        myth: 'Action-reaction forces cancel each other out to zero.',
        scientificReality: 'Action and reaction forces NEVER cancel each other out because they act on TWO DIFFERENT OBJECTS! Force 1 acts on Object A; Force 2 acts on Object B.',
        whyItMatters: 'Forces only cancel out when opposing forces act upon the SAME single body.'
      }
    ],
    examTips: [
      'Weight is a force ($W = mg$); Mass is the amount of matter (kg). Mass stays identical on the Moon, but weight is 1/6th as much.',
      'In Newton’s cradle, releasing 2 balls from the left always ejects exactly 2 balls from the right to satisfy simultaneous conservation of both momentum ($mv$) and kinetic energy ($\\frac{1}{2}mv^2$).',
      'Free body diagrams: Always draw all vectors starting from the center of mass pointing outward.'
    ],
    flashcards: [
      {
        question: 'A 1,200 kg car accelerates at 3 m/s². What net horizontal force must the tires exert against the road?',
        answer: '3,600 Newtons. (Using $F = ma = 1,200\\text{ kg} \\times 3\\text{ m/s}^2 = 3,600\\text{ N}$).',
        hint: 'Multiply mass by acceleration.'
      },
      {
        question: 'When a mosquito splatters against the windshield of a speeding semi-truck on the highway, which object experiences the greater impact force according to Newton’s Third Law?',
        answer: 'Both experience the EXACT SAME magnitude of force! (Newton’s 3rd Law: action equals reaction). However, the tiny mass of the mosquito results in an enormous acceleration/deceleration ($a = F/m$) that destroys it.',
        hint: 'Distinguish force from the resulting acceleration.'
      }
    ],
    relatedLabId: 'forces-newtons-laws',
    relatedVideoId: 'phys-newtons-cradle'
  },

  // ==========================================
  // 13. PHYSICS: SOLAR SYSTEM & KEPLER'S LAWS
  // ==========================================
  {
    id: 'phys-solar-system',
    title: 'The Solar System: Gravitation, Planetary Orbits & Kepler’s Three Laws',
    shortTitle: 'Solar System & Gravitational Orbits',
    subject: 'physics',
    grade: 'Grades 5–8',
    curriculumStandard: 'NGSS MS-ESS1-2: Gravity & Scale in the Solar System',
    readTimeMinutes: 5,
    badge: 'Astrophysics',
    summary: 'The solar system is a gravitationally bound celestial system comprising the Sun and the objects that orbit it. Formed 4.6 billion years ago from the collapse of a giant interstellar molecular cloud, planetary motions are governed by Newton’s Universal Law of Gravitation and Johannes Kepler’s three empirical laws of planetary motion.',
    coreConcepts: [
      {
        title: 'Kepler’s Three Laws of Planetary Motion',
        explanation: 'Johannes Kepler mathematically derived three planetary laws using Tycho Brahe’s observational data:',
        bulletPoints: [
          'First Law (Law of Ellipses): All planets orbit the Sun in elliptical paths, with the Sun situated at one of the two foci (not the exact center).',
          'Second Law (Law of Equal Areas): A line segment joining a planet and the Sun sweeps out equal areas during equal intervals of time. A planet moves fastest at perihelion (closest to Sun) and slowest at aphelion (farthest from Sun).',
          'Third Law (Harmonic Law): The square of the orbital period ($T^2$) is directly proportional to the cube of the semi-major axis of its orbit ($a^3$): $T^2 \\propto a^3$.'
        ]
      },
      {
        title: 'Newton’s Law of Universal Gravitation',
        explanation: 'Every particle in the universe attracts every other particle with a gravitational force directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers: $F_g = G \\frac{m_1 m_2}{r^2}$.',
      },
      {
        title: 'Orbital Velocity Differential',
        explanation: 'Because gravitational pull drops rapidly with distance ($1/r^2$), inner planets must orbit at much higher speeds to maintain orbital equilibrium without falling into the Sun. Mercury zips at 47 km/s (88-day year), Earth orbits at 30 km/s (365-day year), while Neptune coasts at only 5.4 km/s (165-year orbit).',
      }
    ],
    vocabulary: [
      {
        term: 'Ellipse',
        definition: 'A flattened geometric oval curve where the sum of the distances from any point on the curve to two fixed focal points is constant.',
        memoryAid: 'Squashed circle with two foci'
      },
      {
        term: 'Perihelion',
        definition: 'The point in the orbit of a planet where it is closest to the Sun, moving at maximum orbital speed.',
        memoryAid: 'Peri = close, Helios = Sun'
      },
      {
        term: 'Aphelion',
        definition: 'The point in the orbit of a planet where it is farthest from the Sun, moving at minimum orbital speed.',
        memoryAid: 'Ap = away, Helios = Sun'
      },
      {
        term: 'Centripetal Force',
        definition: 'The net inward center-directed force required to keep an object moving along a curved circular or elliptical trajectory.',
        memoryAid: 'Center-seeking orbital force provided by gravity'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Newton’s Universal Law of Gravitation',
        formula: 'F_g = G × (m₁ × m₂) / r²',
        explanation: 'Inverse-square law: If the distance between two planets is doubled, gravitational attraction drops to 1/4th ($2^2 = 4$).'
      },
      {
        name: 'Kepler’s Third Law for Earth-relative Units',
        formula: 'T² = a³',
        explanation: 'Where $T$ is orbital period in Earth years and $a$ is semi-major axis in Astronomical Units (AU).'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'Tetherball on a Rope',
        description: 'Swinging a tetherball on a short 1-meter string forces it to whip around your head at lightning speed. Extending the rope to 10 meters makes it travel in a long, lazy, slow circular loop.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Earth’s seasons are caused by Earth moving closer and farther from the Sun.',
        scientificReality: 'Earth’s orbit is nearly circular (eccentricity only 0.0167). Earth is actually closest to the Sun (perihelion) in early JANUARY during the Northern Hemisphere winter! Seasons are caused exclusively by Earth’s 23.5-degree axial tilt.',
        whyItMatters: 'Axial tilt changes solar incidence angle and daylight hours, creating seasons.'
      },
      {
        myth: 'There is zero gravity in space where astronauts float.',
        scientificReality: 'At the altitude of the International Space Station (~400 km), Earth’s gravity is still ~90% as strong as on the surface! Astronauts float because they are in continuous free-fall, orbiting Earth at 28,000 km/h so the curve of their fall matches the curve of the Earth.',
        whyItMatters: 'Weightlessness is free-fall (microgravity), not absence of gravity.'
      }
    ],
    examTips: [
      'Inverse Square Law: If distance triples ($3r$), gravitational force drops by $3^2 = 9$ times ($F/9$).',
      'Kepler’s 2nd Law proves planets do NOT travel at constant speed: they speed up near the Sun and slow down far away.',
      'Terrestrial inner planets (Mercury, Venus, Earth, Mars) are rocky and dense; Jovian outer planets (Jupiter, Saturn, Uranus, Neptune) are gaseous/icy giants.'
    ],
    flashcards: [
      {
        question: 'An asteroid orbits the Sun with a semi-major axis of 4 Astronomical Units (AU). According to Kepler’s Third Law ($T^2 = a^3$), what is its orbital period in Earth years?',
        answer: '8 Earth years. ($a^3 = 4^3 = 64$. Taking the square root: $T = \\sqrt{64} = 8$ years).',
        hint: 'Calculate $4^3$ then take the square root.'
      },
      {
        question: 'What provides the necessary centripetal force to keep the Moon in its stable orbit around the Earth?',
        answer: 'The gravitational attraction exerted by Earth’s mass on the Moon’s mass.',
        hint: 'Newton’s universal gravitation.'
      }
    ],
    relatedLabId: 'forces-newtons-laws',
    relatedVideoId: 'phys-solar-system'
  },

  // ==========================================
  // 14. PHYSICS: ELECTROMAGNETIC WAVES & LIGHT
  // ==========================================
  {
    id: 'phys-em-wave',
    title: 'Electromagnetic Waves: Transverse Field Oscillations & The EM Spectrum',
    shortTitle: 'Electromagnetic Waves & Spectrum',
    subject: 'physics',
    grade: 'Grades 7–9',
    curriculumStandard: 'NGSS MS-PS4-1, MS-PS4-2: Wave Properties & Information Technologies',
    readTimeMinutes: 5,
    badge: 'Wave Electrodynamics',
    summary: 'Electromagnetic (EM) waves are synchronized, mutually regenerating oscillations of electric and magnetic fields that propagate through space at the speed of light ($c \\approx 300,000$ km/s). Unlike mechanical sound waves, EM waves require no physical medium and can travel indefinitely across the total vacuum of interstellar space.',
    coreConcepts: [
      {
        title: 'Maxwell’s Equations & Transverse Self-Propagation',
        explanation: 'In the 1860s, James Clerk Maxwell unified electricity and magnetism, proving that a changing electric field creates a perpendicular magnetic field, and a changing magnetic field creates a perpendicular electric field.',
        bulletPoints: [
          'Oscillating Electric Field ($E$): Vibrates along the vertical axis.',
          'Oscillating Magnetic Field ($B$): Vibrates along the horizontal axis at exactly 90° (perpendicular) to the electric field.',
          'Direction of Propagation: Energy travels forward at right angles to both fields ($E \\times B$).'
        ]
      },
      {
        title: 'The Electromagnetic Spectrum Order',
        explanation: 'All EM waves travel at the identical speed of light in vacuum ($c = f \\lambda$), but differ across a vast continuous spectrum of frequencies and wavelengths:',
        bulletPoints: [
          'Radio Waves: Longest wavelength (meters to km), lowest frequency and photon energy. Used in AM/FM radio, WiFi, radar.',
          'Microwaves: Millimeter to centimeter wavelengths. Used in microwave ovens and satellite communication.',
          'Infrared (IR): Thermal heat radiation emitted by all warm objects.',
          'Visible Light: The narrow band detected by human retinas (Red ~700 nm to Violet ~400 nm).',
          'Ultraviolet (UV): Higher energy, causes sunburns and ozone absorption.',
          'X-Rays: Penetrate soft tissues, absorbed by dense bones for medical imaging.',
          'Gamma Rays: Shortest wavelength (<0.01 nm), highest frequency and ionizing nuclear energy.'
        ]
      },
      {
        title: 'Wave-Particle Duality & Photon Energy',
        explanation: 'Light behaves as continuous waves during propagation and diffraction, but interacts with matter as discrete energy packets called photons ($E = hf$). Higher frequency means higher photon energy.',
      }
    ],
    vocabulary: [
      {
        term: 'Transverse Wave',
        definition: 'A wave in which the oscillations are perpendicular (at right angles) to the direction of wave advance.',
        memoryAid: 'Crosswise perpendicular vibration'
      },
      {
        term: 'Wavelength (λ)',
        definition: 'The spatial distance between two successive identical crests or troughs of a wave, measured in meters.',
        memoryAid: 'Length of one full wave cycle'
      },
      {
        term: 'Frequency (f)',
        definition: 'The number of complete wave cycles passing a fixed point per second, measured in Hertz (1 Hz = 1/s).',
        memoryAid: 'Vibrations per second'
      },
      {
        term: 'Photon',
        definition: 'A quantum packet of electromagnetic radiation carrying energy proportional to wave frequency.',
        memoryAid: 'Bullet packet of light energy'
      }
    ],
    equationsAndLaws: [
      {
        name: 'The Universal Wave Equation',
        formula: 'c = f × λ',
        explanation: 'The speed of light ($c = 3.0 \\times 10^8$ m/s) equals frequency ($f$) times wavelength ($\\lambda$). Frequency and wavelength are inversely proportional.'
      },
      {
        name: 'Planck-Einstein Photon Relation',
        formula: 'E = h × f',
        explanation: 'Photon energy ($E$) is directly proportional to frequency ($f$), where $h$ is Planck’s constant ($6.626 \\times 10^{-34}$ J·s).'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'Synchronized Leapfrog Acrobats',
        description: 'Imagine two acrobats holding hands at right angles: as Acrobat E falls down, her movement launches Acrobat B sideways. In landing, Acrobat B launches Acrobat E back up. They leapfrog across millions of miles of empty vacuum without ever touching a floor.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Sound waves are part of the electromagnetic spectrum.',
        scientificReality: 'Sound waves are MECHANICAL longitudinal waves of colliding air particles! Sound CANNOT travel through the vacuum of space (speed in air ~343 m/s). Light is an ELECTROMAGNETIC transverse wave that travels through vacuum at 300,000,000 m/s.',
        whyItMatters: 'Explains why you see lightning flash instantly but hear the thunder clap seconds later.'
      },
      {
        myth: 'Radio waves travel slower than visible light.',
        scientificReality: 'ALL electromagnetic waves travel at the EXACT SAME SPEED in a vacuum: $c = 300,000$ km/s. A radio wave and a gamma ray travel side-by-side at identical velocity.',
        whyItMatters: 'Only their frequency, wavelength, and photon energy differ.'
      }
    ],
    examTips: [
      'Mnemonic for spectrum order from low to high frequency: "Raging Martians Invaded Venus Using X-ray Guns" (Radio, Microwave, Infrared, Visible, UV, X-ray, Gamma).',
      'Visible spectrum order from long to short wavelength: ROYGBIV (Red, Orange, Yellow, Green, Blue, Indigo, Violet). Red has lowest energy; Violet has highest visible energy.',
      'Remember: Ionizing radiation (UV, X-rays, Gamma) possesses enough photon energy to strip electrons from DNA atoms, posing cancer risks.'
    ],
    flashcards: [
      {
        question: 'If an FM radio station broadcasts at a frequency of 100 MHz ($1.0 \\times 10^8$ Hz), what is the wavelength of its radio wave in air ($c = 3.0 \\times 10^8$ m/s)?',
        answer: '3.0 meters. (Using $\\lambda = c / f = 3.0 \\times 10^8 / 1.0 \\times 10^8 = 3.0$ m).',
        hint: 'Use $\\lambda = c / f$.'
      },
      {
        question: 'Why are gamma rays hazardous to biological cells, while radio waves passing through our bodies are harmless?',
        answer: 'Gamma rays have extremely high frequencies, which according to Planck’s relation ($E=hf$) gives their photons sufficient ionizing energy to break covalent bonds and damage DNA. Radio photons have very low energy and cannot ionize atoms.',
        hint: 'Compare photon energy ($E=hf$) and ionizing capability.'
      }
    ],
    relatedLabId: 'light-optics-refraction',
    relatedVideoId: 'phys-em-wave'
  },

  // ==========================================
  // 15. MATHEMATICS: CHEMICAL RATIOS & PROPORTIONS
  // ==========================================
  {
    id: 'math-ratios-chemistry',
    title: 'Ratios, Proportions & Chemical Stoichiometry: Conservation of Mass',
    shortTitle: 'Ratios & Chemical Stoichiometry',
    subject: 'chemistry',
    grade: 'Grades 7–8',
    curriculumStandard: 'NGSS MS-PS1-5: Conservation of Mass & Chemical Proportions',
    readTimeMinutes: 4,
    badge: 'Chemistry Stoichiometry',
    summary: 'Ratios and proportions are mathematical tools used to quantify relationships between quantities. In chemistry and scientific manufacturing, stoichiometry applies proportional reasoning to balanced chemical equations, ensuring that the Law of Conservation of Mass is preserved and enabling engineers to scale recipes from laboratory milligrams to industrial metric tons.',
    coreConcepts: [
      {
        title: 'Ratios vs. Proportions',
        explanation: 'A ratio compares two quantities by division (e.g., $2:1$ or $\\frac{2}{1}$). A proportion is an equation stating that two ratios are mathematically equal: $\\frac{a}{b} = \\frac{c}{d}$.',
        bulletPoints: [
          'Cross-Multiplication Property: If $\\frac{a}{b} = \\frac{c}{d}$, then $a \\cdot d = b \\cdot c$.',
          'Unit Rates: The ratio of two measurements where the second term is 1 unit (e.g., $18$ grams per 1 mole).'
        ]
      },
      {
        title: 'Stoichiometric Molecular Coefficients',
        explanation: 'In the synthesis of water ($2H_2 + O_2 \\rightarrow 2H_2O$), the stoichiometric coefficients define an exact integer ratio: 2 molecules of diatomic hydrogen react with 1 molecule of diatomic oxygen to yield 2 molecules of water.',
        bulletPoints: [
          'Mole Ratio: $2 \\text{ mol } H_2 : 1 \\text{ mol } O_2 : 2 \\text{ mol } H_2O$.',
          'Scale-up: If you have 10 moles of $H_2$, you need exactly 5 moles of $O_2$ to produce 10 moles of $H_2O$.',
          'Limiting Reactant: The reactant that runs out first, capping the maximum product yield.'
        ]
      },
      {
        title: 'Conservation of Mass & Atom Accounting',
        explanation: 'According to Antoine Lavoisier’s Law of Conservation of Mass (1789), matter is neither created nor destroyed during chemical reactions. The total number and type of atoms on the reactant side must mathematically equal the product side.',
      }
    ],
    vocabulary: [
      {
        term: 'Stoichiometry',
        definition: 'The mathematical calculation of relative quantities of reactants and products in balanced chemical reactions.',
        memoryAid: 'Greek: stoicheion (element) + metron (measure)'
      },
      {
        term: 'Proportion',
        definition: 'A mathematical statement showing that two ratios or rates are equivalent ($a/b = c/d$).',
        memoryAid: 'Equal ratio equation'
      },
      {
        term: 'Limiting Reactant',
        definition: 'The substance in a chemical reaction that is completely consumed first, limiting the amount of product formed.',
        memoryAid: 'Bottleneck ingredient'
      },
      {
        term: 'Mole (mol)',
        definition: 'The SI unit of amount of substance containing Avogadro’s number ($6.022 \\times 10^{23}$) of particles.',
        memoryAid: 'Chemist’s dozen ($6.022 \\times 10^{23}$)'
      }
    ],
    equationsAndLaws: [
      {
        name: 'The Proportional Equivalence Rule',
        formula: 'a / b = c / d  ⟹  a × d = b × c',
        explanation: 'Cross-multiplication allows solving for any single unknown quantity in chemical scaling.'
      },
      {
        name: 'Conservation of Mass Equation',
        formula: 'Σ Mass (Reactants) = Σ Mass (Products)',
        explanation: 'The total mass of the closed reaction vessel remains completely identical before and after the reaction.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'The Bicycle Assembly Line',
        description: 'To assemble 1 bicycle, you need 2 wheels and 1 frame ($2\\text{ Wheels} + 1\\text{ Frame} \\rightarrow 1\\text{ Bike}$). If a warehouse has 100 wheels and 30 frames, how many bikes can you build? Only 30! The frames are the limiting reactant, leaving 40 unused excess wheels.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Mass is lost when wood burns because the ash weighs less than the log.',
        scientificReality: 'Mass is conserved! If you capture all the escaping smoke, steam ($H_2O$), and invisible carbon dioxide gas ($CO_2$) in a sealed chamber, the total mass of ash + gases equals the log + oxygen mass.',
        whyItMatters: 'Reactions that appear to lose mass are simply venting gases into the open atmosphere.'
      },
      {
        myth: 'You can change chemical subscripts to balance an equation (e.g. changing $H_2O$ to $H_2O_2$).',
        scientificReality: 'Changing subscripts creates a completely different chemical compound ($H_2O$ is harmless water; $H_2O_2$ is toxic bleach hydrogen peroxide)! You may ONLY change the leading coefficients ($2H_2O$).',
        whyItMatters: 'Subscripts define chemical identity; coefficients define quantity.'
      }
    ],
    examTips: [
      'Always balance the chemical equation before calculating mass or mole ratios!',
      'Check atom counts element by element: Reactant atoms = Product atoms.',
      'Unit factor cancellation: Set up ratios so units cancel out diagonally until you reach the target unit.'
    ],
    flashcards: [
      {
        question: 'In the balanced reaction $N_2 + 3H_2 \\rightarrow 2NH_3$ (Haber process), how many moles of hydrogen gas ($H_2$) are required to completely react with 4 moles of nitrogen gas ($N_2$)?',
        answer: '12 moles of $H_2$. (Ratio is $1\\text{ }N_2 : 3\\text{ }H_2$. Therefore, $4\\text{ moles } N_2 \\times 3 = 12\\text{ moles } H_2$).',
        hint: 'Use the mole ratio $3 / 1$.'
      },
      {
        question: 'If 4 grams of hydrogen gas react completely with 32 grams of oxygen gas to produce water, what mass of water vapor is produced?',
        answer: 'Exactly 36 grams of water. (By the Law of Conservation of Mass: $4\\text{g } H_2 + 32\\text{g } O_2 = 36\\text{g } H_2O$).',
        hint: 'Law of Conservation of Mass.'
      }
    ],
    relatedLabId: 'math-ratios-chemistry',
    relatedVideoId: 'math-chemical-ratios'
  },

  // ==========================================
  // 16. MATHEMATICS: KINEMATIC MOTION GRAPHS
  // ==========================================
  {
    id: 'math-motion-graphs',
    title: 'Kinematic Graphs: Interpreting Distance-Time & Velocity-Time Motion Curves',
    shortTitle: 'Interpreting Motion Graphs',
    subject: 'physics',
    grade: 'Grades 6–8',
    curriculumStandard: 'NGSS MS-PS2-2: Motion, Speed & Acceleration Graphs',
    readTimeMinutes: 5,
    badge: 'Physics Kinematics',
    summary: 'Graphs provide an intuitive visual representation of how physical systems change over time. In kinematics, distance-time ($s-t$) and velocity-time ($v-t$) graphs translate motion into geometric slopes and bounded areas, revealing instantaneous speed, steady velocity, and uniform acceleration through the mathematical concept of rate of change.',
    coreConcepts: [
      {
        title: 'Slope as Rate of Change (Rise over Run)',
        explanation: 'The slope of a linear graph is calculated as $\\text{Slope} = \\frac{\\Delta y}{\\Delta x} = \\frac{y_2 - y_1}{x_2 - x_1}$.',
        bulletPoints: [
          'On a Distance-Time Graph ($y = \\text{distance}, x = \\text{time}$): The slope equals Velocity ($v = \\Delta s / \\Delta t$).',
          'On a Velocity-Time Graph ($y = \\text{velocity}, x = \\text{time}$): The slope equals Acceleration ($a = \\Delta v / \\Delta t$).'
        ]
      },
      {
        title: 'Interpreting Distance-Time ($s-t$) Curves',
        explanation: 'Different curve profiles represent distinct motion states:',
        bulletPoints: [
          'Horizontal Flat Line (Slope = 0): Object is stationary / at rest.',
          'Straight Constant-Slope Diagonal: Object is traveling at constant, uniform speed.',
          'Curve Bending Upward (Parabolic): Slope is getting steeper, meaning velocity is increasing (Positive Acceleration).',
          'Curve Bending Downward (Plateauing): Slope is flattening, meaning object is slowing down (Deceleration).'
        ]
      },
      {
        title: 'Interpreting Velocity-Time ($v-t$) Curves & Area Under the Curve',
        explanation: 'A velocity-time graph provides two key pieces of information:',
        bulletPoints: [
          'Slope = Acceleration: A horizontal flat line on a $v-t$ graph means ZERO acceleration (steady speed).',
          'Area Under the Curve = Distance Traveled: Multiplying velocity ($y$-axis) by time ($x$-axis) yields distance ($v \\times t = s$). The geometric area of rectangles and triangles under the curve gives the exact total displacement.'
        ]
      }
    ],
    vocabulary: [
      {
        term: 'Slope',
        definition: 'The steepness of a line expressed as the ratio of vertical change (rise) to horizontal change (run).',
        memoryAid: '$\\text{Rise} / \\text{Run} = \\Delta y / \\Delta x$'
      },
      {
        term: 'Velocity',
        definition: 'The rate of change of displacement with respect to time ($v = \\Delta s / \\Delta t$), possessing both speed and direction.',
        memoryAid: 'Speed with a direction'
      },
      {
        term: 'Acceleration',
        definition: 'The rate of change of velocity with respect to time ($a = \\Delta v / \\Delta t$), measured in m/s².',
        memoryAid: 'How fast velocity is changing'
      },
      {
        term: 'Area Under Curve',
        definition: 'The geometric area bounded between a function curve and the horizontal time axis, representing cumulative displacement.',
        memoryAid: 'Area under $v-t$ graph = distance traveled'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Slope Formula for Velocity',
        formula: 'v = (s₂ - s₁) / (t₂ - t₁)',
        explanation: 'Instantaneous or average velocity equals change in position divided by elapsed time.'
      },
      {
        name: 'Uniform Acceleration Kinematic Equation',
        formula: 's = v₀t + ½at²',
        explanation: 'Under constant acceleration, distance grows quadratically with the square of time ($t^2$), creating a parabolic curve.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'The Mountain Trail Incline',
        description: 'Imagine hiking up a mountain. A flat horizontal plateau requires zero climbing effort (speed = 0). A gentle slope is a leisurely walk. A steep cliff face means you are gaining elevation at a ferocious rate!'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'A horizontal flat line on any motion graph means the object has stopped.',
        scientificReality: 'On a DISTANCE-time graph, a flat line means the object has stopped ($v=0$). But on a VELOCITY-time graph, a flat line means the object is moving at a STEADY CONSTANT SPEED ($a=0$)! For example, a car cruising at 60 mph on cruise control is a flat horizontal line on a $v-t$ graph.',
        whyItMatters: 'Always verify the $y$-axis label before interpreting graph features!'
      },
      {
        myth: 'A motion graph is a physical bird’s-eye map of the path the car drove.',
        scientificReality: 'A motion graph is a plot of mathematical variables over time, NOT a road map! A car moving along a straight road at changing speeds produces a curved distance-time graph.',
        whyItMatters: 'Curved lines represent changing numerical rates, not physical turns.'
      }
    ],
    examTips: [
      'Step 1 on any exam question: Check the $y$-axis! Is it Distance/Position ($m$) or Velocity/Speed ($m/s$)?',
      'Downward slope on $s-t$ graph: Object is moving backwards toward the starting origin.',
      'Downward slope on $v-t$ graph: Object is decelerating/slowing down.',
      'To find total distance on a $v-t$ graph: Split the area into rectangles ($l \\times w$) and triangles ($\\frac{1}{2} b \\times h$) and sum them up.'
    ],
    flashcards: [
      {
        question: 'On a velocity-time ($v-t$) graph, what does a straight line sloping downward from 20 m/s to 0 m/s over 4 seconds represent, and what is the acceleration?',
        answer: 'It represents uniform deceleration (braking to a stop). The acceleration is $-5\\text{ m/s}^2$ ($\\Delta v / \\Delta t = (0 - 20) / 4 = -5\\text{ m/s}^2$).',
        hint: 'Use $a = (v_f - v_i) / t$.'
      },
      {
        question: 'A cyclist travels at a constant velocity of 8 m/s for 15 seconds. What is the area under the curve on their velocity-time graph, and what physical quantity does it represent?',
        answer: 'Area = $8\\text{ m/s} \\times 15\\text{ s} = 120\\text{ meters}$. It represents the total distance traveled.',
        hint: 'Area of rectangle = height × width.'
      }
    ],
    relatedLabId: 'math-motion-graphs',
    relatedVideoId: 'math-motion-graphs'
  },

  // ==========================================
  // 17. MATHEMATICS: PLATONIC SOLIDS & EULER'S FORMULA
  // ==========================================
  {
    id: 'math-platonic-solids',
    title: 'Platonic Solids: Regular Polyhedra, Spatial Symmetry & Euler’s Formula',
    shortTitle: 'Platonic Solids & Euler’s Formula',
    subject: 'mathematics',
    grade: 'Grades 6–9',
    curriculumStandard: 'CCSS.MATH.CONTENT.7.G.A.3, 8.G.C.9: 3D Geometry, Polyhedra & Spatial Reasoning',
    readTimeMinutes: 4,
    badge: '3D Spatial Geometry',
    summary: 'A Platonic solid is a regular, convex three-dimensional polyhedron whose faces are congruent regular polygons and where the same number of faces meet at every vertex. Named after the ancient Greek philosopher Plato, exactly five such solids exist in three-dimensional space, all adhering to Leonhard Euler’s topological invariant formula: $V - E + F = 2$.',
    coreConcepts: [
      {
        title: 'The Five Regular Polyhedra',
        explanation: 'There are only 5 Platonic solids in all of geometry:',
        bulletPoints: [
          'Tetrahedron: 4 triangular faces ($V=4, E=6, F=4$). 3 triangles meet at each vertex.',
          'Hexahedron (Cube): 6 square faces ($V=8, E=12, F=6$). 3 squares meet at each vertex.',
          'Octahedron: 8 triangular faces ($V=6, E=12, F=8$). 4 triangles meet at each vertex.',
          'Dodecahedron: 12 pentagonal faces ($V=20, E=30, F=12$). 3 regular pentagons meet at each vertex.',
          'Icosahedron: 20 triangular faces ($V=12, E=30, F=20$). 5 triangles meet at each vertex.'
        ]
      },
      {
        title: 'Why Can There Only Be Exactly Five Platonic Solids?',
        explanation: 'Euclid proved in Book XIII of the Elements that it is mathematically impossible to have a 6th regular solid:',
        bulletPoints: [
          'Rule 1: At least 3 faces must meet at a vertex to form a 3D corner.',
          'Rule 2: The sum of the interior vertex angles must be strictly LESS than 360° (if they equal 360°, the polygons lie flat like floor tiles).',
          'Triangles (interior angle 60°): 3 meet ($180° < 360°$, Tetrahedron), 4 meet ($240° < 360°$, Octahedron), 5 meet ($300° < 360°$, Icosahedron). 6 triangles equal $360°$ (flat honeycomb, impossible in 3D).',
          'Squares (interior angle 90°): 3 meet ($270° < 360°$, Cube). 4 squares equal $360°$ (flat grid, impossible).',
          'Pentagons (interior angle 108°): 3 meet ($324° < 360°$, Dodecahedron). 4 pentagons equal $432° > 360°$ (impossible).',
          'Hexagons (interior angle 120°): 3 hexagons equal exactly $360°$ (flat honeycomb). Polygons with $\\ge 6$ sides can NEVER form a regular 3D polyhedron!'
        ]
      },
      {
        title: 'Euler’s Characteristic Formula for Polyhedra',
        explanation: 'For any convex polyhedron, the number of Vertices ($V$) minus the number of Edges ($E$) plus the number of Faces ($F$) is ALWAYS equal to the constant integer 2: $V - E + F = 2$.',
      }
    ],
    vocabulary: [
      {
        term: 'Polyhedron',
        definition: 'A three-dimensional solid figure bounded by flat polygonal faces joined along straight edges.',
        memoryAid: 'Greek: poly (many) + hedron (face/seat)'
      },
      {
        term: 'Vertex',
        definition: 'A corner point where three or more edges intersect in 3D space (plural: vertices).',
        memoryAid: 'Corner point'
      },
      {
        term: 'Edge',
        definition: 'The straight line segment boundary where two flat polygonal faces meet.',
        memoryAid: 'Straight boundary line'
      },
      {
        term: 'Euler’s Characteristic (χ)',
        definition: 'A topological invariant number that describes a surface’s shape regardless of bending ($V - E + F = 2$ for spheres and convex polyhedra).',
        memoryAid: 'V - E + F = 2'
      }
    ],
    equationsAndLaws: [
      {
        name: 'Euler’s Polyhedral Formula',
        formula: 'V - E + F = 2',
        explanation: 'Applies to all convex polyhedra. For a cube: 8 vertices - 12 edges + 6 faces = 2.'
      },
      {
        name: 'Deficit Angle Formula (Descartes)',
        formula: 'Σ Deficits = 720° = 4π radians',
        explanation: 'The sum of all vertex angle deficits of any convex polyhedron is always exactly 720°.'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'The Tablecloth Corner Folding',
        description: 'To sew the corner of a 3D box, you must cut a slice out of a flat circle of fabric so the remaining cloth pinches together into a 3D cone. If the angles sum to 360°, the fabric stays completely flat on the floor!'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'A soccer ball is a Platonic solid.',
        scientificReality: 'A standard soccer ball is a TRUNCATED ICOSAHEDRON (an Archimedean solid), NOT a Platonic solid. It contains TWO different types of faces (12 pentagons and 20 hexagons), violating the Platonic requirement of identical congruent faces.',
        whyItMatters: 'Platonic solids must be composed of 100% identical regular polygon faces.'
      },
      {
        myth: 'You can make a Platonic solid using regular hexagons.',
        scientificReality: 'Three regular hexagons meeting at a vertex sum to $120° \\times 3 = 360°$, forming a completely flat 2D tile plane like bathroom tile or bee honeycomb. It has zero angle deficit and cannot curve into 3D space.',
        whyItMatters: 'Fundamental proof why only 5 Platonic solids exist.'
      }
    ],
    examTips: [
      'Verify Euler’s formula on exams: Cube ($8 - 12 + 6 = 2$), Tetrahedron ($4 - 6 + 4 = 2$), Dodecahedron ($20 - 30 + 12 = 2$).',
      'Dual polyhedra: Connecting the center points of a cube’s 6 faces creates an Octahedron (and vice versa); connecting centers of an Icosahedron creates a Dodecahedron; Tetrahedron is self-dual.',
      'Platonic solids have optimal rotational symmetry used in polyhedral dice (d4, d6, d8, d12, d20).'
    ],
    flashcards: [
      {
        question: 'A convex polyhedron has 14 faces and 24 edges. Using Euler’s formula ($V - E + F = 2$), how many vertices must this polyhedron have?',
        answer: '12 vertices. ($V - 24 + 14 = 2 \\implies V - 10 = 2 \\implies V = 12$).',
        hint: 'Rearrange $V = 2 + E - F$.'
      },
      {
        question: 'Why is it impossible to construct a regular Platonic solid with hexagonal (6-sided) faces?',
        answer: 'A regular hexagon has internal angles of 120°. At least 3 faces must meet at a vertex, but $120° \\times 3 = 360°$. Since 360° lies completely flat, there is zero angular deficit to create a 3D corner.',
        hint: 'Calculate the sum of three 120-degree angles.'
      }
    ],
    relatedLabId: 'math-motion-graphs',
    relatedVideoId: 'math-platonic-solids'
  },

  // ==========================================
  // 18. MATHEMATICS: 3D VECTORS & COORDINATE SPACE
  // ==========================================
  {
    id: 'math-vector-plane',
    title: '3D Vectors & Cartesian Coordinate Space: R³ Geometry, Addition & Magnitude',
    shortTitle: '3D Vectors & Coordinate Space',
    subject: 'mathematics',
    grade: 'Grades 7–9',
    curriculumStandard: 'CCSS.MATH.CONTENT.HSN.VM.A.1, A.2: Vector Quantities, Magnitude & Operations',
    readTimeMinutes: 5,
    badge: 'Spatial Mathematics',
    summary: 'A vector is a mathematical quantity possessing both magnitude (length/size) and spatial direction. While scalar quantities (like mass, temperature, or time) are described by a single number, vectors in three-dimensional space ($\mathbb{R}^3$) require three orthogonal coordinates $(x, y, z)$. Vectors are foundational to physics kinematics, robotics, video game 3D engines, and aerospace navigation.',
    coreConcepts: [
      {
        title: 'The 3D Cartesian Coordinate System ($\mathbb{R}^3$)',
        explanation: 'Three mutually perpendicular axes intersect at the origin $(0, 0, 0)$:',
        bulletPoints: [
          'X-axis (Red): Horizontal width / left-right.',
          'Y-axis (Green): Vertical height / up-down.',
          'Z-axis (Blue): Depth / forward-backward.',
          'Right-Hand Rule: Point index finger forward (X), middle finger left (Y), thumb points straight up (Z).'
        ]
      },
      {
        title: 'Vector Magnitude in 3D (3D Pythagorean Theorem)',
        explanation: 'The length or magnitude of a vector $\\vec{v} = \\langle x, y, z \\rangle$ is calculated by applying the Pythagorean theorem across two successive perpendicular triangles:',
        bulletPoints: [
          'Formula: $|\\vec{v}| = \\sqrt{x^2 + y^2 + z^2}$.',
          'Example: For vector $\\vec{v} = \\langle 2, 3, 6 \\rangle$, magnitude is $\\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$ units.'
        ]
      },
      {
        title: 'Vector Addition & Resultant Vectors',
        explanation: 'Vectors can be added algebraically by components or geometrically tip-to-tail:',
        bulletPoints: [
          'Component Addition: $\\vec{A} + \\vec{B} = \\langle A_x + B_x, A_y + B_y, A_z + B_z \\rangle$.',
          'Head-to-Tail Geometric Rule: Place the tail of vector $\\vec{B}$ at the arrow head of vector $\\vec{A}$. The Resultant Vector $\\vec{R}$ points from the start of $\\vec{A}$ to the tip of $\\vec{B}$.'
        ]
      }
    ],
    vocabulary: [
      {
        term: 'Vector',
        definition: 'A quantity specified by both a numerical magnitude and a directional orientation in space.',
        memoryAid: 'Arrow with length and direction'
      },
      {
        term: 'Scalar',
        definition: 'A physical quantity completely described by a single real number representing magnitude without direction (e.g., speed, mass, energy).',
        memoryAid: 'Just a number with units'
      },
      {
        term: 'Resultant Vector',
        definition: 'The single combined vector that represents the mathematical sum of two or more individual vectors.',
        memoryAid: 'Final composite displacement'
      },
      {
        term: 'Unit Vector',
        definition: 'A vector with a magnitude of exactly 1 unit, used to indicate direction ($\hat{i}, \hat{j}, \hat{k}$).',
        memoryAid: 'Direction marker with length = 1'
      }
    ],
    equationsAndLaws: [
      {
        name: '3D Vector Magnitude (Pythagorean Formula)',
        formula: '|v| = √(x² + y² + z²)',
        explanation: 'Computes spatial Euclidean distance from origin to coordinate $(x, y, z)$.'
      },
      {
        name: 'Vector Dot Product',
        formula: 'A · B = A_x B_x + A_y B_y + A_z B_z = |A| |B| cos(θ)',
        explanation: 'If the dot product between two non-zero vectors is 0, the vectors are exactly orthogonal (perpendicular at 90°).'
      }
    ],
    realWorldAnalogies: [
      {
        title: 'Piloting a Quadcopter Drone',
        description: 'To navigate a drone to a high tree branch, the pilot commands 3 instructions: fly 10 meters East (X), fly 5 meters North (Y), and climb 12 meters vertically into the sky (Z). The direct line-of-sight flight path through the air is the 3D resultant vector.'
      }
    ],
    commonMisconceptions: [
      {
        myth: 'Speed and velocity are the exact same thing in mathematics and physics.',
        scientificReality: 'Speed is a SCALAR (magnitude only, e.g., 60 mph). Velocity is a VECTOR (magnitude AND direction, e.g., 60 mph due Northeast). If a car travels in a circle at a steady 60 mph, its speed is constant, but its velocity is constantly changing because its direction is continually pivoting!',
        whyItMatters: 'A changing velocity vector implies active centripetal acceleration even if speed is constant.'
      },
      {
        myth: 'Adding vectors with lengths 3 and 4 always equals 7.',
        scientificReality: 'Vector addition depends on directional angle! Two vectors of magnitude 3 and 4 can yield any resultant between 1 (opposing directions: $4 - 3 = 1$) and 7 (identical direction: $4 + 3 = 7$). If they meet at right angles, their resultant is $\\sqrt{3^2 + 4^2} = 5$!',
        whyItMatters: 'Vectors require spatial geometric addition, not simple arithmetic addition.'
      }
    ],
    examTips: [
      '3D distance between two coordinates $(x_1, y_1, z_1)$ and $(x_2, y_2, z_2)$: $d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}$.',
      'Two perpendicular vectors have a dot product of ZERO: $\\vec{A} \\cdot \\vec{B} = 0$.',
      'To reverse vector direction: Multiply by scalar -1 ($-\\vec{v} = \\langle -x, -y, -z \\rangle$).'
    ],
    flashcards: [
      {
        question: 'What is the magnitude of the 3D displacement vector $\\vec{d} = \\langle 1, 2, 2 \\rangle$ meters?',
        answer: '3 meters. ($|\\vec{d}| = \\sqrt{1^2 + 2^2 + 2^2} = \\sqrt{1 + 4 + 4} = \\sqrt{9} = 3$ m).',
        hint: 'Apply $\\sqrt{x^2 + y^2 + z^2}$.'
      },
      {
        question: 'Given vector $\\vec{A} = \\langle 3, -1, 4 \\rangle$ and vector $\\vec{B} = \\langle 2, 5, -2 \\rangle$, calculate the resultant vector $\\vec{R} = \\vec{A} + \\vec{B}$.',
        answer: '$\\vec{R} = \\langle 5, 4, 2 \\rangle$. (Add corresponding components: $3+2=5$, $-1+5=4$, $4+(-2)=2$).',
        hint: 'Add $x$, $y$, and $z$ components separately.'
      }
    ],
    relatedLabId: 'math-motion-graphs',
    relatedVideoId: 'math-vector-plane'
  }
];

export const getNoteByTopicId = (id: string): TopicNote | undefined => {
  return ALL_TOPIC_NOTES.find(
    (n) => n.id === id || n.relatedLabId === id || n.relatedVideoId === id
  );
};
