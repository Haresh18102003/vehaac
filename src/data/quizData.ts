import { QuizQuestion } from '../types';

export const HEART_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Which chamber of the human heart is the FIRST to receive oxygen-depleted (deoxygenated) blood returning from the body?',
    conceptCategory: 'Cardiac Anatomy & Blood Flow',
    difficulty: 'Foundation',
    options: [
      {
        text: 'Right Atrium',
        isCorrect: true,
        explanation: 'Correct! The Right Atrium acts as the primary collection lounge for deoxygenated blood returning through the Superior and Inferior Vena Cava.'
      },
      {
        text: 'Left Atrium',
        isCorrect: false,
        explanation: 'Incorrect. The Left Atrium receives freshly oxygenated blood returning from the lungs, not oxygen-depleted blood from the body.'
      },
      {
        text: 'Right Ventricle',
        isCorrect: false,
        explanation: 'Incorrect. The Right Ventricle receives blood AFTER it passes downward from the Right Atrium through the tricuspid valve.'
      },
      {
        text: 'Left Ventricle',
        isCorrect: false,
        explanation: 'Incorrect. The Left Ventricle pumps oxygen-rich blood out to the body; it is the final cardiac chamber in the circulation cycle.'
      }
    ]
  },
  {
    id: 2,
    question: 'Why does the Left Ventricle have a significantly thicker muscular wall than the Right Ventricle?',
    conceptCategory: 'Myocardial Structure & Function',
    difficulty: 'Intermediate',
    options: [
      {
        text: 'It stores extra blood for long periods of rest.',
        isCorrect: false,
        explanation: 'Incorrect. Ventricles are dynamic pumps that squeeze out their contents during every beat; they do not act as storage tanks.'
      },
      {
        text: 'It must generate high pressure to pump blood across the entire systemic body circuit.',
        isCorrect: true,
        explanation: 'Correct! The Left Ventricle must pump blood all the way to your brain, fingers, and toes (~120 mmHg pressure), whereas the Right Ventricle only pumps a short distance to the neighboring lungs (~25 mmHg).'
      },
      {
        text: 'It needs more space to mix oxygenated and deoxygenated blood.',
        isCorrect: false,
        explanation: 'Incorrect. Blood from the two sides NEVER mixes in a healthy heart; the thick interventricular septum keeps them completely separated.'
      },
      {
        text: 'It produces the electrical pacemaker signal for the whole heart.',
        isCorrect: false,
        explanation: 'Incorrect. The pacemaker (SA node) is located high up in the Right Atrium, not in the Left Ventricle.'
      }
    ]
  },
  {
    id: 3,
    question: 'Which blood vessels carry oxygen-rich (oxygenated) blood from the lungs into the Left Atrium?',
    conceptCategory: 'Pulmonary Circulation',
    difficulty: 'Intermediate',
    options: [
      {
        text: 'Pulmonary Arteries',
        isCorrect: false,
        explanation: 'Incorrect. A common misconception! Remember the rule: Arteries carry blood Away from the heart. The pulmonary arteries carry oxygen-poor blood away from the right ventricle toward the lungs.'
      },
      {
        text: 'Pulmonary Veins',
        isCorrect: true,
        explanation: 'Correct! The four Pulmonary Veins are the ONLY veins in the adult human body carrying bright, oxygen-rich blood back to the heart from the lungs.'
      },
      {
        text: 'Superior Vena Cava',
        isCorrect: false,
        explanation: 'Incorrect. The Vena Cava returns deoxygenated blood from the upper body into the right atrium.'
      },
      {
        text: 'Coronary Arteries',
        isCorrect: false,
        explanation: 'Incorrect. Coronary arteries branch off the aorta to supply the heart muscle itself with nutrients.'
      }
    ]
  },
  {
    id: 4,
    question: 'What is the primary mechanical function of heart valves such as the tricuspid and mitral valves?',
    conceptCategory: 'Cardiac Mechanics',
    difficulty: 'Foundation',
    options: [
      {
        text: 'To enrich red blood cells with oxygen molecules.',
        isCorrect: false,
        explanation: 'Incorrect. Oxygen exchange occurs strictly across the microscopic alveoli in your lungs, not via heart valves.'
      },
      {
        text: 'To prevent the backflow of blood and enforce unidirectional circulation.',
        isCorrect: true,
        explanation: 'Correct! Heart valves act like one-way hydraulic check valves, snapping tightly shut when ventricles contract to stop blood from flowing backwards.'
      },
      {
        text: 'To filter out bacteria and cellular waste from the bloodstream.',
        isCorrect: false,
        explanation: 'Incorrect. Blood filtration is handled by the spleen, liver, and kidneys, not heart valves.'
      },
      {
        text: 'To speed up or slow down heart rate during exercise.',
        isCorrect: false,
        explanation: 'Incorrect. Heart rate is regulated by the autonomic nervous system and the Sinoatrial (SA) node.'
      }
    ]
  },
  {
    id: 5,
    question: 'What is the largest artery in the human body that arches over the heart to distribute high-pressure oxygenated blood?',
    conceptCategory: 'Systemic Circulation',
    difficulty: 'Foundation',
    options: [
      {
        text: 'Carotid Artery',
        isCorrect: false,
        explanation: 'Incorrect. The carotid arteries branch off the aorta to deliver blood specifically to the head and brain.'
      },
      {
        text: 'Femoral Artery',
        isCorrect: false,
        explanation: 'Incorrect. The femoral artery runs through your thigh and leg.'
      },
      {
        text: 'Aorta',
        isCorrect: true,
        explanation: 'Correct! The Aorta is the master pipeline of the human body, measuring roughly 2.5 cm (1 inch) in diameter, delivering oxygen-rich blood from the Left Ventricle to all systemic tissues.'
      },
      {
        text: 'Pulmonary Trunk',
        isCorrect: false,
        explanation: 'Incorrect. The pulmonary trunk carries deoxygenated blood to the lungs, not oxygenated blood to the body.'
      }
    ]
  }
];
