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

function renderInlineMarkdown(text: string, isUserBubble: boolean): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong
          key={idx}
          className={isUserBubble ? 'font-semibold text-white' : 'font-semibold text-slate-900'}
        >
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <em key={idx} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code
          key={idx}
          className={`px-1 py-0.5 rounded text-[12px] font-mono ${
            isUserBubble ? 'bg-slate-800 text-teal-200' : 'bg-slate-200/70 text-slate-900'
          }`}
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

function renderMessageContent(text: string, isUserBubble: boolean): React.ReactNode {
  const blocks = text.split(/\n{2,}/);
  return (
    <div className="space-y-2">
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').filter((l) => l.trim().length > 0);
        const isBulletList =
          lines.length > 0 && lines.every((l) => /^[-*•]\s+/.test(l.trim()));

        if (isBulletList) {
          return (
            <ul key={bIdx} className="list-disc pl-5 space-y-1">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>
                  {renderInlineMarkdown(line.trim().replace(/^[-*•]\s+/, ''), isUserBubble)}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bIdx} className="whitespace-pre-wrap">
            {renderInlineMarkdown(block, isUserBubble)}
          </p>
        );
      })}
    </div>
  );
}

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
  const lastInitialPromptRef = useRef<string>('');

  // Check backend status on mount with unmount abort & ok check
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/status', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!controller.signal.aborted) {
          setBackendStatus({
            hasApiKey: Boolean(data?.hasApiKey),
            checked: true,
          });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setBackendStatus({
            hasApiKey: false,
            checked: true,
          });
        }
      });

    return () => {
      controller.abort();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Handle incoming initial prompt from other pages (e.g. Virtual Labs, Notes)
  useEffect(() => {
    const cleaned = initialPrompt?.trim() || '';
    if (cleaned && cleaned !== lastInitialPromptRef.current) {
      lastInitialPromptRef.current = cleaned;
      handleSendMessage(cleaned);
      if (onClearInitialPrompt) {
        onClearInitialPrompt();
      }
    }
    if (!cleaned) {
      lastInitialPromptRef.current = '';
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
    const cleanText = text.replace(/[*#`💡🔍🤔👋]/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.05;
    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = () => setSpeakingMessageId(null);
    setSpeakingMessageId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (id: string, text: string) => {
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
      })
      .catch(() => {
        // Ignore clipboard permission errors in sandboxed iframes
      });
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
      {/* Clean Editorial Header */}
      <div className="bg-white rounded-xl p-4 sm:p-5 mb-3 sm:mb-4 border border-slate-200 shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-slate-900">
                VehaBot Science Mentor
              </h1>
              <p className="text-xs text-slate-600 mt-0.5">
                Grades 5–9 ·{' '}
                {backendStatus.hasApiKey ? 'Live Gemini AI' : 'STEM Curriculum Guide'} ·
                Step-by-step explanations and analogies
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs shrink-0">
            <div className="flex items-center gap-1.5 bg-[#F7F8F7] px-3 py-1.5 rounded-lg border border-slate-200">
              <label htmlFor="mentor-grade-select" className="text-slate-500 font-medium">
                Level:
              </label>
              <select
                id="mentor-grade-select"
                value={gradeLevel}
                onChange={(e) => setGradeLevel(Number(e.target.value) as GradeLevel)}
                className="bg-transparent text-slate-900 font-semibold focus:outline-none cursor-pointer"
              >
                <option value={5}>Grade 5 (Ages 10–11)</option>
                <option value={6}>Grade 6 (Ages 11–12)</option>
                <option value={7}>Grade 7 (Ages 12–13)</option>
                <option value={8}>Grade 8 (Ages 13–14)</option>
                <option value={9}>Grade 9 (Ages 14–15)</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleResetChat}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors cursor-pointer font-medium"
              title="Reset Chat History"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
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
                  {/* Safe inline Markdown rendering with proper light/dark contrast */}
                  {renderMessageContent(msg.text, isUser)}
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
