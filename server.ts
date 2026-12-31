import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Singleton cached Gemini SDK client keyed by current GEMINI_API_KEY
const GEMINI_MODEL = 'gemini-helium';
const ALLOWED_GRADES = new Set(['Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9']);
const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_ITEMS = 6;
const MAX_HISTORY_CONTENT_LENGTH = 2000;
const GEMINI_TIMEOUT_MS = 25000;

let cachedApiKey: string | null = null;
let cachedClient: GoogleGenAI | null = null;

function getAIClient(): { ai: GoogleGenAI | null; hasKey: boolean } {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
  if (!apiKey) {
    cachedApiKey = null;
    cachedClient = null;
    return { ai: null, hasKey: false };
  }

  if (cachedClient && cachedApiKey === apiKey) {
    return { ai: cachedClient, hasKey: true };
  }

  try {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedApiKey = apiKey;
    return { ai: cachedClient, hasKey: true };
  } catch (e) {
    console.error('Error instantiating GoogleGenAI:', e);
    cachedApiKey = null;
    cachedClient = null;
    return { ai: null, hasKey: false };
  }
}

function isSimpleGreeting(text: string): boolean {
  return /^(hi+|hello+|hey+|greetings|good\s+(morning|afternoon|evening)|howdy|help|who are you|what can you do)[!.?\s]*$/i.test(text);
}

interface SanitizedHistoryItem {
  role: 'user' | 'model';
  content: string;
}

function sanitizeHistory(history: unknown): { items: SanitizedHistoryItem[]; error?: string } {
  if (history === undefined || history === null) {
    return { items: [] };
  }
  if (!Array.isArray(history)) {
    return { items: [], error: 'History must be an array' };
  }

  const valid: SanitizedHistoryItem[] = [];
  for (const entry of history) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    const role = (entry as Record<string, unknown>).role;
    const content = (entry as Record<string, unknown>).content;
    if ((role === 'user' || role === 'model') && typeof content === 'string') {
      const trimmed = content.trim();
      if (trimmed.length > 0) {
        valid.push({
          role,
          content: trimmed.slice(0, MAX_HISTORY_CONTENT_LENGTH),
        });
      }
    }
  }

  return { items: valid.slice(-MAX_HISTORY_ITEMS) };
}

function mapGeminiError(apiError: unknown): { status: number; message: string } {
  const err = apiError as { status?: number; code?: number; message?: string } | null;
  const rawStatus = typeof err?.status === 'number' ? err.status : typeof err?.code === 'number' ? err.code : 0;
  const rawMessage = typeof err?.message === 'string' ? err.message : '';

  if (rawMessage.toLowerCase().includes('timed out')) {
    return {
      status: 504,
      message: 'VehaBot took too long to respond. Please try again in a moment.',
    };
  }

  if (rawStatus === 401 || rawStatus === 403 || /api key|permission|unauthenticated|forbidden/i.test(rawMessage)) {
    return {
      status: 403,
      message: 'Gemini API authentication failed. Please verify GEMINI_API_KEY in Settings > Secrets.',
    };
  }

  if (rawStatus === 429 || /quota|rate limit|resource_exhausted/i.test(rawMessage)) {
    return {
      status: 429,
      message: 'Gemini AI rate limit or quota has been reached. Please wait briefly and try again.',
    };
  }

  if (rawStatus === 400) {
    return {
      status: 400,
      message: 'The question could not be processed by the AI service. Please rephrase and try again.',
    };
  }

  return {
    status: 502,
    message: 'VehaBot is temporarily unable to reach the AI service. Please try again shortly.',
  };
}

// Comprehensive Curated Pedagogical Knowledge Base for Grades 5-9 STEM
interface KnowledgeItem {
  subject: string;
  topic: string;
  keywords: string[];
  answer: string;
  analogy: string;
  hint: string;
  question: string;
}

const STEM_KNOWLEDGE_BASE: KnowledgeItem[] = [
  // 1. Human Heart & Circulation
  {
    subject: 'Biology',
    topic: 'Heart Chambers & Dual Circulation',
    keywords: ['heart', 'chamber', 'atrium', 'atria', 'ventricle', 'circulation', 'double-pump', 'myocardium'],
    answer: "The human heart has 4 chambers: two upper atria (Right and Left Atrium) and two lower ventricles (Right and Left Ventricle). It functions as two synchronized pumps side-by-side. The right side receives oxygen-depleted blood returning from body tissues and pumps it to the lungs for gas exchange. The left side collects freshly oxygenated blood from the lungs and pumps it under high pressure to your entire body through the aorta.",
    analogy: "Think of the heart as a 2-story duplex with 4 rooms. The upstairs lounges (atria) gently welcome incoming travelers, while the downstairs launchpads (ventricles) powerfully fire them out on their cross-country road trips!",
    hint: "Toggle between 2D and 3D in the Heart Lab to trace the blue deoxygenated path vs the bright red oxygenated path.",
    question: "Why do you think oxygen-rich and oxygen-poor blood are strictly separated by the central septum wall?"
  },
  {
    subject: 'Biology',
    topic: 'Left Ventricle Muscle Thickness',
    keywords: ['thick', 'left ventricle', 'muscle wall', 'thicker', 'pressure', '120 mmhg'],
    answer: "The left ventricle wall is 3 to 4 times thicker than the right ventricle because it has the toughest job in the body: it must generate ~120 mmHg of pressure to propel blood all the way from your scalp down to the tips of your toes. In contrast, the right ventricle only needs about 25 mmHg of gentle pressure to send blood next door into the delicate, spongy lungs.",
    analogy: "Imagine two athletes throwing baseballs: one only needs to toss the ball across a small driveway (to the lungs), while the other must throw the ball across an entire football stadium (to the whole body). The second athlete needs much bigger arm muscles!",
    hint: "Inspect the cross-section view in our 2D diagram—observe the thick muscular red border around the left ventricle.",
    question: "What would happen if the right ventricle pumped blood with the same violent pressure as the left ventricle?"
  },
  {
    subject: 'Biology',
    topic: 'Heart Valves & Heartbeat Sound',
    keywords: ['valve', 'backflow', 'lub-dub', 'sound', 'tricuspid', 'bicuspid', 'mitral', 'aortic valve', 'stethoscope'],
    answer: "Heart valves act as one-way hydraulic check doors. When ventricles squeeze, atrioventricular valves (tricuspid and mitral) snap tightly shut to prevent blood from leaking backwards into the atria. When ventricles relax, semilunar valves (pulmonary and aortic) snap shut. The classic 'LUB-DUB' sound you hear through a stethoscope is the physical snapping shut of these valve flaps against pressurized blood!",
    analogy: "Like a revolving turnstile at a train station or subway that only turns in one direction, preventing commuters from pushing the wrong way back into the platform.",
    hint: "Listen with the heartbeat audio pulse enabled—'Lub' is the closing of the AV valves, and 'Dub' is the semilunar valves closing.",
    question: "If a heart valve becomes leaky (a murmur), how might a doctor detect it and how does it affect athletic endurance?"
  },
  {
    subject: 'Biology',
    topic: 'Blood Color & Oxygenation',
    keywords: ['blood color', 'blue blood', 'veins blue', 'red blood', 'hemoglobin', 'oxygenated'],
    answer: "Human blood is NEVER blue inside your body! Blood carrying lots of oxygen is bright scarlet red because iron atoms in hemoglobin reflect red light. Blood that has dropped off its oxygen turns a darker, burgundy-purplish red. Veins appear bluish through your skin only because optical fat and skin tissue scatter blue light wavelengths back to our eyes more effectively than red light.",
    analogy: "It's like looking at a crimson toy car through blue sunglasses or deep underwater—the surroundings alter which light wavelengths reflect back, but the toy itself was always red!",
    hint: "Whenever a nurse draws venous blood into a vacuum tube, notice it is always dark crimson red, never blue.",
    question: "Why do textbook diagrams color veins blue if human blood is always red?"
  },
  {
    subject: 'Biology',
    topic: 'Heart Rate & Exercise Physiology',
    keywords: ['exercise', 'pulse', 'bpm', 'heart rate', 'running', 'beats per minute', 'cardiac output'],
    answer: "When you run or exercise, working muscles burn cellular glucose and consume oxygen at 5 to 10 times the normal rate, while producing lots of carbon dioxide waste. Receptors in your carotid arteries sense rising acidity and signal the brain's autonomic nervous system, which directs the heart's natural pacemaker (the SA node) to beat faster and squeeze harder, increasing cardiac output from ~5 liters/min to over 20 liters/min!",
    analogy: "It is just like pressing the accelerator pedal in a sports car: the engine revs up to burn more fuel and deliver more speed when driving up a steep mountain!",
    hint: "Slide the BPM slider in the virtual lab from 72 to 140 BPM to see how much faster blood particles circulate.",
    question: "Why do highly trained marathon runners often have a very slow resting heart rate (45–50 BPM)?"
  },

  // 2. Photosynthesis & Chloroplasts
  {
    subject: 'Biology',
    topic: 'Photosynthesis & Chloroplast Organelles',
    keywords: ['photosynthesis', 'chloroplast', 'chlorophyll', 'sunlight', 'glucose', 'thylakoid', 'stroma', 'calvin cycle'],
    answer: "Photosynthesis is the biological process by which green plants, algae, and cyanobacteria convert radiant sunlight energy, water (H₂O), and carbon dioxide (CO₂) into chemical energy stored in glucose sugar (C₆H₁₂O₆), releasing life-sustaining oxygen gas (O₂) as a byproduct. The reaction occurs inside chloroplast organelles: chlorophyll pigments in thylakoid membranes capture photons and split water (light reactions), while the surrounding stroma fluid fixes CO₂ into sugars (Calvin cycle).",
    analogy: "Think of a chloroplast as a solar-powered bakery: sunlight powers the electric ovens (thylakoids), water provides the cooling steam, air brings in the flour (carbon dioxide), and out come fresh loaves of bread (glucose) with clean oxygen released out the chimney!",
    hint: "Try the 2D Chloroplast view to see sunlight photons strike thylakoid discs and split water into oxygen bubbles.",
    question: "If plants consume carbon dioxide from the air to build their solid wood trunks, where does most of a giant redwood tree's physical dry mass actually come from?"
  },

  // 3. Respiratory System & Alveoli
  {
    subject: 'Biology',
    topic: 'Human Respiratory System & Gas Exchange',
    keywords: ['lung', 'lungs', 'respiratory', 'breathing', 'alveoli', 'alveolus', 'trachea', 'bronchi', 'diaphragm', 'gas exchange'],
    answer: "The human respiratory system delivers oxygen to the bloodstream and exhausts carbon dioxide waste. Air travels down the cartilage-ringed trachea, splits into bronchi and bronchioles, and terminates in approximately 300 million microscopic air sacs called alveoli. Wrapped around each alveolus is a dense capillary net. Oxygen diffuses across the ultra-thin 0.5-micron alveolar membrane into red blood cells, while carbon dioxide diffuses outward into the air sac to be exhaled.",
    analogy: "Alveoli are like hundreds of millions of microscopic bubble-wrap pockets. If you unfolded every tiny alveolus in both human lungs, the total surface area would cover roughly 70 square meters—about half a tennis court!",
    hint: "Switch to the 2D Respiratory simulation to watch the dome-shaped diaphragm move down to inhale and push up to exhale.",
    question: "Why do you think premature babies sometimes struggle to breathe without a special medicine called surfactant?"
  },

  // 4. Cell Organelles & Cytology
  {
    subject: 'Biology',
    topic: 'Eukaryotic Cell Organelles',
    keywords: ['cell', 'organelle', 'nucleus', 'mitochondria', 'mitochondrion', 'ribosome', 'golgi', 'endoplasmic reticulum', 'membrane', 'cytoplasm'],
    answer: "A eukaryotic cell is a microscopic living metropolis organized into specialized membrane-bound compartments called organelles. The Nucleus acts as City Hall, protecting DNA blueprints; Mitochondria are the Power Plants, generating ATP energy through cellular respiration; the Endoplasmic Reticulum (ER) serves as the Factory Assembly Line; Ribosomes are the Factory Workers assembling amino acid chains; the Golgi Apparatus is the Post Office sorting and shipping vesicles; and the Cell Membrane is the Security Gate regulating border entry.",
    analogy: "A single eukaryotic cell operates exactly like a bustling modern city with its own power grid (mitochondria), municipal headquarters (nucleus), factories (ER & ribosomes), and postal distribution hub (Golgi)!",
    hint: "Click on different organelles in our 2D Cell schematic to reveal their microscopic roles and real-world analogies.",
    question: "Why do muscle cells in your legs contain thousands of mitochondria, while skin cells have far fewer?"
  },

  // 5. DNA Double Helix
  {
    subject: 'Biology',
    topic: 'DNA Structure & Base Pairing',
    keywords: ['dna', 'helix', 'double helix', 'nucleotide', 'adenine', 'thymine', 'guanine', 'cytosine', 'base pair', 'genetics'],
    answer: "DNA (Deoxyribonucleic Acid) is the hereditary instruction manual for living organisms, shaped like a twisted spiral staircase (double helix). The upright handrails are formed by alternating sugar and phosphate groups, while the internal rungs consist of complementary nitrogenous bases held together by hydrogen bonds: Adenine (A) always pairs with Thymine (T) via 2 bonds, and Cytosine (C) always pairs with Guanine (G) via 3 bonds.",
    analogy: "DNA is like a zipper or a master recipe book written in a 4-letter alphabet (A, T, C, G). Just three letters in a row (a codon) code for one specific amino acid building block of a protein!",
    hint: "Check out the 2D DNA ladder diagram—see how Adenine and Thymine fit together like interlocking puzzle teeth.",
    question: "If one strand of a DNA molecule reads A-T-T-G-C-A, what will the complementary strand read?"
  },

  // 6. Acids, Bases & pH Scale
  {
    subject: 'Chemistry',
    topic: 'Acids, Bases & Universal pH Indicator',
    keywords: ['acid', 'base', 'ph', 'ph scale', 'alkali', 'alkaline', 'hydronium', 'hydroxide', 'neutralization', 'litmus', 'indicator'],
    answer: "The pH scale measures how acidic or basic a water solution is on a logarithmic scale from 1 to 14. Acids (pH 1–6) release hydrogen protons, forming hydronium ions (H₃O⁺); they taste sour and turn universal indicator fiery red or orange (e.g. lemon juice at pH 2, vinegar at pH 3). Bases (pH 8–14) accept protons and generate hydroxide ions (OH⁻); they feel slippery and turn indicator blue or purple (e.g. baking soda at pH 8.5, bleach at pH 13). Pure neutral water sits at pH 7 (emerald green). Combining an acid with a base triggers a neutralization reaction producing water and salt!",
    analogy: "Think of pH like a teeter-totter balance: on the left sits H₃O⁺ (acid weight) and on the right sits OH⁻ (base weight). At pH 7, both sides balance in perfect equilibrium. Each step on the pH scale represents a 10-fold change in ion concentration!",
    hint: "Move the pH slider in the 2D chemical beaker to watch the liquid shift smoothly from red acid to green neutral to purple base.",
    question: "Why does an antacid tablet (a mild base) relieve the uncomfortable burning of acid indigestion in your stomach?"
  },

  // 7. States of Matter & Phase Changes
  {
    subject: 'Chemistry',
    topic: 'States of Matter & Thermal Kinetics',
    keywords: ['solid', 'liquid', 'gas', 'states of matter', 'phase change', 'melting', 'boiling', 'condensation', 'sublimation', 'kinetic energy', 'particles'],
    answer: "Matter exists primarily in three physical states governed by temperature and thermal kinetic energy. In a Solid (<0°C for water), particles are locked in a rigid crystalline lattice and merely vibrate in place. In a Liquid (0–100°C), thermal energy breaks lattice rigidity, allowing particles to slide and tumble over each other while maintaining definite volume. In a Gas (>100°C), high kinetic energy completely overcomes intermolecular attractions; particles zoom freely at hundreds of meters per second, expanding to fill any container.",
    analogy: "Think of students at school: In a solid, they are seated in neat classroom desks tapping their pencils. In a liquid, the bell rings and they walk through crowded hallways bumping past each other. In a gas, they are sprinting across an open athletic field in all directions!",
    hint: "Adjust the temperature slider in our 2D container to watch ice crystals melt into sliding water droplets and then boil into bouncing gas spheres.",
    question: "Why does the temperature of boiling water stay at exactly 100°C even as you continue cranking up the stove flame?"
  },

  // 8. Atomic Structure & Bohr Model
  {
    subject: 'Chemistry',
    topic: 'Atomic Structure & Periodic Table',
    keywords: ['atom', 'bohr', 'proton', 'neutron', 'electron', 'nucleus', 'valence', 'shells', 'periodic table', 'atomic number'],
    answer: "An atom is the fundamental building block of chemistry. At its dense center is the nucleus, packing positive protons and neutral neutrons bound by the strong nuclear force. Surrounding the nucleus is a cloud of negative electrons orbiting in discrete energy shells (the Bohr Model). The innermost K-shell holds up to 2 electrons, while the second L-shell holds up to 8. The number of protons (Atomic Number Z) determines the element's identity, while the outermost valence electrons dictate how it bonds.",
    analogy: "If an atom's nucleus were the size of a basketball resting in the center of a sports stadium, the tiny electrons would be like gnats buzzing around the highest spectator seats in the upper deck, with 99.999% of the stadium being empty space!",
    hint: "Select different elements in the 2D Bohr Atom viewer (Carbon, Oxygen, Sodium) to watch electrons fill the K, L, and M shells.",
    question: "Why do noble gases like Helium and Neon rarely react with any other elements?"
  },

  // 9. Water Molecule & Polarity
  {
    subject: 'Chemistry',
    topic: 'Water Molecule, Polarity & Hydrogen Bonding',
    keywords: ['water', 'polarity', 'polar', 'dipole', 'hydrogen bond', 'cohesion', 'adhesion', 'surface tension', 'electronegativity'],
    answer: "A water molecule (H₂O) consists of one oxygen atom covalently bonded to two hydrogen atoms in a bent V-shape at an angle of 104.5°. Oxygen is highly electronegative—it pulls shared bonding electrons closer to itself, giving the oxygen end a partial negative charge (δ⁻) and the hydrogen ends partial positive charges (δ⁺). This electric dipole allows water molecules to stick to each other via hydrogen bonds, creating high surface tension, capillary action, and high specific heat capacity.",
    analogy: "Water molecules are like microscopic magnets: the positive hydrogen poles stick to negative oxygen poles of adjacent molecules like tiny magnetic building blocks, creating a flexible, cohesive fluid web!",
    hint: "View the 2D water molecule diagram to see the partial delta charges and the electrostatic dipole vector arrow.",
    question: "How does water's surface tension allow pond skater insects to walk across a lake surface without sinking?"
  },

  // 10. Electric Circuits & Ohm's Law
  {
    subject: 'Physics',
    topic: 'Electric Circuits & Ohm’s Law',
    keywords: ['circuit', 'electricity', 'voltage', 'current', 'resistance', 'ohm', 'switch', 'battery', 'series', 'parallel', 'filament'],
    answer: "An electric circuit is a closed loop through which electrical charge (electrons) can continuously flow. A power source (battery) supplies Voltage (V, electromotive force pushing charge). Current (I, measured in Amperes) is the rate of electron flow through conductors. Resistance (R, measured in Ohms Ω) is the opposition to this flow (e.g. thin bulb filaments). Ohm’s Law states that Current equals Voltage divided by Resistance: I = V / R.",
    analogy: "Think of an electrical circuit like a closed water pipe system: Voltage is the water pressure from a pump, Current is the gallons of water flowing per second, and Resistance is a narrow nozzle or constriction in the hose that slows the flow!",
    hint: "In our 2D circuit schematic, toggle the knife switch closed to watch blue electron dots march around the copper wire loop.",
    question: "If you connect three lightbulbs in series and one bulb burns out, what happens to the other two bulbs?"
  },

  // 11. Optics & Refraction
  {
    subject: 'Physics',
    topic: 'Optics, Refraction & Snell’s Law',
    keywords: ['optics', 'light', 'refraction', 'lens', 'prism', 'snell', 'reflection', 'focal point', 'rainbow', 'dispersion'],
    answer: "Light travels in straight lines through air at ~300,000 km/s. When a light ray enters a denser transparent medium like glass or water, it slows down (~200,000 km/s in crown glass) and bends toward the normal line—a phenomenon called refraction, governed by Snell’s Law: n₁ sin(θ₁) = n₂ sin(θ₂). Because different color wavelengths bend by slightly different angles, triangular prisms cause chromatic dispersion, splitting white sunlight into the full rainbow spectrum!",
    analogy: "Imagine pushing a shopping cart from smooth concrete onto a patch of thick mud at an angle: the wheel hitting the mud first slows down before the other wheel, causing the entire cart to pivot and change direction!",
    hint: "Move the incident angle slider in our 2D Optics bench to see laser rays bend at the glass boundary and focus through a biconvex lens.",
    question: "Why does a straight drinking straw appear bent or broken when resting inside a clear glass of water?"
  },

  // 12. Newton's Laws & Forces
  {
    subject: 'Physics',
    topic: 'Forces, Motion & Newton’s Three Laws',
    keywords: ['force', 'newton', 'motion', 'inertia', 'cradle', 'momentum', 'action reaction', 'f=ma', 'mass', 'acceleration'],
    answer: "Forces govern how all objects move. Newton’s First Law (Inertia): an object at rest stays at rest, and an object in motion stays in motion unless acted upon by an unbalanced external force. Newton’s Second Law: Acceleration is directly proportional to net force and inversely proportional to mass (F = m × a). Newton’s Third Law: For every action force, there is an equal and opposite reaction force. A Newton's Cradle demonstrates elastic collision and conservation of linear momentum (p = mv).",
    analogy: "If you step off a small rowboat onto a dock, you push the boat backward with your foot (action) while the boat pushes your body forward onto the dock (reaction)!",
    hint: "In the 2D Newton's Cradle, pull back 2 balls to see exactly 2 balls swing out on the opposite end!",
    question: "Why must passengers wear seatbelts in cars, according to Newton’s First Law of Inertia?"
  },

  // 13. Solar System & Orbital Gravity
  {
    subject: 'Physics',
    topic: 'Solar System & Gravitational Orbits',
    keywords: ['solar system', 'orbit', 'planet', 'gravity', 'sun', 'kepler', 'ellipse', 'gravitational force'],
    answer: "Planets orbit the Sun along elliptical paths held by gravitational attraction (F = G × (M·m)/r²). Kepler’s laws state that planets sweep out equal areas in equal intervals of time: planets move fastest when nearest the Sun (perihelion) and slowest when farthest away (aphelion). Orbital motion is a continuous balance between forward tangential inertia and downward gravitational freefall.",
    analogy: "An orbit is like swinging a ball on a string around your head: the tension in the string represents gravity pulling the ball inward, while the ball’s forward velocity prevents it from falling into your hand!",
    hint: "Explore our 2D orbital model to watch the planet accelerate as it whips around the Sun's gravitational focus.",
    question: "If gravity suddenly vanished right now, what path would Earth travel through space?"
  },

  // 14. Electromagnetic Waves
  {
    subject: 'Physics',
    topic: 'Electromagnetic Spectrum & Transverse Waves',
    keywords: ['wave', 'electromagnetic', 'spectrum', 'frequency', 'wavelength', 'photon', 'radio', 'uv', 'x-ray', 'visible light'],
    answer: "Electromagnetic (EM) waves are synchronized transverse oscillations of electric (E) and magnetic (B) fields that travel through the vacuum of space at the speed of light (c = 300,000 km/s). All EM waves relate by the wave equation c = λ × f. The EM spectrum spans from low-energy, long-wavelength Radio waves through Microwaves, Infrared, Visible Light (Red to Violet), Ultraviolet, X-rays, up to high-energy Gamma rays.",
    analogy: "Think of the EM spectrum like a piano keyboard: Radio waves are deep, low-frequency bass notes with long wavelengths, while Gamma rays are the piercing, ultra-high-frequency soprano notes vibrating millions of times faster!",
    hint: "In the 2D Wave simulator, adjust the wavelength and amplitude sliders to see how the oscillating electric field vectors change.",
    question: "Why can human eyes only see a tiny sliver of the EM spectrum called 'visible light'?"
  },

  // 15. Stoichiometry & Chemical Ratios
  {
    subject: 'Chemistry',
    topic: 'Chemical Ratios & Stoichiometric Proportions',
    keywords: ['ratio', 'proportion', 'stoichiometry', 'moles', 'limiting reactant', 'h2o synthesis', 'water synthesis'],
    answer: "Stoichiometry is the branch of chemistry dealing with proportional quantities of reactants and products. In synthesizing water (2H₂ + O₂ → 2H₂O), the mole ratio is strictly 2 to 1. By the Law of Conservation of Mass, total reactant mass equals total product mass. If you provide 10 moles of H₂ but only 2 moles of O₂, Oxygen acts as the limiting reactant—it runs out first and caps water production at 4 moles.",
    analogy: "It's like making s'mores: if each s'more requires 2 graham crackers and 1 marshmallow, and you have 20 crackers but only 4 marshmallows, you can only make 4 s'mores! The marshmallows are your limiting reactant.",
    hint: "Adjust the moles on our 2D or 3D stoichiometric scale: when H₂ is exactly twice O₂, the beam balances horizontally.",
    question: "If you have 6 moles of hydrogen (H₂) and 5 moles of oxygen (O₂), how many moles of water (H₂O) can you produce?"
  },

  // 16. Kinematics & Motion Graphs
  {
    subject: 'Physics',
    topic: 'Motion Graphs & Kinematics',
    keywords: ['motion graph', 'distance-time', 'velocity-time', 'kinematics', 'distance vs time', 'parabola'],
    answer: "Motion graphs visually represent physics kinematics on a coordinate plane. On a Distance vs. Time (s-t) graph, the slope (rise over run = Δs / Δt) represents Speed: a straight diagonal line indicates constant speed, a flat horizontal line represents being at rest, and an upward curve (parabola, s = v₀t + ½at²) indicates positive acceleration. On a Velocity vs. Time (v-t) graph, the slope represents Acceleration (a = Δv / Δt), and the area underneath the graph equals total distance traveled!",
    analogy: "Slope is like the steepness of a ski hill: a gentle slope is a slow glide, a steep slope is a high-speed sprint, and flat ground means you are standing still!",
    hint: "Try setting Acceleration (a) to 0 m/s² and Initial Velocity (v₀) to 3 m/s in the Motion Graphs Lab to see a straight constant-speed line!",
    question: "If a car's distance-time graph is a completely flat horizontal line for 5 minutes, what is the car doing?"
  },

  // 17. Platonic Solids & Geometric Nets
  {
    subject: 'Mathematics',
    topic: 'Platonic Solids & Euler’s Polyhedron Formula',
    keywords: ['platonic solid', 'geometry', 'polyhedron', 'net', 'cube', 'tetrahedron', 'octahedron', 'euler', 'vertices', 'faces', 'edges'],
    answer: "Platonic solids are the only five regular convex three-dimensional polyhedra whose faces are all identical regular polygons, with the same number of faces meeting at every vertex: the Tetrahedron (4 triangles), Cube (6 squares), Octahedron (8 triangles), Dodecahedron (12 pentagons), and Icosahedron (20 triangles). They all satisfy Euler’s Formula: Vertices - Edges + Faces = 2 (V - E + F = 2).",
    analogy: "A geometric net is like an unfolded cardboard shipping box: lay it flat on the table in 2D, fold along the crease edges, and it transforms into a sturdy 3D geometric solid!",
    hint: "In our 2D Platonic Solids viewer, use the fold slider to watch the 2D polygon net fold up into a 3D polyhedron.",
    question: "Can you verify Euler’s formula for a cube: how many vertices (V), edges (E), and faces (F) does a cube have?"
  },

  // 18. Vectors & Coordinate Math
  {
    subject: 'Mathematics',
    topic: 'Vectors, Components & Resultant Displacement',
    keywords: ['vector', 'resultant', 'magnitude', 'direction', 'coordinate', 'component', 'head-to-tail', 'pythagorean'],
    answer: "A vector is a mathematical quantity that possesses both Magnitude (size or length) and Direction, represented by an arrow. In contrast, a scalar only has magnitude (like temperature or mass). When two vectors act together (such as a plane flying north while wind blows east), their combined effect is the Resultant Vector (R), calculated by placing vectors head-to-tail and using the Pythagorean theorem: R = √(Rx² + Ry²) and angle θ = arctan(Ry / Rx).",
    analogy: "Imagine walking 3 blocks North, then turning and walking 4 blocks East: your total distance walked is 7 blocks, but your vector displacement is a straight shortcut of 5 blocks northeast!",
    hint: "Drag vector A and B in our 2D vector coordinate plane to watch the emerald resultant vector update its length and angle in real time.",
    question: "If a swimmer swims directly across a river at 3 m/s while the river current flows downstream at 4 m/s, what is the swimmer's resultant speed?"
  },
  // 19. Biology: Ecosystem Food Webs & 10% Energy Pyramid
  {
    subject: 'Biology',
    topic: 'Ecosystems & the 10% Energy Pyramid',
    keywords: ['ecosystem', 'food web', 'energy pyramid', 'trophic', 'producer', 'herbivore', 'apex predator', '10% rule', 'decomposer'],
    answer: "Every ecosystem is powered by primary producers (plants and algae) that capture sunlight through photosynthesis. As energy moves up the food chain—from producers to herbivores, secondary consumers, and apex predators—only about 10% is stored as new biomass at the next level! The remaining ~90% is lost to the environment as heat from movement, growth, and cellular respiration. Because so much energy exits at each step, food chains rarely exceed 4–5 levels.",
    analogy: "Imagine passing a bucket of water down a line of runners where each person spills 90% along the way. By the time the fourth runner arrives, only a tiny splash remains!",
    hint: "Open the Energy Pyramid Lab and switch between the 2D calculator and 3D trophic pyramid while adjusting transfer efficiency.",
    question: "If a meadow's grass stores 20,000 kcal of energy, about how much energy reaches the hawks at the 4th trophic level?"
  },

  // 20. Biology: Enzyme Lock-and-Key & Kinetics
  {
    subject: 'Biology',
    topic: 'Enzyme Activity, Active Sites & Denaturation',
    keywords: ['enzyme', 'catalyst', 'active site', 'substrate', 'lock and key', 'denature', 'denaturation', 'amylase', 'kinetics'],
    answer: "Enzymes are specialized protein catalysts that speed up biochemical reactions inside cells without being used up. Each enzyme has a uniquely shaped pocket called the active site that fits its target substrate like a lock and key. Reaction rate rises as temperature warms up to an optimum (~37°C for human enzymes, near pH 7), because molecules collide more often. Above ~55–60°C or at extreme pH, weak internal bonds break and the enzyme denatures—its active site unfolds and stops working!",
    analogy: "A metal key only unlocks its matching door lock. If you melt or bend the lock with extreme heat, the key can no longer turn it!",
    hint: "Slide Temperature past 58°C in the 2D Enzyme Kinetics Lab to watch reaction rate plummet inside the denaturation zone.",
    question: "Why can a very high fever become dangerous for human body cells?"
  },

  // 21. Chemistry: Ionic vs Covalent Bonding
  {
    subject: 'Chemistry',
    topic: 'Ionic vs Covalent Chemical Bonding',
    keywords: ['ionic', 'covalent', 'chemical bond', 'bonding', 'cation', 'anion', 'octet', 'electronegativity', 'nacl', 'electron sharing'],
    answer: "Atoms bond to fill their outer valence shells (the octet rule). The type of bond depends on the electronegativity difference (ΔEN) between the atoms. When ΔEN is low (<0.5), atoms share electrons equally (nonpolar covalent, like O₂). When ΔEN is moderate (0.5–1.6), sharing is unequal, producing partial δ⁺ and δ⁻ poles (polar covalent, like H₂O). When ΔEN is high (≥1.7), a metal transfers electrons completely to a nonmetal, forming opposite ions (like Na⁺ and Cl⁻) locked together by ionic attraction!",
    analogy: "Nonpolar covalent is two equal friends sharing a sandwich fairly; polar covalent is one friend taking a bigger bite; ionic is one friend handing over the entire sandwich and becoming positive (+1) while the receiver becomes negative (−1)!",
    hint: "Drag the ΔEN slider past 1.7 in the Chemical Bonding Lab to watch the electron cloud jump from shared to fully transferred.",
    question: "Why do dissolved ionic salts like table salt conduct electricity in water while dissolved sugar does not?"
  },

  // 22. Chemistry: Balancing Equations & Conservation of Mass
  {
    subject: 'Chemistry',
    topic: 'Balancing Chemical Equations & Lavoisier’s Law',
    keywords: ['balancing', 'balance equation', 'coefficient', 'subscript', 'methane', 'combustion', 'lavoisier', 'conservation of mass', 'reactant', 'product'],
    answer: "Antoine Lavoisier’s Law of Conservation of Mass states that atoms are neither created nor destroyed in a chemical reaction—they only rearrange. To balance an equation like methane combustion (CH₄ + O₂ → CO₂ + H₂O), you adjust leading coefficients (never subscripts!) until every element has identical counts on both sides. Setting O₂ and H₂O to 2 gives CH₄ + 2O₂ → CO₂ + 2H₂O: 1 Carbon, 4 Hydrogens, and 4 Oxygens on each side!",
    analogy: "Think of rearranging a set of LEGO bricks from a car into a spaceship: the finished model looks completely different, yet every single brick you started with must still be accounted for!",
    hint: "Open the Equation Balancer Lab and toggle the Atom Ledger to confirm C, H, and O bars match on Left and Right.",
    question: "Why is it forbidden to balance water by changing H₂O to H₂O₂?"
  },

  // 23. Physics: Simple Machines & Inclined Planes
  {
    subject: 'Physics',
    topic: 'Simple Machines, Inclined Planes & Mechanical Advantage',
    keywords: ['simple machine', 'inclined plane', 'ramp', 'mechanical advantage', 'ima', 'friction', 'pulley', 'lever', 'work'],
    answer: "Simple machines like inclined planes, levers, and pulleys reduce the pushing force you need by trading extra distance—while keeping ideal mechanical work (W = Force × Distance) constant. Ideal Mechanical Advantage (IMA) for a ramp equals Ramp Length ÷ Vertical Height. A 6-meter ramp rising 2 meters gives IMA = 3, cutting the required pushing force to one-third of the load's weight (before friction).",
    analogy: "Walking up a long winding mountain switchback trail is far easier than climbing straight up a vertical cliff—you travel farther, so every step requires less upward force!",
    hint: "Compare the 2D calculator and 3D Inclined Plane Lab as you lengthen the ramp from 2 m to 12 m.",
    question: "If you double the length of a frictionless ramp while keeping its height fixed, what happens to the force required?"
  },

  // 24. Physics: Sound Waves & Acoustics
  {
    subject: 'Physics',
    topic: 'Sound Waves, Frequency, Pitch & Amplitude',
    keywords: ['sound wave', 'acoustic', 'pitch', 'loudness', 'amplitude', 'decibel', 'hertz', 'longitudinal', 'compression', 'rarefaction', 'echo', 'resonance'],
    answer: "Sound is a longitudinal mechanical wave caused by vibrating objects squeezing nearby air molecules into alternating high-pressure compressions and low-pressure rarefactions. Because particles vibrate back and forth parallel to wave travel, sound requires a medium (air, water, or solid)—it cannot travel through empty space! Frequency (measured in Hertz) controls pitch (Concert A = 440 Hz), while amplitude controls wave energy and loudness without changing wave speed.",
    analogy: "Picture pushing the end of a stretched Slinky spring: the bunched-up coils travel forward like sound compressions, while each coil simply rocks back and forth around its own spot!",
    hint: "Adjust Frequency (pitch) and Amplitude (volume) in the Sound Waves Lab to watch air particle compressions pack closer together.",
    question: "Why can astronauts floating outside the space station not hear each other shouting even a meter apart?"
  },

  // 25. Mathematics: Linear Functions (y = mx + b)
  {
    subject: 'Mathematics',
    topic: 'Linear Functions: Slope (m) & y-Intercept (b)',
    keywords: ['linear function', 'y=mx+b', 'y = mx + b', 'slope-intercept', 'y-intercept', 'x-intercept', 'rise over run', 'parallel line', 'gradient', 'linear equation'],
    answer: "Every straight line (except vertical lines) can be written in slope-intercept form: y = mx + b. The y-intercept (b) is where the line crosses the vertical y-axis when x = 0. The slope (m) measures steepness and direction—for every +1 step right in x, y changes by m ('rise over run'). Positive m climbs uphill, negative m slopes downhill, and m = 0 forms a flat horizontal line. Two lines with the same m and different b are strictly parallel!",
    analogy: "Think of a taxi fare: the flat starting fee you pay just for getting in is the y-intercept (b), and the cost added per kilometer driven is the constant slope (m)!",
    hint: "Try setting Slope m = 0 and y-Intercept b = 3 in the Linear Functions Lab to see how the line flattens horizontally at y = 3.",
    question: "What is the x-intercept (where y = 0) of the line y = 2x − 6?"
  },

  // 26. Mathematics: Probability Trees & Compound Events
  {
    subject: 'Mathematics',
    topic: 'Probability Trees & Compound Events',
    keywords: ['probability', 'probability tree', 'compound event', 'independent', 'dependent', 'without replacement', 'sample space', 'odds', 'chance'],
    answer: "A probability tree maps every possible path through multi-stage random events like coin flips or marble draws. To calculate an 'AND' probability (one specific path from start to finish), MULTIPLY probabilities along the connected branches. To calculate an 'OR' probability (combining multiple endings), ADD those terminal values together. A crucial sanity check: all terminal outcomes must sum strictly to 100% (1.00)!",
    analogy: "Imagine walking down a branching garden trail where each fork splits the crowd by a percentage. After two splits, the sum of hikers standing at all four exits still equals 100% of the group!",
    hint: "Toggle 'Dependent Draw' in the Probability Tree Lab to watch the second-stage branch odds shift when items aren't replaced.",
    question: "If you flip two fair coins in a row (50% heads each), what is the probability of getting Heads–Heads?"
  }
];

// Fallback search algorithm to find the closest matching topic with word-boundary precision
function findBestPedagogicalResponse(query: string): KnowledgeItem | null {
  const q = query.toLowerCase();

  let bestItem: KnowledgeItem | null = null;
  let highestScore = 0;

  for (const item of STEM_KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of item.keywords) {
      const k = kw.toLowerCase();
      if (k.length <= 4 && !k.includes(' ') && !k.includes('=')) {
        const regex = new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
        if (regex.test(q)) {
          score += 3;
        }
      } else if (q.includes(k)) {
        score += k.length > 6 ? 4 : 3;
      }
    }
    if (q.includes(item.topic.toLowerCase())) {
      score += 6;
    }
    if (score > highestScore) {
      highestScore = score;
      bestItem = item;
    }
  }

  return highestScore > 0 ? bestItem : null;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });
  app.use(express.json({ limit: '100kb' }));

  // Clean JSON parse & body size error handling without exposing stack traces
  app.use((err: any, _req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err && (err.type === 'entity.parse.failed' || err instanceof SyntaxError)) {
      return res.status(400).json({ error: 'Invalid JSON payload' });
    }
    if (err && err.type === 'entity.too.large') {
      return res.status(413).json({ error: 'Request payload too large' });
    }
    return next(err);
  });

  // Health endpoint for cloud readiness checks
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Status endpoint
  app.get('/api/status', (_req, res) => {
    const { hasKey } = getAIClient();
    res.json({
      status: 'ok',
      hasApiKey: hasKey,
      model: GEMINI_MODEL,
      version: '2.2.0',
      totalTopicsCovered: STEM_KNOWLEDGE_BASE.length,
    });
  });

  // AI Chat endpoint for Science Q&A (Grades 5-9)
  app.post('/api/chat', async (req, res) => {
    try {
      if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return res.status(400).json({ error: 'Request body must be a JSON object' });
      }

      const { message, history, gradeLevel } = req.body as Record<string, unknown>;

      if (typeof message !== 'string') {
        return res.status(400).json({ error: 'Message must be a non-empty string' });
      }

      const trimmedMessage = message.trim();
      if (!trimmedMessage) {
        return res.status(400).json({ error: 'Message is required' });
      }
      if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
        return res.status(400).json({ error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer` });
      }

      const safeGrade =
        typeof gradeLevel === 'string' && ALLOWED_GRADES.has(gradeLevel.trim())
          ? gradeLevel.trim()
          : 'Grade 7';

      const { items: sanitizedHistory, error: historyError } = sanitizeHistory(history);
      if (historyError) {
        return res.status(400).json({ error: historyError });
      }

      const { ai, hasKey } = getAIClient();

      // Use Gemini Interactions API when API key is configured
      if (ai && hasKey) {
        const systemInstruction = `You are "VehaBot", the friendly, inspiring AI Science Mentor for VEHA (Virtual Experimental Hub for Academics).
Target Audience: Middle school students in Grades 5–9 (approx 10–15 years old).
Guidelines:
1. Explain STEM concepts (Human Biology, Chemistry, Physics, and Mathematics) in simple, lively, age-appropriate language.
2. Structure your response with:
   - **Direct Explanation** (2 concise, engaging paragraphs)
   - 💡 **Everyday Analogy** (relatable real-world metaphor like sports, cooking, playgrounds, gadgets)
   - 🔍 **Quick Lab Hint** (connect to virtual labs, 2D diagrams, or interactive sliders)
   - 🤔 **Think About It** (1 curious follow-up question to test their understanding)
3. Tone: Highly encouraging, enthusiastic, scientifically accurate, safe, and positive.
4. Define any technical vocabulary immediately. Never use dry college-level jargon without an intuitive translation.`;

        const inputPrompt =
          sanitizedHistory.length > 0
            ? [
                'Recent conversation:',
                ...sanitizedHistory.map(
                  (h) => `${h.role === 'user' ? 'Student' : 'VehaBot'}: ${h.content}`
                ),
                '',
                `[Student Grade: ${safeGrade}] Current question: ${trimmedMessage}`,
              ].join('\n')
            : `[Student Grade: ${safeGrade}] Question: ${trimmedMessage}`;

        let timer: ReturnType<typeof setTimeout> | undefined;
        try {
          const apiCall = ai.interactions.create({
            model: GEMINI_MODEL,
            input: inputPrompt,
            system_instruction: systemInstruction,
            generation_config: {
              thinking_level: 'minimal',
            },
            store: false,
          });

          const timeoutPromise = new Promise<never>((_, reject) => {
            timer = setTimeout(() => {
              reject(new Error(`Gemini API call timed out after ${GEMINI_TIMEOUT_MS / 1000}s`));
            }, GEMINI_TIMEOUT_MS);
          });

          const interaction = await Promise.race([apiCall, timeoutPromise]);
          const replyText = typeof interaction.output_text === 'string' ? interaction.output_text.trim() : '';

          if (!replyText) {
            return res.status(502).json({
              error: 'The AI service returned an empty response. Please try asking again.',
            });
          }

          return res.json({
            reply: replyText,
            source: GEMINI_MODEL,
            isDemo: false,
          });
        } catch (apiError: unknown) {
          const mapped = mapGeminiError(apiError);
          console.error('Gemini API error:', mapped.status, (apiError as Error)?.message || apiError);
          return res.status(mapped.status).json({ error: mapped.message });
        } finally {
          if (timer) {
            clearTimeout(timer);
          }
        }
      }

      // Offline STEM Pedagogical Knowledge Base (only when GEMINI_API_KEY is not configured)
      if (isSimpleGreeting(trimmedMessage)) {
        return res.json({
          reply: `👋 **Hello! I'm VehaBot, your STEM Science Mentor.**\n\nAsk me a question in **Biology**, **Chemistry**, **Physics**, or **Mathematics**—for example, *"How does the heart pump blood?"*, *"How do you balance chemical equations?"*, *"What is Ohm's Law?"*, or *"What does y = mx + b mean?"*`,
          source: 'pedagogical-knowledge-base',
          isDemo: true,
        });
      }

      const item = findBestPedagogicalResponse(trimmedMessage);
      if (!item) {
        return res.json({
          reply: `**I couldn't find a direct curriculum match for that question.**\n\nTry asking about a specific STEM topic in:\n- **Biology** (heart, lungs, DNA, photosynthesis, enzymes, energy pyramids)\n- **Chemistry** (pH scale, atoms, bonding, balancing equations, mole ratios)\n- **Physics** (circuits, Ohm's Law, motion graphs, inclined planes, waves, gravity)\n- **Mathematics** (Platonic solids, vectors, linear functions, probability trees)`,
          source: 'pedagogical-knowledge-base',
          isDemo: true,
        });
      }

      const craftedReply = `**Explanation (${item.topic}):**
${item.answer}

💡 **Everyday Analogy:**
${item.analogy}

🔍 **Interactive Lab Hint:**
${item.hint}

🤔 **Think About It:**
*${item.question}*`;

      return res.json({
        reply: craftedReply,
        source: 'pedagogical-knowledge-base',
        isDemo: true,
        topic: item.topic,
      });
    } catch (err: unknown) {
      console.error('Chat endpoint error:', err);
      return res.status(500).json({ error: 'Server error processing question' });
    }
  });

  // Return JSON 404 for unknown API routes before SPA fallback
  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
  });

  // Serve public directory
  app.use(express.static(path.join(__dirname, 'public')));

  // Vite middleware setup
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.join(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1y',
        immutable: true,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html') || filePath.endsWith('manifest.json')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (_req, res, next) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'), (err) => {
        if (err) next(err);
      });
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  // Final error handler to prevent raw stack trace leaks
  app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('Unhandled server error:', err);
    if (res.headersSent) return;
    res.status(500).json({ error: 'Internal server error' });
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VEHA STEM Platform active on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start VEHA server:', err);
  process.exit(1);
});
