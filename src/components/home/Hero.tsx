import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import PricingCalculator from './PricingCalculator';

export default function Hero() {
  return (
    <section className="relative h-[800px] w-full overflow-hidden flex flex-col lg:flex-row bg-maroon border-b border-dark-accent">
      {/* Left: Content (3/5) */}
      <div className="lg:w-3/5 p-8 lg:p-20 relative flex flex-col justify-center overflow-hidden border-r border-dark-accent">
        {/* Background Radial Gradient */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none" 
          style={{ 
            backgroundImage: 'radial-gradient(circle at 50% 50%, var(--color-gold) 0%, transparent 70%)',
            filter: 'blur(60px)'
          }} 
        />
        
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h3 className="text-gold text-[10px] md:text-xs uppercase tracking-[0.4em] mb-6 font-bold flex items-center gap-3">
              <Sparkles size={14} /> Stay Classy. Stay Bold.
            </h3>
            <h1 className="font-serif text-5xl md:text-8xl leading-[1.1] mb-8 text-cream tracking-tight">
              Where Purity <br/> 
              <span className="text-gold italic">Meets</span> Prestige.
            </h1>
            <p className="font-serif text-lg md:text-xl text-cream-muted max-w-lg mb-12 leading-relaxed italic">
              BIS Hallmarked 18K, 22K & 24K Gold. <br/>
              Crafted in Coimbatore, Delivered Across India.
            </p>
            
            <div className="flex flex-wrap gap-5">
              <button className="btn-gold">Shop Collection</button>
              <button className="btn-outline-gold">Book Appointment</button>
            </div>

            <div className="mt-16 flex items-center gap-10">
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-gold">10k+</span>
                <span className="text-[9px] uppercase tracking-widest text-cream-muted font-bold">Families Trusted</span>
              </div>
              <div className="w-px h-10 bg-dark-accent"></div>
              <div className="flex flex-col gap-1">
                <span className="text-[9px] uppercase tracking-widest text-cream-muted/70 font-bold">916 Purity Certified</span>
                <span className="text-[9px] uppercase tracking-widest text-cream-muted/70 font-bold">BIS Hallmarked</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right: Sidebar & Calculator (2/5) */}
      <div className="lg:w-2/5 flex flex-col h-full bg-maroon-800/30">
        <div className="p-8 lg:p-12 flex-1 overflow-y-auto">
          <PricingCalculator />
          
          <div className="mt-12 space-y-6">
            <h4 className="font-serif text-xl text-cream italic border-b border-dark-accent pb-4">New Arrivals</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface border border-dark-accent p-4 group cursor-pointer hover:border-gold transition-colors">
                <div className="aspect-square bg-maroon mb-3 relative overflow-hidden">
                  <img src="https://picsum.photos/seed/jewel1/400/400" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                  <div className="absolute bottom-2 left-2 bg-gold text-maroon text-[8px] px-1.5 font-bold uppercase tracking-widest">916 | 22K</div>
                </div>
                <div className="text-[10px] font-bold font-serif text-cream mb-1">Temple Choker</div>
                <div className="text-xs text-gold font-bold">₹ 1,42,000</div>
              </div>
              <div className="bg-surface border border-dark-accent p-4 group cursor-pointer hover:border-gold transition-colors">
                <div className="aspect-square bg-maroon mb-3 relative overflow-hidden">
                  <img src="https://picsum.photos/seed/jewel2/400/400" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                  <div className="absolute bottom-2 left-2 bg-gold text-maroon text-[8px] px-1.5 font-bold uppercase tracking-widest">916 | 22K</div>
                </div>
                <div className="text-[10px] font-bold font-serif text-cream mb-1">Traditional Bangle Set</div>
                <div className="text-xs text-gold font-bold">₹ 88,500</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Banner Strip */}
        <div className="bg-gold text-maroon py-4 px-8 text-center uppercase tracking-[0.2em] font-bold text-[10px]">
          🎁 BIRTHDAY MONTH SPECIAL — ZERO MAKING CHARGE
        </div>
      </div>
    </section>
  );
}
