import Navbar from '../components/common/Navbar';
import GoldRateTicker from '../components/home/GoldRateTicker';
import { Upload, Send, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function CustomOrder() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    type: 'Ring',
    metal: '22K Gold (916)',
    description: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, 'customOrders'), {
        customerName: formData.name,
        phone: formData.phone,
        type: formData.type,
        metal: formData.metal,
        description: formData.description,
        status: 'New',
        createdAt: serverTimestamp()
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Custom order submission failed:", err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-maroon-900 flex items-center justify-center p-4">
        <div className="bg-maroon-800 border border-gold-antique/30 p-12 rounded-2xl text-center max-w-lg w-full">
           <div className="w-20 h-20 bg-gold-antique/10 text-gold-bright rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles size={40} />
          </div>
          <h2 className="text-3xl font-display text-cream-warm mb-4 italic">Design Request Received!</h2>
          <p className="text-cream-muted mb-8 text-sm">Vanakkam! We've received your custom jewellery request. Our master designers will review your design and contact you within 24 hours.</p>
          <button onClick={() => setSubmitted(false)} className="btn-gold w-full text-xs uppercase tracking-widest">Send Another Request</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-maroon-900">
      <GoldRateTicker />
      <Navbar />
      
      <main className="pt-32 pb-24 px-4 md:px-8 max-w-4xl mx-auto">
        <header className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold-antique font-bold font-body block mb-2">Bespoke Jewellery</span>
          <h1 className="text-4xl md:text-6xl text-cream-warm mb-4 italic font-display">Design Your Dream</h1>
          <p className="text-cream-muted max-w-xl mx-auto text-sm leading-relaxed">From a sketch to a masterpiece. Share your vision with us and let our Coimbatore craftsmen bring it to life in pure gold.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8 bg-maroon-800 border border-gold-antique/10 p-8 md:p-12 rounded-2xl shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gold-antique">Full Name</label>
              <input 
                required 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg p-4 text-cream-warm focus:border-gold-antique outline-none disabled:opacity-50" 
                placeholder="Enter your name" 
                disabled={loading}
              />
            </div>
            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gold-antique">WhatsApp Number</label>
              <input 
                required 
                type="tel" 
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg p-4 text-cream-warm focus:border-gold-antique outline-none disabled:opacity-50" 
                placeholder="+91" 
                disabled={loading}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gold-antique">Jewellery Type</label>
              <select 
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value })}
                className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg p-4 text-cream-warm focus:border-gold-antique outline-none disabled:opacity-50"
                disabled={loading}
              >
                <option>Ring</option>
                <option>Necklace</option>
                <option>Earring</option>
                <option>Bangle</option>
                <option>Others</option>
              </select>
            </div>
            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gold-antique">Preferred Metal</label>
              <select 
                value={formData.metal}
                onChange={e => setFormData({ ...formData, metal: e.target.value })}
                className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg p-4 text-cream-warm focus:border-gold-antique outline-none disabled:opacity-50"
                disabled={loading}
              >
                <option>22K Gold (916)</option>
                <option>18K Gold (750)</option>
                <option>24K Gold</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-widest font-bold text-gold-antique">Design Description</label>
            <textarea 
              required 
              rows={4} 
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg p-4 text-cream-warm focus:border-gold-antique outline-none disabled:opacity-50" 
              placeholder="Describe your design, inspirations, or any special requests..."
              disabled={loading}
            ></textarea>
          </div>

          {/* Reference image upload would need Firebase Storage (Phase 2) */}
          <div className="space-y-4 opacity-50 cursor-not-allowed">
            <label className="text-[10px] uppercase tracking-widest font-bold text-gold-antique">Reference Image (Phase 2)</label>
            <div className="border-2 border-dashed border-gold-antique/20 rounded-xl p-10 text-center transition-colors">
              <Upload className="mx-auto mb-4 text-cream-muted" size={32} />
              <p className="text-sm text-cream-muted">Reference image upload coming to online store soon.</p>
            </div>
          </div>

          <button 
            disabled={loading}
            className="w-full btn-gold py-5 flex items-center justify-center gap-2 text-sm uppercase tracking-widest group disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit Design Request'} 
            {!loading && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
          </button>
        </form>
      </main>

      <footer className="bg-maroon-800 py-12 text-center text-[10px] uppercase tracking-widest text-cream-muted border-t border-gold-antique/10">
        © 2026 Rithinish Jewels Pvt. Ltd. | Coimbatore
      </footer>
    </div>
  );
}
