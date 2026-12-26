import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Trash2, HeartPulse } from 'lucide-react';
import { ChatMessage, PatientProfile } from '../types';
import { getInstantVitalCareReply } from '../data/healthKnowledgeBase';

interface VitalCareChatbotProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  patient: PatientProfile | null;
  externalPrompt: string | null;
  onClearExternalPrompt: () => void;
}

const QUICK_REPLIES = [
  { label: 'Fever', query: 'I have fever' },
  { label: 'Bukhar', query: 'mujhe bukhar hai' },
  { label: 'Stress', query: 'I have stress and tension' },
  { label: 'Neend', query: 'mujhe neend nahi aati' },
  { label: 'Diet', query: 'Give me a healthy diet plan' },
];

export const VitalCareChatbot: React.FC<VitalCareChatbotProps> = ({
  isOpen,
  onToggle,
  patient,
  externalPrompt,
  onClearExternalPrompt,
}) => {
  const getInitialWelcome = (): ChatMessage => ({
    id: 'welcome-msg',
    sender: 'ai',
    text: patient
      ? `Hello ${patient.name}! I am VitalCare AI (Online).\n\nAsk me about any health issue in English, Hindi, or Hinglish — like Fever, Bukhar, Stomach Pain, Stress, Insomnia, Acne, or Diet — and I will reply instantly.`
      : `Hello! I am VitalCare AI (Online).\n\nAsk me about any health problem in English, Hindi, or Hinglish — like "I have fever", "mujhe bukhar hai", "pet me dard hai", or "neend nahi aati" — for an instant doctor-style guide.`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  });

  const [messages, setMessages] = useState<ChatMessage[]>([getInitialWelcome()]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  // Instant 0ms synchronous send — zero delay, zero setTimeout, zero typing animation
  const sendImmediate = (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean) return;

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'user',
      text: clean,
      timestamp: nowTime,
    };

    const reply = getInstantVitalCareReply(clean, patient?.name);
    const aiMsg: ChatMessage = {
      id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'ai',
      text: reply.text,
      conditionTitle: reply.conditionTitle,
      detectedLanguage: reply.detectedLanguage,
      timestamp: nowTime,
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput('');
  };

  useEffect(() => {
    if (externalPrompt && externalPrompt.trim()) {
      onToggle(true);
      sendImmediate(externalPrompt);
      onClearExternalPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalPrompt]);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'auto' });
    }
  }, [messages, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendImmediate(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[400px] h-[540px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-panel-enter">
          {/* WhatsApp / Meta AI Style Header */}
          <div className="bg-gradient-to-r from-teal-700 via-cyan-800 to-slate-900 text-white px-4 py-3.5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                <HeartPulse className="w-5 h-5 text-teal-200" />
              </div>
              <div>
                <div className="font-display font-bold text-sm leading-tight">VitalCare AI</div>
                <div className="text-[11px] text-teal-200 font-medium">
                  Online · Instant Bilingual Health Guide
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMessages([getInitialWelcome()])}
                title="Clear chat"
                aria-label="Clear chat history"
                className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close VitalCare AI"
                className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Viewport (WhatsApp-style soft neutral tint) */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-100">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-xs whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-teal-700 text-white rounded-br-sm'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                  }`}
                >
                  <div>{msg.text}</div>
                  <div
                    className={`mt-1 text-[10px] font-mono-nums text-right ${
                      msg.sender === 'user' ? 'text-teal-100' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Quick Reply Buttons */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto shrink-0">
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr.label}
                type="button"
                onClick={() => sendImmediate(qr.query)}
                className="px-3 py-1.5 rounded-full bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {qr.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask in English, Hindi, or Hinglish..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-100 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Bottom-Right Launcher */}
      <button
        type="button"
        onClick={() => onToggle(!isOpen)}
        aria-label="Toggle VitalCare AI chat"
        className="h-14 px-5 rounded-full bg-gradient-to-r from-teal-700 via-cyan-800 to-slate-900 text-white shadow-xl hover:shadow-2xl border border-white/20 flex items-center gap-2.5 transition-transform hover:-translate-y-0.5 cursor-pointer"
      >
        {isOpen ? (
          <>
            <X className="w-5 h-5" />
            <span className="font-display font-bold text-sm whitespace-nowrap">Close AI</span>
          </>
        ) : (
          <>
            <MessageCircle className="w-5 h-5 text-teal-200" />
            <div className="text-left leading-tight">
              <div className="font-display font-bold text-sm whitespace-nowrap">VitalCare AI</div>
              <div className="text-[10px] text-teal-200 font-medium whitespace-nowrap">
                Online · Instant Reply
              </div>
            </div>
          </>
        )}
      </button>
    </div>
  );
};
