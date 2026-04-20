import Navbar from '../components/common/Navbar';
import GoldRateTicker from '../components/home/GoldRateTicker';
import { Calendar as CalendarIcon, Clock, Store, Video, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function BookAppointment() {
  const [step, setStep] = useState(1);
  const [type, setType] = useState<'in-store' | 'video' | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    time: '10:00 AM',
    name: '',
    phone: '',
    purpose: 'Bridal Shopping'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, 'appointments'), {
        ...formData,
        type,
        status: 'Requested',
        createdAt: serverTimestamp(),
        dateTime: `${formData.date}T${formData.time}`
      });
      setStep(3);
    } catch (err) {
      console.error("Appointment booking failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-maroon-900">
      <GoldRateTicker />
      <Navbar />
      
      <main className="pt-32 pb-24 px-4 md:px-8 max-w-4xl mx-auto">
        <header className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold-antique font-bold block mb-2">Personal Consultation</span>
          <h1 className="text-4xl md:text-6xl text-cream-warm mb-4 italic font-display">Book Your Session</h1>
          <p className="text-cream-muted max-w-xl mx-auto text-sm leading-relaxed">Visit our Coimbatore showroom or consult our experts via high-definition video call from anywhere in the world.</p>
        </header>

        {step === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <button 
              onClick={() => { setType('in-store'); setStep(2); }}
              className="bg-maroon-800 border border-gold-antique/20 p-10 rounded-2xl text-center group hover:border-gold-bright transition-all"
            >
              <div className="w-16 h-16 bg-gold-antique/10 text-gold-bright rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Store size={32} />
              </div>
              <h3 className="text-2xl text-cream-warm mb-2 font-display">In-Store Visit</h3>
              <p className="text-cream-muted text-sm mb-8">Visit our luxury showroom in the heart of Coimbatore.</p>
              <span className="text-[10px] uppercase font-bold text-gold-antique tracking-widest flex items-center justify-center gap-2">Select Store Visit <ChevronRight size={14} /></span>
            </button>

            <button 
              onClick={() => { setType('video'); setStep(2); }}
              className="bg-maroon-800 border border-gold-antique/20 p-10 rounded-2xl text-center group hover:border-gold-bright transition-all"
            >
              <div className="w-16 h-16 bg-gold-antique/10 text-gold-bright rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Video size={32} />
              </div>
              <h3 className="text-2xl text-cream-warm mb-2 font-display">Video Consultation</h3>
              <p className="text-cream-muted text-sm mb-8">Consult with our experts from the comfort of your home.</p>
              <span className="text-[10px] uppercase font-bold text-gold-antique tracking-widest flex items-center justify-center gap-2">Select Video Call <ChevronRight size={14} /></span>
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="bg-maroon-800 border border-gold-antique/20 p-8 md:p-12 rounded-2xl shadow-2xl">
            <header className="flex items-center justify-between mb-10 pb-6 border-b border-gold-antique/10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gold-antique/10 text-gold-bright rounded-full flex items-center justify-center">
                  {type === 'in-store' ? <Store size={20} /> : <Video size={20} />}
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-gold-bright">{type === 'in-store' ? 'In-Store Visit' : 'Video Consultation'}</h4>
                  <p className="text-[10px] text-cream-muted uppercase font-bold tracking-widest">Step 2: Details & Schedule</p>
                </div>
              </div>
              <button 
                onClick={() => setStep(1)}
                className="text-[10px] uppercase tracking-widest text-cream-muted hover:text-gold-bright transition-colors"
              >
                Change Type
              </button>
            </header>

            <form onSubmit={handleSubmit} className="space-y-8">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gold-antique">Preferred Date</label>
                  <input 
                    required 
                    type="date" 
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg p-4 text-cream-warm focus:border-gold-antique outline-none disabled:opacity-50" 
                    disabled={loading}
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gold-antique">Preferred Time</label>
                  <select 
                    value={formData.time}
                    onChange={e => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg p-4 text-cream-warm focus:border-gold-antique outline-none disabled:opacity-50"
                    disabled={loading}
                  >
                    <option>10:00 AM</option>
                    <option>11:30 AM</option>
                    <option>02:00 PM</option>
                    <option>04:30 PM</option>
                  </select>
                </div>
              </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gold-antique">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg p-4 text-cream-warm focus:border-gold-antique outline-none disabled:opacity-50" 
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
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gold-antique">Purpose of Visit</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {['Bridal Shopping', 'Gift Advice', 'Custom Order', 'Gold Deposit', 'Browse Collection'].map(p => (
                    <button 
                      key={p} 
                      type="button" 
                      onClick={() => setFormData({ ...formData, purpose: p })}
                      disabled={loading}
                      className={cn(
                        "py-3 border text-[10px] uppercase tracking-widest font-bold transition-all rounded-lg",
                        formData.purpose === p 
                          ? "bg-gold-antique text-maroon-900 border-gold-antique" 
                          : "bg-maroon-900/50 border-gold-antique/10 text-cream-muted hover:border-gold-antique"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                disabled={loading}
                className="w-full btn-gold py-5 flex items-center justify-center gap-2 text-sm uppercase tracking-widest disabled:opacity-50"
              >
                {loading ? 'Confirming...' : 'Confirm Appointment Request'} 
                {!loading && <CheckCircle2 size={18} />}
              </button>
            </form>
          </div>
        )}

        {step === 3 && (
          <div className="bg-maroon-800 border border-gold-antique/30 p-12 rounded-2xl text-center max-w-lg mx-auto shadow-2xl">
            <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-3xl font-display text-cream-warm mb-4 italic">Appointment Requested!</h2>
            <p className="text-cream-muted text-sm mb-8 leading-relaxed">Vanakkam! We've received your request. Our showroom manager will confirm your slot via WhatsApp shortly.</p>
            <Link to="/" className="btn-gold block w-full text-xs uppercase tracking-widest">Return to Home</Link>
          </div>
        )}
      </main>

      <footer className="bg-maroon-800 py-12 text-center text-[10px] uppercase tracking-widest text-cream-muted border-t border-gold-antique/10">
        © 2026 Rithinish Jewels Pvt. Ltd. | Coimbatore
      </footer>
    </div>
  );
}
