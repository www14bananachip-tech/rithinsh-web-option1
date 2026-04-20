import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, User, Bot, Sparkles } from 'lucide-react';
import { useGoldRates } from '../../context/GoldRateContext';
import { GoogleGenAI } from '@google/genai';

export default function AIWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { rates } = useGoldRates();
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: "Vanakkam! Welcome to Rithinish Jewels 💎 I'm your jewellery assistant. Ask me about our purity, current gold rates, or custom orders!" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(scrollToBottom, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    
    setIsTyping(true);
    
    // Simulate prompt with context (Phase 1 implementation)
    // In Phase 2, we would use the gemini-api skill more extensively.
    setTimeout(() => {
      let botResponse = "I'm sorry, I couldn't find specific info on that. Would you like to speak to a human on WhatsApp?";
      
      const lower = userMsg.toLowerCase();
      if (lower.includes('rate') || lower.includes('price')) {
        botResponse = `Today's 22K Gold rate is ₹${rates?.gold22k}/g and 24K is ₹${rates?.gold24k}/g. Rates were last updated at ${rates?.lastUpdated}.`;
      } else if (lower.includes('purity') || lower.includes('916')) {
        botResponse = "We only sell BIS Hallmarked gold. Our 22K jewellery is 916 purity certified, and 18K is 750 purity certified.";
      } else if (lower.includes('custom') || lower.includes('design')) {
        botResponse = "Yes! We specialize in custom orders. You can upload your designs at /custom-order and our designers will contact you.";
      } else if (lower.includes('vanakkam') || lower.includes('hi') || lower.includes('hello')) {
        botResponse = "Vanakkam! How can I help you today with your jewellery shopping?";
      }

      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-maroon-800 border border-gold-antique/30 rounded-full flex items-center justify-center text-gold-bright shadow-2xl z-50 group active:scale-95 transition-all"
      >
        <MessageSquare size={24} className="group-hover:scale-110 transition-transform" />
        <span className="absolute inset-0 rounded-full bg-gold-antique/20 animate-ping pointer-events-none" />
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-[calc(100vw-3rem)] max-w-[400px] h-[550px] bg-maroon-800 border border-gold-antique/30 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-maroon-900/50 p-4 border-b border-gold-antique/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-antique/10 flex items-center justify-center text-gold-bright">
                  <Sparkles size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-cream-warm tracking-widest uppercase">Jewellery Assistant</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-cream-muted uppercase font-bold">Online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-cream-muted hover:text-gold-antique">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === 'user' 
                      ? 'bg-gold-deep text-maroon-900 rounded-tr-none' 
                      : 'bg-maroon-900/50 text-cream-warm border border-gold-antique/10 rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-maroon-900/50 rounded-2xl px-4 py-3 flex gap-1 items-center border border-gold-antique/10">
                    <span className="w-1 h-1 bg-gold-antique rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                    <span className="w-1 h-1 bg-gold-antique rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <span className="w-1 h-1 bg-gold-antique rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Footer */}
            <div className="p-4 bg-maroon-900/30 border-t border-gold-antique/10">
              <form onSubmit={handleSend} className="flex gap-2">
                <input 
                  type="text"
                  placeholder="Ask about purity, rates..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-maroon-900 border border-gold-antique/20 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gold-antique text-cream-warm"
                />
                <button className="w-10 h-10 bg-gold-antique text-maroon-900 rounded-full flex items-center justify-center hover:bg-gold-bright transition-colors">
                  <Send size={18} />
                </button>
              </form>
              <div className="mt-4 flex flex-col gap-2">
                <a 
                  href="https://wa.me/918190816000"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] uppercase font-bold text-cream-muted hover:text-gold-antique transition-colors text-center block tracking-widest"
                >
                  💬 Talk to a Real Person on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
