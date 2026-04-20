import { useGoldRates } from '../../context/GoldRateContext';
import { motion } from 'motion/react';

export default function GoldRateTicker() {
  const { rates, loading } = useGoldRates();

  if (loading || !rates) return null;

  const tickerText = `22K Gold: ₹${rates.gold22k.toLocaleString()}/g • 24K Gold: ₹${rates.gold24k.toLocaleString()}/g • 18K Gold: ₹${rates.gold18k.toLocaleString()}/g • 916 Purity: ₹${rates.purity916.toLocaleString()}/g • Last Updated: ${rates.lastUpdated}`;

  return (
    <div className="bg-black text-[10px] uppercase tracking-[0.2em] py-2.5 px-6 md:px-10 flex flex-col md:flex-row justify-between items-center border-b border-dark-accent fixed top-0 w-full z-50">
      <div className="flex items-center gap-6">
        <span className="flex items-center text-cream font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span> 
          LIVE RATE: 22K ₹{rates.gold22k.toLocaleString()}/g
        </span>
        <span className="text-cream-muted">18K ₹{rates.gold18k.toLocaleString()}/g</span>
        <span className="text-cream-muted">24K ₹{rates.gold24k.toLocaleString()}/g</span>
      </div>
      <div className="text-cream-muted/50 mt-1 md:mt-0 font-bold">
        COIMBATORE BOARD RATE | UPDATED: {rates.lastUpdated}
      </div>
    </div>
  );
}
