import { HeartPart, JourneyStep } from '../types';

export const HEART_PARTS: HeartPart[] = [
  {
    id: 'right-atrium',
    name: 'Right Atrium',
    scientificName: 'Atrium dextrum',
    category: 'chamber',
    bloodType: 'deoxygenated',
    oxygenPercentage: '~70-75% O₂',
    wallThickness: 'Thin (~2-3 mm)',
    primaryRole: 'Receives oxygen-depleted blood from all tissues of the body through the vena cavae.',
    howItWorks: 'Acts as the primary intake pool for stale, deoxygenated blood returning after delivering fuel to body cells. When it relaxes (diastole), blood rushes in. When it contracts, it pushes blood downward through the tricuspid valve into the right ventricle.',
    connectsWith: ['Superior Vena Cava', 'Inferior Vena Cava', 'Tricuspid Valve'],
    funFact: 'Contains the Sinoatrial (SA) Node—the natural electrical pacemaker that sets your heart rate without needing a command from your brain!',
    analogy: 'The arrival terminal at an airport where tired passengers disembark after long journeys.'
  },
  {
    id: 'right-ventricle',
    name: 'Right Ventricle',
    scientificName: 'Ventriculus dexter',
    category: 'chamber',
    bloodType: 'deoxygenated',
    oxygenPercentage: '~70-75% O₂',
    wallThickness: 'Medium (~4-5 mm)',
    primaryRole: 'Pumps oxygen-poor blood to the lungs through the pulmonary artery for gas exchange.',
    howItWorks: 'Receives blood from the right atrium and squeezes with moderate pressure. It pushes blood upward across the pulmonary valve into the pulmonary trunk, sending it towards the left and right lungs.',
    connectsWith: ['Tricuspid Valve', 'Pulmonary Valve', 'Pulmonary Artery'],
    funFact: 'Its muscle wall is crescent-shaped and roughly 3 times thinner than the left ventricle because the lungs are right next door!',
    analogy: 'A short-range cargo shuttle that delivers empty oxygen tanks to the refill depot (the lungs).'
  },
  {
    id: 'left-atrium',
    name: 'Left Atrium',
    scientificName: 'Atrium sinistrum',
    category: 'chamber',
    bloodType: 'oxygenated',
    oxygenPercentage: '~95-98% O₂ (Bright Red)',
    wallThickness: 'Thin (~3 mm)',
    primaryRole: 'Receives fresh, oxygen-rich blood returning from the lungs via four pulmonary veins.',
    howItWorks: 'Collects purified, oxygenated blood from both lungs. When filled, it contracts gently to push blood downward across the mitral (bicuspid) valve into the left ventricle.',
    connectsWith: ['Pulmonary Veins', 'Mitral (Bicuspid) Valve'],
    funFact: 'Although the pulmonary veins carry blood into an atrium, they are the ONLY veins in the adult human body carrying bright, oxygen-rich blood!',
    analogy: 'The VIP reception lounge receiving freshly recharged batteries ready for distribution.'
  },
  {
    id: 'left-ventricle',
    name: 'Left Ventricle',
    scientificName: 'Ventriculus sinister',
    category: 'chamber',
    bloodType: 'oxygenated',
    oxygenPercentage: '~95-98% O₂ (High Pressure)',
    wallThickness: 'Very Thick (~10-15 mm)',
    primaryRole: 'The powerhouse pump that propels oxygenated blood under high pressure through the aorta to the entire body.',
    howItWorks: 'Possesses the heaviest myocardium (muscle layer). When it contracts, it generates tremendous pressure (~120 mmHg) to force open the aortic valve and drive blood all the way from the brain down to the fingertips and toes.',
    connectsWith: ['Mitral (Bicuspid) Valve', 'Aortic Valve', 'Aorta'],
    funFact: 'The left ventricle exerts enough force during each beat to squirt liquid up to 9 meters (30 feet) into the air!',
    analogy: 'A high-powered water cannon or jet engine that delivers fuel to an entire metropolis.'
  },
  {
    id: 'vena-cava',
    name: 'Superior & Inferior Vena Cava',
    category: 'vessel',
    bloodType: 'deoxygenated',
    oxygenPercentage: '~70% O₂',
    wallThickness: 'Wide lumen, low pressure',
    primaryRole: 'The two largest veins that return oxygen-poor blood from the upper and lower body to the right atrium.',
    howItWorks: 'Superior vena cava collects blood from the head, neck, and arms; Inferior vena cava collects blood from the abdomen, organs, and legs.',
    connectsWith: ['Right Atrium'],
    funFact: 'The Inferior Vena Cava is the largest vein in the entire human body!',
    analogy: 'Major interstate highways bringing delivery trucks back to headquarters.'
  },
  {
    id: 'pulmonary-artery',
    name: 'Pulmonary Artery',
    category: 'vessel',
    bloodType: 'deoxygenated',
    oxygenPercentage: '~70-75% O₂',
    wallThickness: 'Elastic arterial wall',
    primaryRole: 'Carries deoxygenated blood from the right ventricle to the lungs.',
    howItWorks: 'Splits into the Left and Right Pulmonary Arteries, leading to each lung where carbon dioxide is exhaled and fresh oxygen is absorbed.',
    connectsWith: ['Right Ventricle', 'Pulmonary Valve', 'Lungs'],
    funFact: 'The only arteries in the adult body carrying deoxygenated blood! (Rule: Arteries carry blood Away from the heart).',
    analogy: 'The one-way pipeline carrying empty oxygen canisters directly to the gas refill plant.'
  },
  {
    id: 'pulmonary-veins',
    name: 'Pulmonary Veins',
    category: 'vessel',
    bloodType: 'oxygenated',
    oxygenPercentage: '~98% O₂',
    wallThickness: 'Venous wall',
    primaryRole: 'Brings freshly oxygenated blood from the lungs into the left atrium.',
    howItWorks: 'Four pulmonary veins (two from each lung) pour bright scarlet blood straight into the left atrium.',
    connectsWith: ['Lungs', 'Left Atrium'],
    funFact: 'They are the only veins in your body that carry oxygen-rich, bright red blood!',
    analogy: 'The express inbound pipelines returning with fully charged energy.'
  },
  {
    id: 'aorta',
    name: 'Aorta & Aortic Arch',
    category: 'vessel',
    bloodType: 'oxygenated',
    oxygenPercentage: '~98% O₂ (Highest Pressure)',
    wallThickness: 'Extremely thick & elastic (~2.5 cm diameter)',
    primaryRole: 'The body’s master pipeline distributing oxygen-rich blood to all systemic organs.',
    howItWorks: 'Curves over the top of the heart like a walking cane handle (aortic arch), branching off arteries to the brain and arms before traveling down through the chest to supply the kidneys and legs.',
    connectsWith: ['Left Ventricle', 'Aortic Valve', 'Systemic Arteries'],
    funFact: 'Your aorta is about the same thickness as a common garden hose!',
    analogy: 'The main water aqueduct distributing pressurized clean water across a sprawling city.'
  },
  {
    id: 'tricuspid-valve',
    name: 'Tricuspid Valve',
    category: 'valve',
    bloodType: 'deoxygenated',
    oxygenPercentage: '~72% O₂',
    wallThickness: '3 flexible cusps/flaps',
    primaryRole: 'Prevents backflow of blood from the right ventricle into the right atrium during contraction.',
    howItWorks: 'Has 3 triangular leaflets anchored by tiny cords (chordae tendineae) called heart strings. It snaps shut when the ventricle squeezes.',
    connectsWith: ['Right Atrium', 'Right Ventricle'],
    funFact: 'The snapping shut of this valve and the mitral valve produces the famous first heart sound: "LUB"!',
    analogy: 'A secure one-way security turnstile that prevents anyone from walking back into the entry hall.'
  },
  {
    id: 'mitral-valve',
    name: 'Mitral / Bicuspid Valve',
    category: 'valve',
    bloodType: 'oxygenated',
    oxygenPercentage: '~98% O₂',
    wallThickness: '2 strong cusps',
    primaryRole: 'Guards the doorway between the left atrium and the high-pressure left ventricle.',
    howItWorks: 'Has two sturdy flaps that open to fill the left ventricle, then seal tight under immense systolic pressure so blood does not leak back up into the lungs.',
    connectsWith: ['Left Atrium', 'Left Ventricle'],
    funFact: 'Named "Mitral" because its two flaps resemble a bishop’s pointed ceremonial hat (a miter)!',
    analogy: 'A heavy-duty floodgate engineered to withstand high hydraulic pressure.'
  },
  {
    id: 'septum',
    name: 'Interventricular Septum',
    category: 'septum',
    bloodType: 'mixed',
    oxygenPercentage: 'Barrier Wall',
    wallThickness: 'Solid muscular wall (~12 mm)',
    primaryRole: 'Separates the right and left sides of the heart so oxygen-poor and oxygen-rich blood never mix.',
    howItWorks: 'Forms a thick muscular barrier between the ventricles, preserving high systemic pressure on the left side and lower pulmonary pressure on the right.',
    connectsWith: ['Right Ventricle', 'Left Ventricle'],
    funFact: 'A hole in this wall at birth is called a "ventricular septal defect" or heart murmur, which doctors can detect by listening closely!',
    analogy: 'The fireproof central dividing wall between two semi-detached townhomes.'
  }
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: 1,
    title: 'Body to Right Atrium',
    highlightPartId: 'right-atrium',
    bloodStatus: 'deoxygenated',
    heading: 'Arrival of Oxygen-Depleted Blood',
    summary: 'Blood returning from your muscles and organs has given away its oxygen and picked up carbon dioxide waste. It drains through the Superior and Inferior Vena Cava into the Right Atrium.',
    actionDetails: 'The Right Atrium gently expands as it fills with blue-coded (oxygen-poor) blood. It acts as the intake reservoir.',
    keyTakeaway: 'Always remember: The RIGHT side of the heart handles oxygen-POOR blood.'
  },
  {
    step: 2,
    title: 'Into the Right Ventricle',
    highlightPartId: 'right-ventricle',
    bloodStatus: 'deoxygenated',
    heading: 'Crossing the Tricuspid Valve',
    summary: 'The Right Atrium contracts, squeezing blood downward through the 3 flaps of the Tricuspid Valve into the Right Ventricle.',
    actionDetails: 'As the Right Ventricle fills, the tricuspid valve snaps tightly shut to prevent blood from sloshing backwards.',
    keyTakeaway: 'Valves are one-way hydraulic check valves that ensure forward flow only.'
  },
  {
    step: 3,
    title: 'Off to the Lungs!',
    highlightPartId: 'pulmonary-artery',
    bloodStatus: 'deoxygenated',
    heading: 'Pumping Toward the Pulmonary Capillaries',
    summary: 'The Right Ventricle contracts, forcing blood past the Pulmonary Valve and up into the Pulmonary Artery, splitting toward the left and right lungs.',
    actionDetails: 'In the lungs, blood releases carbon dioxide (which you exhale) and absorbs fresh oxygen molecules from inhaled air into hemoglobin.',
    keyTakeaway: 'The pulmonary artery is the only artery in adults carrying deoxygenated blood.'
  },
  {
    step: 4,
    title: 'Lungs to Left Atrium',
    highlightPartId: 'left-atrium',
    bloodStatus: 'oxygenated',
    heading: 'Return of Oxygen-Rich Blood',
    summary: 'Now bright scarlet red and packed with oxygen, blood returns from both lungs through four Pulmonary Veins into the Left Atrium.',
    actionDetails: 'The Left Atrium receives this newly oxygenated blood, relaxing to fill up before pumping it down into the main chamber.',
    keyTakeaway: 'The LEFT side of the heart handles OXYGEN-RICH blood.'
  },
  {
    step: 5,
    title: 'Filling the Powerhouse',
    highlightPartId: 'left-ventricle',
    bloodStatus: 'oxygenated',
    heading: 'Charging the Left Ventricle',
    summary: 'The Left Atrium squeezes blood through the Mitral (Bicuspid) Valve directly into the thick, muscular Left Ventricle.',
    actionDetails: 'The Left Ventricle has the thickest muscle wall in the entire circulatory system. It fills completely with oxygenated blood.',
    keyTakeaway: 'The Left Ventricle is heavily muscled because it must supply the entire body, not just the lungs.'
  },
  {
    step: 6,
    title: 'Aorta to the Entire Body',
    highlightPartId: 'aorta',
    bloodStatus: 'oxygenated',
    heading: 'High-Pressure Blast to Every Organ',
    summary: 'With immense force, the Left Ventricle contracts! Blood blasts past the Aortic Valve into the Aorta, surging toward your brain, arms, organs, and toes.',
    actionDetails: 'This powerful contraction generates your systolic pulse (felt at your wrist or neck). Once delivered, the cycle repeats ~100,000 times every single day!',
    keyTakeaway: 'The Aorta is the master distribution artery of the human body.'
  }
];
