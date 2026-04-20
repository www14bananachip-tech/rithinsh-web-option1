import { useState, useEffect } from 'react';
import { useGoldRates } from '../../context/GoldRateContext';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Calculator } from 'lucide-react';

export default function PricingCalculator() {
  const { rates, loading } = useGoldRates();
  const [metal, setMetal] = useState<'gold18k' | 'gold22k' | 'gold24k'>('gold22k');
  const [weight, setWeight] = useState(10);
  const [makingCharge, setMakingCharge] = useState(450); // ₹ per gram
  const [wastage, setWastage] = useState(12); // %
  const [gst, setGst] = useState(3); // %

  const [total, setTotal] = useState(0);
  const [breakdown, setBreakdown] = useState({
    boardRate: 0,
    makingTotal: 0,
    wastageTotal: 0,
    gstTotal: 0
  });

  useEffect(() => {
    if (!rates) return;

    const boardRate = rates[metal];
    const metalPrice = boardRate * weight;
    const makingTotal = makingCharge * weight;
    const wastageTotal = (wastage / 100) * boardRate * weight;
    const subtotal = metalPrice + makingTotal + wastageTotal;
    const gstTotal = (gst / 100) * subtotal;
    const finalTotal = subtotal + gstTotal;

    setTotal(finalTotal);
    setBreakdown({
      boardRate,
      makingTotal,
      wastageTotal,
      gstTotal
    });
  }, [metal, weight, makingCharge, wastage, gst, rates]);

  const incrementWeight = (val: number) => setWeight(prev => Math.max(0.1, +(prev + val).toFixed(1)));

  return (
    <div className="bg-surface border border-gold rounded-sm p-8 shadow-2xl relative overflow-hidden group">
      <div className="flex justify-between items-start mb-10 pb-4 border-b border-dark-accent">
        <div>
          <h4 className="font-serif text-2xl text-cream italic">Know Your Price Today</h4>
          <p className="text-[9px] uppercase tracking-[0.3em] text-gold font-bold mt-1">Live Coimbatore Rate</p>
        </div>
        <span className="text-gold text-[9px] border border-gold px-3 py-1 font-bold tracking-widest">CALCULATOR</span>
      </div>

      <div className="space-y-6 relative z-10">
        {/* Metal Selection */}
        <div className="space-y-4">
          <label className="text-[9px] uppercase tracking-widest font-bold text-cream-muted mb-1 block">Select Purity</label>
          <div className="flex gap-2">
            {(['gold18k', 'gold22k', 'gold24k'] as const).map((karat) => (
              <button
                key={karat}
                onClick={() => setMetal(karat)}
                className={`flex-1 py-3 text-[10px] font-bold tracking-widest transition-all border ${
                  metal === karat 
                    ? 'bg-gold text-maroon border-gold' 
                    : 'bg-maroon border-dark-accent text-cream-muted hover:border-gold/50'
                }`}
              >
                {karat === 'gold18k' ? '18K (750)' : karat === 'gold22k' ? '22K (916)' : '24K (PURE)'}
              </button>
            ))}
          </div>
        </div>

        {/* Weight Input */}
        <div className="space-y-4">
          <label className="text-[9px] uppercase tracking-widest font-bold text-cream-muted mb-1 block">Weight in Grams</label>
          <div className="flex items-center gap-4 bg-maroon border border-dark-accent p-1">
            <button 
              onClick={() => incrementWeight(-1)}
              className="w-12 h-12 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors font-bold text-xl"
            >
              -
            </button>
            <input 
              type="number" 
              value={weight}
              onChange={(e) => setWeight(+e.target.value)}
              className="flex-1 bg-transparent py-4 text-center text-2xl font-serif text-cream focus:outline-none"
            />
            <button 
              onClick={() => incrementWeight(1)}
              className="w-12 h-12 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors font-bold text-xl"
            >
              +
            </button>
          </div>
        </div>

        {/* Totals */}
        <div className="pt-8 mt-8 border-t border-dark-accent flex justify-between items-end">
          <div>
            <div className="text-[9px] uppercase tracking-[0.2em] text-cream-muted font-bold mb-2">Estimated Total</div>
            <div className="text-4xl font-serif text-gold flex items-baseline gap-1">
              <span className="text-xl">₹</span>
              <motion.span
                key={total}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {Math.round(total).toLocaleString()}
              </motion.span>
            </div>
          </div>
          <p className="text-[8px] text-cream-muted/40 italic max-w-[140px] text-right">
            *Includes GST (3%), Making & Wastage. Price subject to change.
          </p>
        </div>
      </div>

      {/* Subtle Background Shimmer */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
    </div>
  );
}
