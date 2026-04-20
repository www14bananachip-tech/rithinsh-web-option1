import Navbar from '../components/common/Navbar';
import Hero from '../components/home/Hero';
import GodfatherOfferStrip from '../components/home/GodfatherOfferStrip';
import GoldRateTicker from '../components/home/GoldRateTicker';
import PricingCalculator from '../components/home/PricingCalculator';
import ProductCard from '../components/shop/ProductCard';
import SocialProofWall from '../components/home/SocialProofWall';
import { FEATURED_PRODUCTS } from '../constants';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-maroon-900">
      <GoldRateTicker />
      <Navbar />
      <main>
        <Hero />
        <GodfatherOfferStrip />
        
        {/* Featured Products Section */}
        <section className="py-24 px-4 md:px-10 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold mb-2 block">Curated Excellence</span>
              <h2 className="text-4xl md:text-6xl font-serif text-cream italic">Our Finest Pieces</h2>
            </div>
            <p className="font-serif text-cream-muted italic text-lg max-w-md md:text-right">
              Hand-selected masterworks crafted for those who define elegance.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="btn-outline-gold">View Full Collection</button>
          </div>
        </section>

        {/* Category Grid Section */}
        <section className="py-24 px-4 md:px-10 max-w-7xl mx-auto border-t border-dark-accent">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-serif text-cream italic mb-4">Explore Our Collections</h2>
            <div className="w-20 h-px bg-gold mx-auto" />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Pendants', 'Chains', 'Sets', 'Bridal'].map((cat) => (
              <div key={cat} className="group relative aspect-[4/5] overflow-hidden bg-surface border border-dark-accent transition-all duration-700 hover:border-gold">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" style={{ backgroundImage: `url(https://picsum.photos/seed/${cat}/800/800)` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon via-maroon/20 to-transparent opacity-80" />
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-2xl font-serif text-cream italic mb-2">{cat}</h3>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold transition-all flex items-center gap-2">Explore <ArrowRight size={10} /></span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <SocialProofWall />
      </main>

      {/* Footer Placeholder */}
      <footer className="bg-maroon-900 border-t border-gold-antique/10 py-12 text-center text-[10px] uppercase tracking-widest text-cream-muted">
        © 2026 Rithinish Jewels Pvt. Ltd. | Coimbatore
      </footer>
    </div>
  );
}
