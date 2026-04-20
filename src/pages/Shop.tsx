import { useState } from 'react';
import Navbar from '../components/common/Navbar';
import GoldRateTicker from '../components/home/GoldRateTicker';
import ProductCard from '../components/shop/ProductCard';
import { FEATURED_PRODUCTS } from '../constants';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categories = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Pendants', 'Chains', 'Sets', 'Bridal'];

  const filteredProducts = selectedCategory === 'All' 
    ? FEATURED_PRODUCTS 
    : FEATURED_PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-maroon-900">
      <GoldRateTicker />
      <Navbar />
      
      <main className="pt-32 pb-24 px-4 md:px-8 max-w-7xl mx-auto">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.5em] text-gold-antique block mb-2 font-bold font-body">Our Collection</span>
            <h1 className="text-4xl md:text-6xl text-cream-warm">Prestige Selection</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 border border-gold-antique/20 px-4 py-2 text-xs uppercase tracking-widest text-gold-antique hover:bg-gold-antique hover:text-maroon-900 transition-all"
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
            <div className="flex items-center gap-2 border border-gold-antique/20 px-4 py-2 text-xs uppercase tracking-widest text-gold-antique">
              Sort By: Newest <ChevronDown size={16} />
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Categories Sidebar (Destkop) */}
          <aside className="hidden lg:block w-64 space-y-8 flex-none">
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-gold-antique font-bold border-b border-gold-antique/10 pb-2">Category</h3>
              <div className="flex flex-col gap-3">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left text-sm uppercase tracking-widest transition-all ${
                      selectedCategory === cat ? 'text-gold-bright font-bold' : 'text-cream-muted hover:text-cream-warm'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-gold-antique font-bold border-b border-gold-antique/10 pb-2">Purity</h3>
              <div className="flex flex-col gap-3 text-xs text-cream-muted">
                <label className="flex items-center gap-2 cursor-pointer hover:text-cream-warm">
                  <input type="checkbox" className="accent-gold-antique" /> 916 Hallmarked (22K)
                </label>
                <label className="flex items-center gap-2 cursor-pointer hover:text-cream-warm">
                  <input type="checkbox" className="accent-gold-antique" /> 750 (18K)
                </label>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="py-32 text-center border border-dashed border-gold-antique/20 rounded-3xl">
                <p className="text-cream-muted font-display text-2xl uppercase tracking-widest">No products found in this category</p>
                <button 
                  onClick={() => setSelectedCategory('All')}
                  className="mt-6 text-gold-antique uppercase text-[10px] tracking-widest hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {filteredProducts.length > 0 && (
              <div className="mt-20 text-center">
                <button className="btn-outline-gold px-12">Load More</button>
                <p className="mt-4 text-[10px] uppercase tracking-widest text-cream-muted">Showing {filteredProducts.length} of 87 products</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-maroon-800 py-12 text-center text-[10px] uppercase tracking-widest text-cream-muted border-t border-gold-antique/10">
        © 2026 Rithinish Jewels Pvt. Ltd. | Coimbatore
      </footer>
    </div>
  );
}
