import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, User, RefreshCw, Compass, ArrowRight } from 'lucide-react';
import { ConciergeMessage } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface GeminiConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenInquiry: (customNotes?: string) => void;
}

export const GeminiConciergeModal: React.FC<GeminiConciergeModalProps> = ({
  isOpen,
  onClose,
  onOpenInquiry
}) => {
  const [messages, setMessages] = useState<ConciergeMessage[]>([
    {
      id: 'm1',
      sender: 'assistant',
      text: `Ayubowan! I am **Ariya**, Lead Luxury Event Strategist at Royal Gala Sri Lanka. 

How may I assist in curating your bespoke celebration? You can ask me about:
• Top 5-star venue selection in Colombo, Bentota, Galle & Nuwara Eliya
• Custom Poruwa wedding designs & traditional Sri Lankan ceremonial rituals
• High-society gala concepts & 3D spatial planning
• Budget estimation & international guest travel logistics`,
      timestamp: 'Just now'
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  const promptChips = [
    '300-guest Poruwa wedding in Bentota',
    'Top gala venues in Colombo 02',
    'Traditional Poruwa ceremony rituals explained',
    'Tea Estate gala in Nuwara Eliya'
  ];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputPrompt;
    if (!textToSend.trim() || loading) return;

    const userMsg: ConciergeMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setLoading(true);

    try {
      const response = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          eventType: 'Luxury Event',
          location: 'Sri Lanka'
        })
      });

      const data = await response.json();
      if (data.success && data.reply) {
        const botMsg: ConciergeMessage = {
          id: `b-${Date.now()}`,
          sender: 'assistant',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, botMsg]);
      }
    } catch (err) {
      console.error("Concierge API error:", err);
      const errorMsg: ConciergeMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: 'Ayubowan! I experienced a momentary network delay, but our team is ready to assist. Please click "Proceed to Reservation Inquiry" below to submit your specifications directly.',
        timestamp: 'Just now'
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
      >
        <div className="relative w-full max-w-3xl bg-[#13191E] border border-[#D4AF37]/40 rounded-3xl flex flex-col h-[85vh] shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="p-5 sm:p-6 bg-[#080B0E] border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-[#D4AF37] bg-[#13191E] flex items-center justify-center text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif-luxury text-xl font-semibold text-slate-100 flex items-center gap-2">
                  <span>Ariya</span>
                  <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] uppercase">
                    AI Lead Strategist
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400">Royal Gala Sri Lanka • Gemini AI Advisory</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-[#D4AF37] hover:bg-slate-700 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4 bg-[#0B0F14]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
                    msg.sender === 'user'
                      ? 'bg-[#D4AF37] text-black font-bold'
                      : 'bg-[#13191E] border border-[#D4AF37]/40 text-[#D4AF37]'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#9A7B1C] text-black font-medium'
                      : 'bg-[#13191E] border border-slate-800 text-slate-200'
                  }`}
                >
                  {msg.text}
                  <span
                    className={`block text-[10px] mt-2 ${
                      msg.sender === 'user' ? 'text-black/60' : 'text-slate-500'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3 mr-auto max-w-[80%]">
                <div className="w-8 h-8 rounded-full bg-[#13191E] border border-[#D4AF37]/40 text-[#D4AF37] flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-4 rounded-2xl bg-[#13191E] border border-slate-800 text-slate-400 text-xs flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-[#D4AF37]" />
                  <span>Ariya is formulating your custom Sri Lanka event strategy...</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-6 py-2 bg-[#080B0E] border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <Compass className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400 flex-shrink-0">
              Suggestions:
            </span>
            {promptChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip)}
                className="px-3 py-1 rounded-full bg-[#13191E] border border-slate-700 hover:border-[#D4AF37] text-[11px] text-slate-300 hover:text-[#D4AF37] transition-all whitespace-nowrap flex-shrink-0"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input & Actions Footer */}
          <div className="p-4 bg-[#080B0E] border-t border-slate-800 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask Ariya about venues, Poruwa designs, or budget estimates..."
                className="flex-1 px-4 py-3 rounded-xl bg-[#13191E] border border-slate-700 text-slate-200 text-xs sm:text-sm focus:border-[#D4AF37] outline-none"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={loading || !inputPrompt.trim()}
                className="p-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#9A7B1C] text-black hover:opacity-90 disabled:opacity-50 transition-all font-semibold"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[10px] text-slate-500">
                Powered by Gemini 2.5 Flash & Royal Gala Knowledge Engine
              </span>
              <button
                onClick={() => {
                  const lastBotMsg = messages.filter(m => m.sender === 'assistant').slice(-1)[0]?.text || '';
                  onClose();
                  onOpenInquiry(lastBotMsg);
                }}
                className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-medium"
              >
                <span>Proceed to Reservation Inquiry</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
