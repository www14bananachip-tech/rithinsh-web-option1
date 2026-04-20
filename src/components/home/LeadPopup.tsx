import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Send } from 'lucide-react';
import { db } from '../../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function LeadPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Show after 20 seconds
    const timer = setTimeout(() => {
      const hasShown = localStorage.getItem('lead_popup_shown');
      if (!hasShown) {
        setIsOpen(true);
      }
    }, 20000);

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    localStorage.setItem('lead_popup_shown', 'true');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setIsSubmitting(true);
      try {
        await addDoc(collection(db, 'leads'), {
          phone,
          source: window.location.pathname,
          createdAt: serverTimestamp()
        });
        setIsSubmitted(true);
        setTimeout(closePopup, 3000);
      } catch (err) {
        console.error("Lead submission failed:", err);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePopup}
            className="absolute inset-0 bg-maroon-900/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-maroon-800 border border-gold-antique/30 p-8 md:p-12 max-w-lg w-full rounded-2xl shadow-[0_0_50px_rgba(201,168,76,0.2)] overflow-hidden"
          >
            {/* Shimmer Border */}
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold-bright to-transparent animate-shimmer-border" />
            
            <button 
              onClick={closePopup}
              className="absolute top-4 right-4 text-cream-muted hover:text-gold-bright p-2"
            >
              <X size={24} />
            </button>

            {!isSubmitted ? (
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-antique/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="text-gold-bright" size={32} />
                </div>
                <h2 className="text-3xl md:text-4xl font-display text-cream-warm mb-4 italic">
                  Unlock Exclusive Offers 💎
                </h2>
                <p className="text-cream-muted text-sm leading-relaxed mb-8">
                  Get today's best deals, new arrivals & festive offers directly on WhatsApp. Join 5,000+ happy customers.
                </p>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-antique font-bold">+91</span>
                    <input 
                      type="tel"
                      required
                      placeholder="Enter Mobile Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg py-4 pl-14 pr-4 focus:outline-none focus:border-gold-antique text-gold-bright font-bold tracking-widest disabled:opacity-50"
                      maxLength={10}
                      disabled={isSubmitting}
                    />
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="w-full btn-gold py-4 flex items-center justify-center gap-2 group disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending...' : 'Claim My Offer'} 
                    {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                  </button>
                </form>
                
                <p className="mt-6 text-[9px] uppercase tracking-widest text-cream-muted/50">
                  No Spam. Unsubscribe anytime. Your number is safe.
                </p>
              </div>
            ) : (
              <div className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Sparkles size={40} />
                </motion.div>
                <h3 className="text-3xl font-display text-cream-warm mb-2 italic">Welcome to the Club!</h3>
                <p className="text-cream-muted text-sm">We've sent your exclusive welcome offer via WhatsApp. Happy Shopping!</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
      <style>{`
        @keyframes shimmer-border {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer-border {
          animation: shimmer-border 2s linear infinite;
        }
      `}</style>
    </AnimatePresence>
  );
}
