import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Collections', path: '/collections' },
    { name: 'Offers', path: '/offers' },
    { name: 'Certifications', path: '/certifications' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-[40px] left-0 w-full z-40 transition-all duration-500 border-b",
        isScrolled 
          ? "bg-maroon/95 backdrop-blur-md py-3 border-dark-accent" 
          : "bg-maroon py-6 border-dark-accent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-10 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-gold"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>

        {/* Logo */}
        <Link to="/" className="text-xl md:text-2xl font-serif font-bold tracking-tighter text-cream group">
          RITHINISH <span className="text-gold">JEWELS</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.slice(0, 5).map((link) => (
            <Link 
              key={link.path}
              to={link.path}
              className={cn(
                "text-[11px] uppercase tracking-[0.2em] font-medium transition-colors hover:text-gold",
                location.pathname === link.path ? "text-gold border-b border-gold" : "text-cream"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center gap-5">
          <Link to="/wishlist" className="text-cream hover:text-gold transition-colors relative">
            <Heart size={18} />
            <span className="absolute -top-1.5 -right-1.5 bg-gold text-maroon text-[7px] font-bold w-3 h-3 rounded-full flex items-center justify-center">0</span>
          </Link>
          <Link to="/cart" className="text-cream hover:text-gold transition-colors relative">
            <ShoppingBag size={18} />
            <span className="absolute -top-1.5 -right-1.5 bg-gold text-maroon text-[7px] font-bold w-3 h-3 rounded-full flex items-center justify-center">2</span>
          </Link>
          <Link 
            to="/account" 
            className="hidden sm:block px-4 py-1.5 border border-gold text-[10px] tracking-[0.2em] uppercase font-bold text-cream hover:bg-gold hover:text-maroon transition-all"
          >
            Account
          </Link>
        </div>
      </div>

      {/* Mobile Menu Slide-over */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-maroon-900/80 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-[320px] bg-maroon-800 z-[70] shadow-2xl p-8"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="text-xl font-display font-bold text-gold-bright tracking-widest">MENU</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gold-antique"
                >
                  <X size={28} />
                </button>
              </div>
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link 
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-display tracking-widest text-cream-warm hover:text-gold-bright"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
