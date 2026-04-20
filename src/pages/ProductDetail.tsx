import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import GoldRateTicker from '../components/home/GoldRateTicker';
import { FEATURED_PRODUCTS } from '../constants';
import { useGoldRates } from '../context/GoldRateContext';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShoppingBag, Zap, MessageSquare, CheckCircle2, ChevronRight, Minus, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

export default function ProductDetail() {
  const { slug } = useParams();
  const { rates } = useGoldRates();
  const product = FEATURED_PRODUCTS.find(p => p.slug === slug);

  const [weight, setWeight] = useState(product?.weight || 0);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (product) setWeight(product.weight);
  }, [product]);

  if (!product) return <div>Product Not Found</div>;

  const calculateBreakdown = () => {
    if (!rates) return null;
    const boardRate = rates[product.karat === '18K' ? 'gold18k' : product.karat === '22K' ? 'gold22k' : 'gold24k'];
    const metalPrice = boardRate * weight;
    const makingTotal = product.makingCharge * weight;
    const wastageTotal = (product.wastage / 100) * boardRate * weight;
    const subtotal = metalPrice + makingTotal + wastageTotal;
    const gstTotal = subtotal * 0.03;
    return {
      boardRate,
      metalPrice,
      makingTotal,
      wastageTotal,
      subtotal,
      gstTotal,
      total: Math.round(subtotal + gstTotal)
    };
  };

  const breakdown = calculateBreakdown();

  return (
    <div className="min-h-screen bg-maroon-900">
      <GoldRateTicker />
      <Navbar />

      <main className="pt-32 pb-24 px-4 md:px-8 max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-cream-muted mb-8">
          <Link to="/" className="hover:text-gold-bright transition-colors">Home</Link>
          <ChevronRight size={10} />
          <Link to="/shop" className="hover:text-gold-bright transition-colors">Shop</Link>
          <ChevronRight size={10} />
          <span className="text-gold-antique">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-maroon-800 border border-gold-antique/10 rounded-sm overflow-hidden relative group">
              <motion.img 
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={product.images[selectedImage]} 
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-gold-bright text-maroon-900 px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm">
                916 Hallmarked | {product.karat} Gold
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "aspect-square bg-maroon-800 border-2 transition-all overflow-hidden",
                    selectedImage === i ? "border-gold-bright" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <img src={img} alt={`${product.name} thumb ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="space-y-8">
            <header>
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="text-[10px] uppercase tracking-[0.4em] text-gold-antique font-bold">{product.category}</span>
                <span className="text-[10px] text-cream-muted opacity-50 uppercase tracking-widest">SKU: {product.sku}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-display text-cream-warm mb-4 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-4">
                <div className="text-3xl font-display font-bold text-gold-bright">
                  ₹{breakdown?.total.toLocaleString()}
                </div>
                <div className="text-[10px] text-cream-muted italic opacity-60 leading-tight">
                  Rate valid as of {rates?.lastUpdated}.<br />Recalculates every hour.
                </div>
              </div>
            </header>

            {/* Price Breakdown Accordion */}
            <div className="bg-maroon-800/50 border border-gold-antique/10 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[10px] uppercase tracking-widest font-bold text-gold-antique">Detailed Pricing</h3>
                <div className="flex items-center gap-3 bg-maroon-900 px-3 py-1 rounded-full border border-gold-antique/10">
                  <button onClick={() => setWeight(w => +(w - 0.1).toFixed(1))} className="text-gold-antique hover:text-gold-bright"><Minus size={12} /></button>
                  <span className="text-xs font-bold w-12 text-center">{weight}g</span>
                  <button onClick={() => setWeight(w => +(w + 0.1).toFixed(1))} className="text-gold-antique hover:text-gold-bright"><Plus size={12} /></button>
                </div>
              </div>
              
              <div className="space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-cream-muted">Board Rate ({product.karat})</span>
                  <span className="text-cream-warm font-bold">₹{breakdown?.boardRate.toLocaleString()}/g</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream-muted">Metal Value ({weight}g)</span>
                  <span className="text-cream-warm font-bold">₹{breakdown?.metalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream-muted">Making Charge</span>
                  <span className="text-cream-warm font-bold">₹{breakdown?.makingTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream-muted">Wastage ({product.wastage}%)</span>
                  <span className="text-cream-warm font-bold">₹{breakdown?.wastageTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gold-antique/10">
                  <span className="text-cream-muted">GST (3%)</span>
                  <span className="text-cream-warm font-bold">₹{breakdown?.gstTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button className="flex-1 bg-gold-deep text-maroon-900 py-4 font-bold uppercase tracking-[0.2em] text-xs hover:bg-gold-bright transition-all flex items-center justify-center gap-2 group">
                  <ShoppingBag size={18} className="group-hover:scale-110 transition-transform" /> Add to Cart
                </button>
                <button className="flex-1 bg-maroon-800 border-2 border-gold-antique text-gold-antique py-4 font-bold uppercase tracking-[0.2em] text-xs hover:bg-gold-antique hover:text-maroon-900 transition-all flex items-center justify-center gap-2 group">
                  <Zap size={18} className="group-hover:scale-110 transition-transform" /> Buy It Now
                </button>
              </div>
              
              <a 
                href={`https://wa.me/918190816000?text=Hi, I'm interested in ${product.name} from Rithinish Jewels.`}
                target="_blank"
                rel="noreferrer"
                className="w-full block text-center py-4 text-[10px] uppercase tracking-widest font-bold text-cream-muted border border-gold-antique/10 hover:border-gold-antique hover:text-gold-antique transition-all"
              >
                Questions? Chat with our experts on WhatsApp →
              </a>
            </div>

            {/* Badges/Trust */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-8 border-y border-gold-antique/10">
              {[
                { label: 'BIS Hallmark', sub: '916 Certified' },
                { label: 'Free Delivery', sub: 'Safe Shipping' },
                { label: '7-Day Return', sub: 'Easy Exchange' },
                { label: 'Secure Pay', sub: 'Razorpay' }
              ].map(item => (
                <div key={item.label} className="text-center">
                  <span className="text-gold-antique block text-[10px] font-bold uppercase tracking-widest mb-1">{item.label}</span>
                  <span className="text-[8px] text-cream-muted opacity-60 uppercase tracking-widest">{item.sub}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-widest font-bold text-gold-antique">Product Description</h3>
              <p className="text-sm text-cream-muted leading-relaxed">{product.description}</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-maroon-800 py-12 text-center text-[10px] uppercase tracking-widest text-cream-muted border-t border-gold-antique/10">
        © 2026 Rithinish Jewels Pvt. Ltd. | Coimbatore
      </footer>
    </div>
  );
}
