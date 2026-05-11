import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Send, Terminal, Zap, ShieldCheck } from 'lucide-react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const AIAssistant = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: "SYSTEM_READY. Intelligence core online. How can I assist with your espionage operations today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: `You are the AI interface for "Flex Spy", a high-tech black-hat espionage dashboard. 
        Your primary focus is phone interception, tracking WhatsApp, SMS, calls, and real-time location.
        Keep your tone technical, mysterious, and helpful for a "hacker". 
        Always speak in a terminal-like style using technical jargon.
        Mention specific targets like "Target_A" or "Workstation_04" if relevant.
        User says: ${userMessage}`,
      });
      
      const responseText = response.text || "ERROR: RESPONSE_EMPTY";
      setMessages(prev => [...prev, { role: 'assistant', content: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "ERROR: NEURAL_LINK_STABILITY_CRITICAL. RETRY_LATER." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#050505] border border-border-dim flex flex-col h-[400px]">
      <div className="p-3 border-b border-border-dim bg-[#080808] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot size={14} className="text-terminal-green" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-terminal-green">AI_Intelligence_Hub</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck size={12} className="text-blue-500" />
          <span className="text-[8px] uppercase font-bold text-text-dim">Neural_Encrypted</span>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-[10px] scrollbar-hide"
      >
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className={msg.role === 'user' ? 'text-text-dim' : 'text-terminal-green'}>
                {msg.role === 'user' ? 'GHOST_USER >' : 'ASSISTANT_CORE >'}
              </div>
              <div className={`mt-1 p-2 max-w-[85%] border ${
                msg.role === 'user' ? 'border-border-dim bg-white/5' : 'border-terminal-green/30 bg-terminal-green/5'
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {loading && (
          <div className="flex gap-1 animate-pulse">
            <div className="w-1 h-1 bg-terminal-green"></div>
            <div className="w-1 h-1 bg-terminal-green"></div>
            <div className="w-1 h-1 bg-terminal-green"></div>
          </div>
        )}
      </div>

      <div className="p-2 border-t border-border-dim bg-black/50">
        <div className="flex gap-2">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Command input..."
            className="flex-1 bg-transparent border border-border-dim p-2 text-[10px] text-white outline-none focus:border-terminal-green transition-colors"
          />
          <button 
            onClick={handleSend}
            className="p-2 bg-terminal-green text-black hover:bg-white transition-all active:scale-95"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
