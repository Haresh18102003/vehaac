import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, GradeLevel } from '../types';
import { 
  Send, 
  Sparkles, 
  Bot, 
  User, 
  HelpCircle, 
  CheckCircle, 
  AlertCircle, 
  BookOpen, 
  Zap, 
  RotateCcw,
  Lightbulb,
  Compass,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Atom,
  Flame,
  Brain,
  Calculator
} from 'lucide-react';

interface AIAssistantProps {
  initialPrompt?: string;
  onClearInitialPrompt?: () => void;
}

interface TopicQuestions {
  category: string;
  icon: string;
  questions: string[];
}

const TOPIC_CATEGORIES: TopicQuestions[] = [
  {
    category: 'Biology',
    icon: 'Brain',
    questions: [
      'Why is the left ventricle muscle so much thicker than the right?',
      'How do chloroplasts convert sunlight and water into glucose?',
      'How does the 10% energy pyramid rule work in ecosystems?',
      'Why do enzymes stop working when temperature exceeds 60°C?',
      'Explain the DNA double helix and how base pairs match up.'
    ]
  },
  {
    category: 'Chemistry',
    icon: 'Flame',
    questions: [
      'Why is pH 7 considered neutral on the pH scale?',
      'How do ionic bonds differ from covalent bonds?',
      'How do you balance CH₄ + O₂ → CO₂ + H₂O?',
      'How do mole ratios determine the limiting reactant in 2H₂ + O₂ → 2H₂O?',
      'Why is water a polar molecule with surface tension?'
    ]
  },
  {
    category: 'Physics',
    icon: 'Atom',
    questions: [
      'Explain Ohm’s Law and how voltage affects bulb brightness.',
      'How do you tell acceleration from a distance-time motion graph?',
      'How does an inclined plane give mechanical advantage?',
      'Why does frequency change pitch while amplitude changes loudness in sound waves?',
      'How does gravity keep planets in elliptical orbits?'
    ]
  },
  {
    category: 'Mathematics',
    icon: 'Calculator',
    questions: [
      'What are Platonic solids and how does Euler’s formula work?',
      'How do you find the resultant of two perpendicular vectors?',
      'What do slope (m) and y-intercept (b) mean in y = mx + b?',
      'How do you calculate compound odds using a probability tree?',
      'What is the difference between independent and dependent events?'
    ]
  }
];

export const AIAssistant: React.FC<AIAssistantProps> = ({ initialPrompt, onClearInitialPrompt }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `👋 **Hello! I'm VehaBot, your STEM Science Mentor.**

I'm here to explain science and math concepts in simple, lively, and easy-to-understand ways for Grades 5–9! 

You can ask me about:
- **Biology** (Heart, lungs, cells, DNA, photosynthesis, energy pyramids, enzymes)
- **Chemistry** (pH scale, states of matter, atoms, bonding, balancing equations, stoichiometry)
- **Physics** (Circuits, optics, Newton’s laws, motion graphs, simple machines, sound & EM waves)
- **Mathematics** (Platonic solids, vectors, linear functions y = mx + b, probability trees)

What are you curious about today? Pick a quick question below or type your own!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isDemo: true,
      source: 'pedagogical-knowledge-base',
    },
  ]);

  const [inputText, setInputText] = useState<string>('');
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>(7);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('Biology');
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [backendStatus, setBackendStatus] = useState<{ hasApiKey: boolean; checked: boolean }>({
    hasApiKey: false,
    checked: false,
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check backend status on mount
  useEffect(() => {
    fetch('/api/status')
      .then((res) => res.json())
      .then((data) => {
        setBackendStatus({
          hasApiKey: Boolean(data?.hasApiKey),
          checked: true,
        });
      })
      .catch(() => {
        setBackendStatus({
          hasApiKey: false,
          checked: true,
        });
      });
  }, []);

  // Handle incoming initial prompt from other pages (e.g. Virtual Labs, Notes)
  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      handleSendMessage(initialPrompt);
      if (onClearInitialPrompt) {
        onClearInitialPrompt();
      }
    }
  }, [initialPrompt]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Handle Speech Synthesis
  const handleSpeak = (msgId: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingMessageId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMessageId(null);
      return;
    }

    window.speechSynthesis.cancel();
    // Strip markdown formatting for cleaner speech
    const cleanText = text.replace(/[*#💡🔍🤔]/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.05;
    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = () => setSpeakingMessageId(null);
    setSpeakingMessageId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const historyPayload = messages
        .filter((m) => m.id !== 'welcome' && !m.isError)
        .slice(-6)
        .map((m) => ({
          role: m.sender === 'user' ? 'user' : 'model',
          content: m.text.slice(0, 2000),
        }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          gradeLevel: `Grade ${gradeLevel}`,
          history: historyPayload,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errorText =
          typeof data?.error === 'string' && data.error.trim().length > 0
            ? data.error
            : `Request failed (HTTP ${response.status}). Please try again.`;
        throw new Error(errorText);
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || 'No response received. Please try asking again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: data.source,
        isDemo: data.isDemo,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to reach VehaBot right now. Please check your connection and try again.';

      const errorMsg: ChatMessage = {
        id: `bot-error-${Date.now()}`,
        sender: 'assistant',
        text: errorMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingMessageId(null);
    setMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: `👋 **Chat reset!** What STEM topic can I help you explore next? Ask about Biology, Chemistry, Physics, or Mathematics!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isDemo: true,
      },
    ]);
  };

  const activeQuestions = TOPIC_CATEGORIES.find((c) => c.category === selectedCategory)?.questions || [];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex flex-col h-[calc(100vh-140px)] min-h-[640px]">
      {/* Header Card */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white rounded-2xl p-4 sm:p-5 shadow-sm mb-3 sm:mb-4 border border-teal-500/20 shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300">
              <Bot className="w-6 h-6 text-teal-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-white">VehaBot – STEM Science Mentor</h1>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-teal-500/20 text-teal-300 border border-teal-400/30">
                  Grades 5–9
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Instant interactive science mentor providing Socratic explanations, everyday analogies, and lab hints.
              </p>
            </div>
          </div>

          {/* Configuration Controls: Grade level & Mode */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
            {/* Grade Level Dropdown */}
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
              <span className="text-slate-400 font-medium">Target Level:</span>
              <select
                value={gradeLevel}
                onChange={(e) => setGradeLevel(Number(e.target.value) as GradeLevel)}
                className="bg-transparent text-teal-300 font-bold focus:outline-hidden cursor-pointer"
              >
                <option value={5} className="bg-slate-900 text-white">Grade 5 (Ages 10-11)</option>
                <option value={6} className="bg-slate-900 text-white">Grade 6 (Ages 11-12)</option>
                <option value={7} className="bg-slate-900 text-white">Grade 7 (Ages 12-13)</option>
                <option value={8} className="bg-slate-900 text-white">Grade 8 (Ages 13-14)</option>
                <option value={9} className="bg-slate-900 text-white">Grade 9 (Ages 14-15)</option>
              </select>
            </div>

            {/* Mode Indicator Badge */}
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
              <span
                className={`w-2 h-2 rounded-full ${
                  backendStatus.hasApiKey ? 'bg-emerald-400' : 'bg-teal-400'
                }`}
              />
              <span className="text-slate-200 font-medium">
                {backendStatus.hasApiKey ? 'Live Gemini AI' : 'STEM Pedagogical Engine'}
              </span>
            </div>

            <button
              onClick={handleResetChat}
              className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all cursor-pointer"
              title="Reset Chat History"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 bg-white rounded-2xl shadow-xs border border-slate-200 p-3 sm:p-5 overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 sm:gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                  isUser
                    ? 'bg-slate-900 text-white'
                    : 'bg-teal-600 text-white shadow-xs'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className="max-w-[88%] sm:max-w-[78%]">
                <div
                  className={`p-3.5 sm:p-4 rounded-2xl text-sm leading-relaxed ${
                    isUser
                      ? 'bg-slate-900 text-white rounded-tr-xs'
                      : msg.isError
                      ? 'bg-rose-50 text-rose-800 border border-rose-200 rounded-tl-xs shadow-xs'
                      : 'bg-slate-50 text-slate-800 border border-slate-200/80 rounded-tl-xs shadow-xs'
                  }`}
                >
                  {/* Clean Markdown-like rendering */}
                  <div className="whitespace-pre-wrap space-y-2">
                    {msg.text.split('\n\n').map((paragraph, pIdx) => {
                      if (paragraph.startsWith('**') || paragraph.includes('💡') || paragraph.includes('🔍') || paragraph.includes('🤔')) {
                        return (
                          <div key={pIdx} className="font-medium text-slate-800">
                            {paragraph}
                          </div>
                        );
                      }
                      return <p key={pIdx}>{paragraph}</p>;
                    })}
                  </div>
                </div>

                {/* Footer details: timestamp, audio read, copy */}
                <div
                  className={`mt-1 flex items-center gap-2 text-[11px] text-slate-400 px-1 ${
                    isUser ? 'justify-end' : 'justify-between'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{msg.timestamp}</span>
                    {!isUser && msg.isError && (
                      <span className="px-1.5 py-0.2 rounded bg-rose-100 text-rose-700 font-medium flex items-center gap-0.5">
                        <AlertCircle className="w-2.5 h-2.5" /> Request Error
                      </span>
                    )}
                    {!isUser && msg.source === 'gemini-helium' && (
                      <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 font-medium flex items-center gap-0.5">
                        <Sparkles className="w-2.5 h-2.5" /> Gemini AI
                      </span>
                    )}
                    {!isUser && msg.source === 'pedagogical-knowledge-base' && (
                      <span className="px-1.5 py-0.2 rounded bg-teal-100 text-teal-800 font-medium">
                        STEM Curriculum Verified
                      </span>
                    )}
                  </div>

                  {!isUser && (
                    <div className="flex items-center gap-1">
                      {/* Audio Read-Aloud Button */}
                      <button
                        onClick={() => handleSpeak(msg.id, msg.text)}
                        className={`p-1 rounded hover:bg-slate-100 transition-colors cursor-pointer ${
                          speakingMessageId === msg.id ? 'text-teal-600 bg-teal-50' : 'text-slate-400'
                        }`}
                        title={speakingMessageId === msg.id ? 'Stop Speaking' : 'Read Aloud'}
                      >
                        {speakingMessageId === msg.id ? (
                          <VolumeX className="w-3.5 h-3.5" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {/* Copy Answer Button */}
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="p-1 rounded hover:bg-slate-100 text-slate-400 transition-colors cursor-pointer"
                        title="Copy Response"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 rounded-tl-xs flex items-center gap-2 text-xs text-slate-600 font-medium shadow-xs">
              <div className="flex space-x-1">
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"></span>
              </div>
              <span>VehaBot is preparing an age-appropriate STEM explanation with analogies...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Subject Tabs & Quick Ask Suggestions */}
      <div className="mt-3 bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs">
        {/* Subject Category Selector */}
        <div className="flex items-center gap-1.5 pb-2 border-b border-slate-100 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
            <Lightbulb className="w-3 h-3 text-amber-500" />
            Explore:
          </span>
          {TOPIC_CATEGORIES.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setSelectedCategory(cat.category)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
                selectedCategory === cat.category
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Quick Questions under selected subject */}
        <div className="pt-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar select-none">
          {activeQuestions.map((question, qIdx) => (
            <button
              key={qIdx}
              onClick={() => handleSendMessage(question)}
              className="text-xs bg-slate-50 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-300 text-slate-700 px-3 py-1.5 rounded-full border border-slate-200 whitespace-nowrap transition-all shrink-0 cursor-pointer"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Message Input Box */}
      <div className="mt-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="relative flex items-center"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask any science or math question (e.g. Why is the left ventricle thicker? How does Ohm's Law work?)"
            className="w-full pl-4 pr-12 py-3.5 rounded-xl border border-slate-300 bg-white shadow-xs text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className={`absolute right-2 p-2 rounded-lg transition-all ${
              !inputText.trim() || isLoading
                ? 'text-slate-300 cursor-not-allowed'
                : 'bg-teal-600 hover:bg-teal-700 text-white shadow-xs cursor-pointer'
            }`}
            title="Send Question"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[11px] text-slate-400 mt-1 text-center">
          VehaBot simplifies STEM concepts for Grades 5–9. Use read-aloud or test sample questions across all subjects!
        </p>
      </div>
    </div>
  );
};
