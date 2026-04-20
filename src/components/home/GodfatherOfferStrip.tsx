import { motion } from 'motion/react';
import { useGoldRates } from '../../context/GoldRateContext';
import { useState, useEffect } from 'react';

export default function GodfatherOfferStrip() {
  const [timeLeft, setTimeLeft] = useState('02:14:05');

  useEffect(() => {
    const interval = setInterval(() => {
      // Mock countdown
      const now = new Date();
      const end = new Date();
      end.setHours(23, 59, 59);
      const diff = end.getTime() - now.getTime();
      const h = Math.floor(diff / (1000 * 60 * 60)).toString().padStart(2, '0');
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
      const s = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, '0');
      setTimeLeft(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative bg-gold py-4 overflow-hidden border-y border-dark-accent">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-6 relative z-10 text-maroon uppercase tracking-[0.2em] font-bold text-[10px] md:text-xs">
        <div className="flex items-center gap-2">
          <span>🎁</span>
          <span>Birthday Month Special — Zero Making Charge</span>
        </div>
        
        <span className="hidden md:inline opacity-30">|</span>
        
        <div className="flex items-center gap-3">
          <span className="opacity-60 text-[8px]">Offer ends in:</span>
          <span className="font-mono tabular-nums tracking-normal text-sm">
            {timeLeft}
          </span>
        </div>

        <button className="hidden sm:inline-block border border-maroon/30 px-4 py-1.5 hover:bg-maroon hover:text-gold transition-all text-[9px]">
          Claim Now
        </button>
      </div>
    </div>
  );
}
