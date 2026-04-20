import { useState, useEffect } from 'react';
import { useGoldRates } from '../context/GoldRateContext';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  TrendingUp, 
  Users, 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  ExternalLink,
  Save,
  CheckCircle2,
  Calendar,
  MessageSquare,
  Clock,
  Phone
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { FEATURED_PRODUCTS } from '../constants';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { rates } = useGoldRates();

  const tabs = [
    { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard size={18} /> },
    { id: 'rates', label: 'Gold Rates', icon: <TrendingUp size={18} /> },
    { id: 'products', label: 'Products', icon: <Package size={18} /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingBag size={18} /> },
    { id: 'leads', label: 'Leads', icon: <Users size={18} /> },
    { id: 'appointments', label: 'Appointments', icon: <Calendar size={18} /> },
    { id: 'custom-orders', label: 'Custom Orders', icon: <MessageSquare size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-maroon-900 flex text-cream-warm">
      {/* Sidebar */}
      <aside className="w-64 bg-maroon-800 border-r border-gold-antique/20 flex flex-col">
        <div className="p-8 border-b border-gold-antique/10">
          <span className="text-xl font-display font-bold text-gold-bright tracking-widest uppercase">Admin Portal</span>
          <p className="text-[10px] text-cream-muted uppercase tracking-widest mt-1">Rithinish Jewels</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {tabs.map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all",
                activeTab === tab.id 
                  ? "bg-gold-antique text-maroon-900" 
                  : "text-cream-muted hover:text-cream-warm hover:bg-maroon-900/50"
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gold-antique/10">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-400/10 rounded-lg">
            Logout
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-10 bg-[radial-gradient(circle_at_top_right,_rgba(201,168,76,0.05),_transparent)]">
        {activeTab === 'dashboard' && <DashboardOverview />}
        {activeTab === 'rates' && <RateManagement rates={rates} />}
        {activeTab === 'products' && <ProductManagement />}
        {activeTab === 'orders' && <div className="text-center py-20 font-display text-4xl opacity-20">Orders Module Loading...</div>}
        {activeTab === 'leads' && <LeadsModule />}
        {activeTab === 'appointments' && <AppointmentsModule />}
        {activeTab === 'custom-orders' && <CustomOrdersModule />}
      </main>
    </div>
  );
}

function LeadsModule() {
  const [leads, setLeads] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'), limit(50));
    return onSnapshot(q, (s) => setLeads(s.docs.map(d => ({ id: d.id, ...d.data() }))));
  }, []);

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl text-cream-warm mb-2">Marketing Leads</h1>
        <p className="text-cream-muted text-sm uppercase tracking-widest">Captured from Offer Popups</p>
      </header>
      <div className="bg-maroon-800 border border-gold-antique/10 rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-maroon-900/50 text-[10px] uppercase tracking-widest text-gold-antique">
            <tr>
              <th className="p-6">Phone Number</th>
              <th className="p-6">Captured At</th>
              <th className="p-6">Source Page</th>
              <th className="p-6">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gold-antique/5">
            {leads.map(lead => (
              <tr key={lead.id} className="hover:bg-maroon-900/40 transition-colors">
                <td className="p-6 text-sm font-bold text-gold-bright">{lead.phone}</td>
                <td className="p-6 text-xs text-cream-muted">{lead.createdAt?.toDate().toLocaleString()}</td>
                <td className="p-6 text-xs text-cream-muted">{lead.source}</td>
                <td className="p-6 group">
                  <a href={`https://wa.me/${lead.phone}`} target="_blank" className="text-gold-antique hover:text-gold-bright"><MessageSquare size={16} /></a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AppointmentsModule() {
  const [apps, setApps] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'appointments'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (s) => setApps(s.docs.map(d => ({ id: d.id, ...d.data() }))));
  }, []);

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl text-cream-warm mb-2">Appointments</h1>
        <p className="text-cream-muted text-sm uppercase tracking-widest">Showroom Visits & Video Calls</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps.map(app => (
          <div key={app.id} className="bg-maroon-800 border border-gold-antique/10 p-6 rounded-2xl relative overflow-hidden">
            <div className={`absolute top-0 right-0 px-3 py-1 text-[8px] font-bold uppercase tracking-widest rounded-bl-lg ${
              app.type === 'video' ? 'bg-blue-500/20 text-blue-400' : 'bg-gold-antique/20 text-gold-antique'
            }`}>
              {app.type}
            </div>
            <h3 className="text-lg font-bold text-cream-warm mb-1">{app.name}</h3>
            <p className="text-xs text-gold-bright mb-4 flex items-center gap-2"><Phone size={12} /> {app.phone}</p>
            <div className="space-y-2 text-xs text-cream-muted border-t border-gold-antique/5 pt-4">
              <div className="flex justify-between"><span>Date</span><span className="text-cream-warm">{app.date}</span></div>
              <div className="flex justify-between"><span>Time</span><span className="text-cream-warm">{app.time}</span></div>
              <div className="flex justify-between"><span>Purpose</span><span className="text-cream-warm">{app.purpose}</span></div>
            </div>
            <div className="mt-6 flex gap-2">
              <button className="flex-1 bg-green-500/10 text-green-400 border border-green-500/20 py-2 rounded text-[10px] font-bold uppercase tracking-widest">Confirm</button>
              <button className="flex-1 bg-red-400/10 text-red-400 border border-red-400/20 py-2 rounded text-[10px] font-bold uppercase tracking-widest">Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CustomOrdersModule() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'customOrders'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (s) => setOrders(s.docs.map(d => ({ id: d.id, ...d.data() }))));
  }, []);

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl text-cream-warm mb-2">Custom Design Requests</h1>
        <p className="text-cream-muted text-sm uppercase tracking-widest">Bespoke Jewellery Enquiries</p>
      </header>
      <div className="space-y-6">
        {orders.map(order => (
          <div key={order.id} className="bg-maroon-800 border border-gold-antique/10 p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-start">
             <div className="md:w-1/3">
                <span className="text-[10px] uppercase tracking-widest text-gold-antique font-bold mb-2 block">{order.type} • {order.metal}</span>
                <h3 className="text-xl font-bold text-cream-warm mb-2">{order.customerName}</h3>
                <p className="text-xs text-cream-muted leading-relaxed italic">"{order.description}"</p>
             </div>
             <div className="md:w-1/3 space-y-4">
                <div className="bg-maroon-900 border border-gold-antique/5 p-4 rounded-xl">
                   <p className="text-[10px] uppercase text-cream-muted mb-1 font-bold">Contact</p>
                   <p className="text-gold-bright font-bold">{order.phone}</p>
                </div>
                <div className="bg-maroon-900 border border-gold-antique/5 p-4 rounded-xl">
                   <p className="text-[10px] uppercase text-cream-muted mb-1 font-bold">Received On</p>
                   <p className="text-cream-warm font-medium">{order.createdAt?.toDate().toLocaleDateString()}</p>
                </div>
             </div>
             <div className="md:w-1/3 space-y-3">
                <button className="w-full btn-gold py-3 text-[10px]">Create Quotation</button>
                <a href={`https://wa.me/${order.phone}`} target="_blank" className="w-full block text-center border border-gold-antique/20 hover:border-gold-antique py-3 rounded text-[10px] font-bold uppercase tracking-widest transition-all">Chat on WhatsApp</a>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardOverview() {
  const [stats, setStats] = useState({
    leads: 0,
    appointments: 0,
    customOrders: 0
  });

  useEffect(() => {
    onSnapshot(collection(db, 'leads'), s => setStats(prev => ({ ...prev, leads: s.size })));
    onSnapshot(collection(db, 'appointments'), s => setStats(prev => ({ ...prev, appointments: s.size })));
    onSnapshot(collection(db, 'customOrders'), s => setStats(prev => ({ ...prev, customOrders: s.size })));
  }, []);

  const statCards = [
    { label: "Total Revenue", value: "₹4,12,050", trend: "+12%", icon: <TrendingUp className="text-green-400" /> },
    { label: "New Leads", value: stats.leads.toString(), trend: "Firestore", icon: <Users className="text-blue-400" /> },
    { label: "Appointments", value: stats.appointments.toString(), trend: "Active", icon: <Calendar className="text-gold-bright" /> },
    { label: "Custom Designs", value: stats.customOrders.toString(), trend: "Pending", icon: <Package className="text-cream-warm" /> },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl text-cream-warm mb-2">Welcome Back, Owner</h1>
        <p className="text-cream-muted text-sm uppercase tracking-widest">System Overview and Vital Stats</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map(stat => (
          <div key={stat.label} className="bg-maroon-800 border border-gold-antique/10 p-6 rounded-2xl shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-maroon-900/50 p-2 rounded-lg border border-gold-antique/5">
                {stat.icon}
              </div>
              <span className="text-[10px] font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">{stat.trend}</span>
            </div>
            <h3 className="text-3xl font-bold text-cream-warm mb-1">{stat.value}</h3>
            <p className="text-[10px] uppercase tracking-widest text-cream-muted font-bold">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-maroon-800 border border-gold-antique/10 rounded-2xl p-8">
        <h3 className="text-xl font-display mb-6">Recent Sales Activity</h3>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center justify-between py-4 border-b border-gold-antique/5 last:border-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-antique/20 flex items-center justify-center font-bold text-gold-bright">C</div>
                <div>
                  <h4 className="text-sm font-bold">Customer #{1024 + i}</h4>
                  <p className="text-xs text-cream-muted tracking-wide">Navarathna Choker • 22K Gold</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-gold-bright">₹2,84,000</span>
                <p className="text-[10px] text-green-400 font-bold uppercase tracking-widest">Paid</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RateManagement({ rates }: { rates: any }) {
  return (
    <div className="space-y-10 max-w-4xl">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl text-cream-warm mb-2">Live Board Rates</h1>
          <p className="text-cream-muted text-sm uppercase tracking-widest">Coimbatore Jewellery Association Integration</p>
        </div>
        <button className="btn-gold flex items-center gap-2 text-xs">
          <Save size={16} /> Save Changes
        </button>
      </header>

      <div className="bg-blue-900/20 border border-blue-500/20 p-6 rounded-xl flex items-start gap-4">
        <div className="text-blue-400 mt-1"><CheckCircle2 size={20} /></div>
        <div>
          <h4 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-1">Auto-fetch Active</h4>
          <p className="text-xs text-blue-300/70">System is currently fetching rates from coimbatorejewellery.org every 60 minutes. Manual overrides will bypass auto-fetch for 24 hours.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {['24K', '22K', '18K', '916 Purity'].map(label => (
          <div key={label} className="bg-maroon-800 border border-gold-antique/10 p-8 rounded-2xl space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-display text-gold-bright">{label} Gold</h3>
              <span className="text-[10px] text-cream-muted uppercase font-bold">Base Rate</span>
            </div>
            
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-antique font-bold">₹</span>
              <input 
                type="number" 
                defaultValue={label === '24K' ? 7350 : 6850}
                className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg py-4 pl-10 pr-4 text-2xl font-bold text-cream-warm"
              />
            </div>

            <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest text-cream-muted">
              <span>Last fetched: {rates?.lastUpdated}</span>
              <button className="text-gold-antique hover:text-gold-bright flex items-center gap-1 transition-colors">
                <ExternalLink size={12} /> View Source
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-maroon-800 border border-gold-antique/10 p-8 rounded-2xl">
        <h3 className="text-xl font-display mb-8">Global Percentage Modifiers</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <label className="text-[10px] uppercase font-bold tracking-wider text-gold-antique">Standard Wastage (%)</label>
            <input type="number" defaultValue={12} className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg p-4 text-xl font-bold" />
          </div>
          <div className="space-y-4">
            <label className="text-[10px] uppercase font-bold tracking-wider text-gold-antique">GST (fixed %)</label>
            <input type="number" defaultValue={3} className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg p-4 text-xl font-bold" />
          </div>
          <div className="space-y-4">
            <label className="text-[10px] uppercase font-bold tracking-wider text-gold-antique">Making Flat (₹)</label>
            <input type="number" defaultValue={450} className="w-full bg-maroon-900 border border-gold-antique/20 rounded-lg p-4 text-xl font-bold" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductManagement() {
  return (
    <div className="space-y-10">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl text-cream-warm mb-2">Inventory Control</h1>
          <p className="text-cream-muted text-sm uppercase tracking-widest">Manage Catalog and Visibility</p>
        </div>
        <button className="btn-gold flex items-center gap-2 text-xs">
          <Plus size={16} /> Add Product
        </button>
      </header>

      <div className="bg-maroon-800 border border-gold-antique/10 rounded-2xl overflow-hidden shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-maroon-900/50">
            <tr>
              <th className="p-6 text-[10px] uppercase tracking-widest text-gold-antique font-bold">Image</th>
              <th className="p-6 text-[10px] uppercase tracking-widest text-gold-antique font-bold">Product Name</th>
              <th className="p-6 text-[10px] uppercase tracking-widest text-gold-antique font-bold">Category</th>
              <th className="p-6 text-[10px] uppercase tracking-widest text-gold-antique font-bold">Weight</th>
              <th className="p-6 text-[10px] uppercase tracking-widest text-gold-antique font-bold">Status</th>
              <th className="p-6 text-[10px] uppercase tracking-widest text-gold-antique font-bold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gold-antique/5">
            {FEATURED_PRODUCTS.map(p => (
              <tr key={p.id} className="hover:bg-maroon-900/40 transition-colors">
                <td className="p-6">
                  <div className="w-12 h-12 rounded bg-maroon-900 border border-gold-antique/10 overflow-hidden">
                    <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                  </div>
                </td>
                <td className="p-6">
                  <span className="text-sm font-bold block">{p.name}</span>
                  <span className="text-[10px] text-cream-muted tracking-widest uppercase">SKU: {p.sku}</span>
                </td>
                <td className="p-6">
                  <span className="text-xs uppercase tracking-widest px-2 py-1 bg-maroon-900 rounded border border-gold-antique/5">{p.category}</span>
                </td>
                <td className="p-6 text-sm font-mono text-gold-bright">{p.weight}g</td>
                <td className="p-6">
                  <span className={cn(
                    "text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded inline-block",
                    p.stockStatus === 'In Stock' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-gold-antique/10 text-gold-antique border border-gold-antique/20'
                  )}>
                    {p.stockStatus}
                  </span>
                </td>
                <td className="p-6">
                  <div className="flex items-center gap-3">
                    <button className="text-cream-muted hover:text-gold-bright transition-colors"><Edit size={16} /></button>
                    <button className="text-cream-muted hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
