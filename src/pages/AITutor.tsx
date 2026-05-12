import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Sparkles, Loader2, Book, Brain, Zap } from 'lucide-react';
import { askAI, summarizeConversation } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function AITutor() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: "Hello! I am your AI Command Center. What complex medical or academic challenge can I solve for you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Handle summarization when history gets long
  useEffect(() => {
    const handleSummarization = async () => {
      if (messages.length > 0 && messages.length % 10 === 0) {
        const historyText = messages.map(m => `${m.role}: ${m.content}`).join('\n');
        const newSummary = await summarizeConversation(historyText);
        if (newSummary) setSummary(newSummary);
      }
    };
    handleSummarization();
  }, [messages.length]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Increase history window and include summary
    const historyWindow = messages.slice(-10);
    const historyText = historyWindow.map(m => `${m.role}: ${m.content}`).join('\n');
    const context = summary 
      ? `Previous Conversation Summary: ${summary}\n\nRecent History:\n${historyText}`
      : historyText;

    const response = await askAI(input, context);

    const assistantMessage: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: response };
    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col gap-4">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black font-display italic flex items-center gap-3">
            <Sparkles className="text-accent-blue" />
            AI Academic Lab
          </h1>
          <p className="text-text-dim text-sm tracking-wide">High-performance intelligence for elite students.</p>
        </div>
        <div className="flex gap-2">
          <QuickAction label="Concept Explainer" icon={Brain} />
          <QuickAction label="Exam Predictor" icon={Zap} />
        </div>
      </header>

      <div className="flex-1 overflow-hidden bg-surface border border-border-dim rounded-2xl flex flex-col relative">
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-accent-blue/10 blur-[100px] pointer-events-none" />
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth scrollbar-hide relative z-10"
        >
          {messages.map((m) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={m.id}
              className={cn(
                "flex gap-6 max-w-[90%]",
                m.role === 'user' ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center shrink-0 border",
                m.role === 'user' ? "bg-white/5 border-white/10" : "bg-gradient-to-br from-accent-blue to-accent-purple border-white/20 shadow-lg shadow-accent-blue/10"
              )}>
                {m.role === 'user' ? <User className="w-6 h-6 text-text-dim" /> : <Bot className="w-6 h-6 text-black fill-current" />}
              </div>
              <div className={cn(
                "p-6 rounded-2xl text-sm leading-relaxed shadow-sm",
                m.role === 'user' ? "bg-accent-blue text-black font-bold" : "bg-white/[0.03] border border-border-dim text-white/90"
              )}>
                <div className="markdown-body prose prose-invert max-w-none prose-sm">
                  <ReactMarkdown>
                    {m.content}
                  </ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-6">
              <div className="w-12 h-12 rounded-full bg-accent-blue flex items-center justify-center animate-pulse">
                <Bot className="w-6 h-6 text-black" />
              </div>
              <div className="bg-white/[0.02] border border-border-dim p-4 rounded-2xl flex items-center gap-3">
                <Loader2 className="w-4 h-4 animate-spin text-accent-blue" />
                <span className="text-xs text-text-dim font-bold uppercase tracking-widest">Synthesizing Blueprint...</span>
              </div>
            </motion.div>
          )}
        </div>

        <div className="p-6 border-t border-border-dim bg-black/40 backdrop-blur-md">
          <div className="relative max-w-4xl mx-auto">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Inject query into the neural core..."
              className="w-full bg-white/[0.03] border border-border-dim rounded-full py-4 pl-8 pr-16 text-white placeholder:text-text-dim/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 transition-all font-medium"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-accent-blue rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all text-black disabled:opacity-30"
            >
              <Send className="w-5 h-5 fill-current" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickAction({ label, icon: Icon }: any) {
  return (
    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium hover:bg-white/10 hover:border-white/20 transition-all">
      <Icon className="w-4 h-4 text-blue-400" />
      {label}
    </button>
  );
}
