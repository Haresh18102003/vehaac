import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Gemini SDK if API key is present
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Fallback curated knowledge base for common Grades 5-9 science queries
const DEMO_RESPONSES: Record<string, { answer: string; analogy: string; hint: string }> = {
  heart_chambers: {
    answer: "The human heart has 4 chambers: two upper atria (Right Atrium and Left Atrium) and two lower ventricles (Right Ventricle and Left Ventricle). The right side handles oxygen-poor (deoxygenated) blood coming from your body, while the left side receives oxygen-rich blood from the lungs and pumps it everywhere!",
    analogy: "Think of the heart like a 2-story duplex with 4 rooms. The upstairs rooms (atria) are receiving lounges that welcome guests, and the downstairs rooms (ventricles) are powerful launch pads that send them on their journeys!",
    hint: "Remember: 'A' for Atria (At the top) and 'V' for Ventricles (Very bottom)!"
  },
  left_ventricle: {
    answer: "The left ventricle has much thicker muscular walls because it has the toughest job: it must pump blood at high pressure throughout your entire body—from the tips of your toes to the top of your head! The right ventricle only needs to pump blood a short distance next door to your lungs.",
    analogy: "Imagine two athletes throwing balls: one only throws the ball across a small driveway (to the lungs), while the other must throw the ball across an entire football field (to the whole body). The second athlete needs much bigger arm muscles!",
    hint: "Look at the heart cross-section in our interactive lab—compare the muscular border around the left ventricle vs the right."
  },
  valves: {
    answer: "Heart valves act like one-way doors between chambers and blood vessels. When the heart contracts, the valves open to let blood flow forward; then they snap tightly shut to prevent blood from flowing backwards (backflow). The sound of these valves snapping shut is the 'lub-dub' you hear in a stethoscope!",
    analogy: "Like a revolving turnstile at an amusement park that only spins forward, ensuring nobody walks the wrong way against the crowd.",
    hint: "The tricuspid and mitral (bicuspid) valves sit between the atria and ventricles, while aortic and pulmonary valves guard the exits."
  },
  blood_color: {
    answer: "Human blood is NEVER blue inside your body! Blood with lots of oxygen is bright scarlet red. Blood that has delivered its oxygen to muscles and organs turns a darker, burgundy-purplish red. In science textbooks, veins are colored blue simply so students can easily tell oxygen-rich and oxygen-poor paths apart.",
    analogy: "It's like traffic lights using green and red: veins appear bluish through your skin because blue light wavelengths reflect back differently through fat and tissue, but the liquid inside is always red!",
    hint: "Test this: when you donate blood or get a small scrape, the blood coming out is always reddish, never blue."
  },
  exercise_rate: {
    answer: "When you run, jump, or play sports, your working muscles burn through cellular energy quickly and demand extra oxygen and nutrients, while producing carbon dioxide waste. Your brain senses this and signals your heart's natural pacemaker (the SA node) to beat faster and pump more blood per minute (cardiac output).",
    analogy: "It's like pressing down on a car's gas pedal: the engine revs up to deliver more fuel and speed when you climb a steep hill!",
    hint: "Try the Heartbeat Simulator slider in our lab to see how resting 72 BPM jumps to 135+ BPM during sprint activity!"
  }
};

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Status endpoint
  app.get('/api/status', (req, res) => {
    res.json({
      status: 'ok',
      hasApiKey: Boolean(apiKey),
      model: 'gemini-3.8-flash',
      version: '1.0.0',
    });
  });

  // AI Chat endpoint for Science Q&A (Grades 5-9)
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history = [], gradeLevel = 'Grade 7' } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message is required' });
      }

      // Check if we can use Gemini
      if (ai && apiKey) {
        try {
          const systemInstruction = `You are "VehaBot", the friendly, inspiring AI Science Mentor for VEHA (Virtual Experimental Hub for Academics).
Target Audience: Students in Grades 5–9 (approx 10–15 years old).
Guidelines:
1. Explain STEM concepts (Human Biology, Chemistry, Physics, Math) in simple, lively, age-appropriate language.
2. Structure your answer with:
   - Direct clear explanation (2-3 concise paragraphs)
   - Real-world everyday analogy (e.g. pumps, delivery trucks, playgrounds, plumbing)
   - A curious "Fun Fact" or "Quick Lab Hint"
   - 1 thought-provoking follow-up question to test their understanding.
3. Tone: Encouraging, enthusiastic, scientifically accurate, safe, and positive.
4. Avoid jargon without defining it immediately. Never sound like an intimidating college textbook.`;

          // Format contents
          const contents = [
            ...history.map((h: { role: string; content: string }) => ({
              role: h.role === 'user' ? 'user' : 'model',
              parts: [{ text: h.content }],
            })),
            {
              role: 'user',
              parts: [{ text: `[Student Grade: ${gradeLevel}] Question: ${message}` }],
            },
          ];

          const response = await ai.models.generateContent({
            model: 'gemini-3.8-flash',
            contents,
            config: {
              systemInstruction,
              temperature: 0.7,
            },
          });

          const replyText = response.text || 'I could not generate an answer right now. Try rephrasing your question!';
          return res.json({
            reply: replyText,
            source: 'gemini-3.8-flash',
            isDemo: false,
          });
        } catch (apiError: any) {
          console.error('Gemini API call failed, falling back to pedagogical engine:', apiError?.message || apiError);
          // Fall through to fallback engine
        }
      }

      // Fallback Engine (Demo mode / offline / no API key)
      const lower = message.toLowerCase();
      let matchedKey = 'heart_chambers';
      if (lower.includes('thick') || lower.includes('ventricle') || lower.includes('left side') || lower.includes('muscle')) {
        matchedKey = 'left_ventricle';
      } else if (lower.includes('valve') || lower.includes('backflow') || lower.includes('sound') || lower.includes('lub')) {
        matchedKey = 'valves';
      } else if (lower.includes('blue') || lower.includes('color') || lower.includes('red') || lower.includes('vein')) {
        matchedKey = 'blood_color';
      } else if (lower.includes('exercise') || lower.includes('rate') || lower.includes('fast') || lower.includes('bpm') || lower.includes('pulse')) {
        matchedKey = 'exercise_rate';
      }

      const item = DEMO_RESPONSES[matchedKey];
      const craftedReply = `**Explanation:**
${item.answer}

💡 **Everyday Analogy:**
${item.analogy}

🔍 **Lab Hint:**
${item.hint}

🤔 **Think About It:**
*How do you think this feature helps animals like cheetahs or birds that need huge amounts of oxygen quickly?*`;

      return res.json({
        reply: craftedReply,
        source: 'pedagogical-knowledge-base',
        isDemo: true,
      });
    } catch (err: any) {
      console.error('Chat endpoint error:', err);
      return res.status(500).json({ error: 'Server error processing question' });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VEHA STEM Platform active at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start VEHA server:', err);
});
