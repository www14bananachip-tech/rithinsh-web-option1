import { motion } from 'motion/react';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../../types';
import { useGoldRates } from '../../context/GoldRateContext';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { rates } = useGoldRates();
  
  const calculatePrice = () => {
    if (!rates) return 0;
    const boardRate = rates[product.karat === '18K' ? 'gold18k' : product.karat === '22K' ? 'gold22k' : 'gold24k'];
    const metalPrice = boardRate * product.weight;
    const makingTotal = product.makingCharge * product.weight;
    const wastageTotal = (product.wastage / 100) * boardRate * product.weight;
    const subtotal = metalPrice + makingTotal + wastageTotal;
    return Math.round(subtotal * 1.03); // Total with 3% GST
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-surface border border-dark-accent rounded-sm overflow-hidden flex flex-col h-full hover:border-gold transition-all duration-700"
    >
      {/* Image Container */}
      <Link to={`/product/${product.slug}`} className="relative aspect-[4/5] overflow-hidden block bg-maroon">
        <motion.img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="bg-gold text-maroon text-[7px] font-bold px-2 py-1 uppercase tracking-widest rounded-sm">
            {product.purity} | {product.karat}
          </span>
        </div>

        {/* Wishlist */}
        <button className="absolute top-4 right-4 text-cream/40 hover:text-gold transition-all">
          <Heart size={16} />
        </button>
      </Link>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <span className="text-[8px] uppercase tracking-[0.3em] text-cream-muted font-bold mb-1">{product.category}</span>
        <Link to={`/product/${product.slug}`} className="text-xl font-serif text-cream italic hover:text-gold transition-colors line-clamp-1 mb-4">
          {product.name}
        </Link>
        
        <div className="mt-auto flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-[7px] text-cream-muted/50 uppercase tracking-widest font-bold mb-1">Est. Price</span>
            <span className="text-2xl font-serif text-gold">
              ₹{calculatePrice().toLocaleString()}
            </span>
          </div>
          <div className="text-[9px] text-cream-muted/40 font-bold tracking-widest">
            {product.weight}G
          </div>
        </div>

        <button className="w-full border border-gold text-gold py-3 text-[9px] font-bold uppercase tracking-[0.2em] mt-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-gold hover:text-maroon">
          View Details
        </button>
      </div>
    </motion.div>
  );
}
