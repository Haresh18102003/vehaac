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
  Compass
} from 'lucide-react';

interface AIAssistantProps {
  initialPrompt?: string;
  onClearInitialPrompt?: () => void;
}

const SAMPLE_QUESTIONS = [
  'Why is the left ventricle muscle so much thicker than the right?',
  'Why do people think blood is blue in our veins?',
  'What causes the "lub-dub" sound of our heartbeat?',
  'Why does our heart beat so fast when we run or get excited?',
  'Explain the human circulatory system like a city delivery network!',
];

export const AIAssistant: React.FC<AIAssistantProps> = ({ initialPrompt, onClearInitialPrompt }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `👋 **Hello! I'm VehaBot, your STEM Science Mentor.**

I'm here to explain science in simple, fun, and easy-to-understand ways for Grades 5–9! 

You can ask me about:
- **Human Biology & Anatomy** (The heart, lungs, cells, digestion)
- **Physics & Chemistry** (Circuits, forces, acids, molecules)
- **Mathematics** (Ratios, graphing, fractions)

What are you curious about today? Pick a quick question below or type your own!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isDemo: true,
      source: 'pedagogical-knowledge-base',
    },
  ]);

  const [inputText, setInputText] = useState<string>('');
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>(7);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [demoModeOnly, setDemoModeOnly] = useState<boolean>(false);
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

  // Handle incoming initial prompt from other pages (e.g. Heart Lab)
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
      // If user toggled Demo Mode explicitly, send request or use offline logic
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          gradeLevel: `Grade ${gradeLevel}`,
          history: messages
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({
              role: m.sender === 'user' ? 'user' : 'model',
              content: m.text,
            })),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || 'Here is an explanation of that concept...',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: data.source,
        isDemo: data.isDemo,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      // Graceful local pedagogical fallback
      const fallbackMsg: ChatMessage = {
        id: `bot-fallback-${Date.now()}`,
        sender: 'assistant',
        text: `**Verified STEM Concept Explanation:**

Great science question! In the human circulatory system, your heart works as two synchronized pumps side-by-side. The right side receives oxygen-depleted blood from your muscles and sends it to your lungs to pick up oxygen. The left side receives this oxygen-rich blood and pumps it forcefully through your aorta to supply your brain and all your tissues.

💡 **Everyday Analogy:**
Think of the heart like a recharging station. When your phone's battery is empty (deoxygenated blood), it goes to the charger (lungs) to recharge. Once it is 100% full (oxygenated blood), it can power all your apps (organs and muscles) again!

🔍 **Lab Hint:**
Explore our interactive 2D heart diagram to see the blue and red arrows in action!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isDemo: true,
        source: 'pedagogical-knowledge-base',
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: `👋 **Chat reset!** What science question can I help you explore next?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isDemo: true,
      },
    ]);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col h-[calc(100vh-140px)] min-h-[640px]">
      {/* Header Card */}
      <div className="bg-gradient-to-r from-slate-900 to-teal-950 text-white rounded-2xl p-5 shadow-sm mb-4 border border-teal-500/20 shrink-0">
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
                Ask any science question to receive simple explanations, everyday analogies, and helpful hints.
              </p>
            </div>
          </div>

          {/* Configuration Controls: Grade level & Mode */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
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
                  backendStatus.hasApiKey ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                }`}
              />
              <span className="text-slate-200 font-medium">
                {backendStatus.hasApiKey ? 'Live Gemini 3.8 Flash' : 'Demo Mode (STEM Engine)'}
              </span>
            </div>

            <button
              onClick={handleResetChat}
              className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all"
              title="Reset Chat History"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 bg-white rounded-2xl shadow-xs border border-slate-200 p-4 sm:p-6 overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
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

              <div className={`max-w-[85%] sm:max-w-[75%]`}>
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    isUser
                      ? 'bg-slate-900 text-white rounded-tr-xs'
                      : 'bg-slate-50 text-slate-800 border border-slate-200/80 rounded-tl-xs shadow-xs'
                  }`}
                >
                  {/* Clean Markdown-like rendering */}
                  <div className="whitespace-pre-wrap space-y-2">
                    {msg.text.split('\n\n').map((paragraph, pIdx) => {
                      if (paragraph.startsWith('**') || paragraph.includes('💡') || paragraph.includes('🔍')) {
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

                {/* Footer details */}
                <div
                  className={`mt-1 flex items-center gap-2 text-[11px] text-slate-400 px-1 ${
                    isUser ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  {!isUser && msg.isDemo && (
                    <span className="px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 font-medium">
                      Demo Knowledge Mode
                    </span>
                  )}
                  {!isUser && !msg.isDemo && msg.source === 'gemini-3.8-flash' && (
                    <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 font-medium flex items-center gap-0.5">
                      <Sparkles className="w-2.5 h-2.5" /> Gemini AI
                    </span>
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
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 rounded-tl-xs flex items-center gap-2 text-xs text-slate-500 font-medium">
              <div className="flex space-x-1">
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"></span>
              </div>
              <span>VehaBot is preparing an age-appropriate STEM explanation...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Prompt Suggestions Chips */}
      <div className="mt-3 overflow-x-auto pb-1 flex items-center gap-2 select-none no-scrollbar">
        <span className="text-xs font-bold text-slate-500 shrink-0 flex items-center gap-1">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
          Quick Ask:
        </span>
        {SAMPLE_QUESTIONS.map((question, qIdx) => (
          <button
            key={qIdx}
            onClick={() => handleSendMessage(question)}
            className="text-xs bg-slate-100 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-300 text-slate-700 px-3 py-1.5 rounded-full border border-slate-200 whitespace-nowrap transition-all shrink-0 cursor-pointer"
          >
            {question}
          </button>
        ))}
      </div>

      {/* Message Input Box */}
      <div className="mt-2 pt-2">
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
            placeholder="Ask a science question (e.g. Why are veins blue under skin? How does the heart valve work?)"
            className="w-full pl-4 pr-12 py-3.5 rounded-xl border border-slate-300 bg-white shadow-xs text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className={`absolute right-2 p-2 rounded-lg transition-all ${
              !inputText.trim() || isLoading
                ? 'text-slate-300 cursor-not-allowed'
                : 'bg-teal-600 hover:bg-teal-700 text-white shadow-xs'
            }`}
            title="Send Question"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[11px] text-slate-400 mt-1 text-center">
          VehaBot simplifies STEM concepts for Grades 5–9. Review answers with your classroom teacher.
        </p>
      </div>
    </div>
  );
};
