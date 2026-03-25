/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Menu, 
  Plus, 
  Calendar as CalendarIcon, 
  History as HistoryIcon, 
  User, 
  Flame, 
  Star, 
  Cake, 
  ArrowLeft, 
  Heart, 
  Store, 
  Euro, 
  Quote, 
  Send,
  ChevronRight,
  Camera
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type View = 'home' | 'detail' | 'add' | 'history' | 'profile';

interface Treat {
  id: string;
  name: string;
  description: string;
  calories: number;
  rating: number;
  sweetness: number; // 0-100
  place: string;
  price: string;
  tastingNotes: string;
  image: string;
  date: string;
  isSignature?: boolean;
}

// --- Sample Data ---

const SAMPLE_TREATS: Treat[] = [
  {
    id: '1',
    name: 'Lavender & Honey Macaron',
    description: 'Light as air with a floral whisper.',
    calories: 140,
    rating: 4.8,
    sweetness: 45,
    place: 'Le Petit Four, Paris',
    price: '€3.50',
    tastingNotes: 'A delicate balance of floral lavender and sweet honey. The shell is perfectly crisp.',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800',
    date: '2026-09-14'
  },
  {
    id: '2',
    name: 'Raspberry Macaron',
    description: 'A masterpiece of pastry engineering.',
    calories: 160,
    rating: 4.5,
    sweetness: 65,
    place: "L'Artisan Boulangerie, Paris",
    price: '€4.50 (Premium Choice)',
    tastingNotes: 'The shell has the perfect shatter-crisp exterior that melts into a chewy, almond-rich center. The raspberry ganache is bright and slightly tart, cutting through the sweetness with sophisticated precision.',
    image: 'https://images.unsplash.com/photo-1569864358642-9d16197022c9?auto=format&fit=crop&q=80&w=800',
    date: '2026-09-13',
    isSignature: true
  }
];

// --- Components ---

const BottomNav = ({ activeView, setView }: { activeView: View, setView: (v: View) => void }) => {
  const navItems: { id: View; icon: any; label: string }[] = [
    { id: 'home', icon: CalendarIcon, label: 'Home' },
    { id: 'add', icon: Plus, label: 'Add' },
    { id: 'history', icon: HistoryIcon, label: 'History' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-24 bg-surface/80 backdrop-blur-xl z-50 rounded-t-[3rem] cocoa-shadow flex items-center justify-around px-6 pb-4">
      {navItems.map((item) => {
        const isActive = activeView === item.id;
        const Icon = item.icon;
        
        if (item.id === 'add') {
          return (
            <button
              key={item.id}
              onClick={() => setView('add')}
              className="w-14 h-14 rounded-full signature-cta text-white flex items-center justify-center shadow-lg -translate-y-4 active:scale-90 transition-transform"
            >
              <Plus size={32} />
            </button>
          );
        }

        return (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex flex-col items-center gap-1 transition-all ${isActive ? 'text-primary scale-110' : 'text-secondary opacity-60'}`}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

const Header = ({ title, onBack, showProfile = true }: { title: string, onBack?: () => void, showProfile?: boolean }) => (
  <header className="fixed top-0 left-0 right-0 h-20 glass z-40 flex items-center justify-between px-6 rounded-b-[2rem] cocoa-shadow">
    <div className="flex items-center gap-4">
      {onBack ? (
        <button onClick={onBack} className="p-2 rounded-full hover:bg-surface-container transition-colors">
          <ArrowLeft size={24} className="text-secondary" />
        </button>
      ) : (
        <button className="p-2 rounded-full hover:bg-surface-container transition-colors">
          <Menu size={24} className="text-secondary" />
        </button>
      )}
      <h1 className="text-xl font-extrabold text-primary tracking-tight">{title}</h1>
    </div>
    {showProfile && (
      <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden border-2 border-primary/10">
        <img 
          src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200" 
          alt="Profile" 
          className="w-full h-full object-cover"
        />
      </div>
    )}
  </header>
);

// --- Views ---

const HomeView = ({ onSelectTreat, key }: { onSelectTreat: (t: Treat) => void, key?: React.Key }) => {
  const treatOfTheDay = SAMPLE_TREATS[0];
  const days = [
    { day: 'FRI', date: 11, hasLogged: true, img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=100' },
    { day: 'SAT', date: 12, hasLogged: true, img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=100' },
    { day: 'SUN', date: 13, hasLogged: true, img: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=100' },
    { day: 'MON', date: 14, isCurrent: true }
  ];

  return (
    <motion.div 
      key={key}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-24 pb-32 px-6 space-y-8"
    >
      <div className="space-y-1">
        <p className="text-xs font-bold text-secondary uppercase tracking-widest opacity-60">Bonjour, Camille</p>
        <h2 className="text-4xl font-black text-on-surface tracking-tighter leading-none">
          Sweetest <br />
          <span className="text-primary italic">Moments</span>
        </h2>
      </div>

      {/* Treat of the Day */}
      <section 
        onClick={() => onSelectTreat(treatOfTheDay)}
        className="bg-surface-container-lowest p-6 rounded-[2.5rem] cocoa-shadow flex gap-6 items-center cursor-pointer active:scale-[0.98] transition-transform"
      >
        <div className="relative w-32 h-32 rounded-3xl overflow-hidden shrink-0">
          <img src={treatOfTheDay.image} alt={treatOfTheDay.name} className="w-full h-full object-cover" />
          <div className="absolute top-2 left-2 bg-tertiary-container text-on-tertiary-container text-[8px] font-black uppercase px-2 py-1 rounded-full">
            Treat of the Day
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold leading-tight">{treatOfTheDay.name}</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">{treatOfTheDay.description}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-primary font-black text-xl">{treatOfTheDay.calories}</span>
            <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Kcal</span>
          </div>
        </div>
      </section>

      {/* Calendar */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-black tracking-tight">September</h3>
          <button className="text-primary text-xs font-bold flex items-center gap-1">
            View All <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex justify-between">
          {days.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className={`w-16 h-24 rounded-full flex flex-col items-center justify-center gap-2 transition-all ${d.isCurrent ? 'bg-primary-container border-2 border-primary' : 'bg-surface-container'}`}>
                <span className={`text-[10px] font-bold ${d.isCurrent ? 'text-on-primary-container' : 'text-secondary opacity-60'}`}>{d.day}</span>
                {d.hasLogged ? (
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
                    <img src={d.img} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
                    <Plus size={20} />
                  </div>
                )}
                <span className={`text-sm font-black ${d.isCurrent ? 'text-on-primary-container' : 'text-on-surface'}`}>{d.date}</span>
              </div>
            </div>
          )).reverse()}
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-secondary-container p-6 rounded-[2rem] flex flex-col justify-between h-44">
          <Flame size={24} className="text-primary" />
          <div className="space-y-1">
            <span className="text-4xl font-black text-on-surface leading-none">12</span>
            <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Day Streak</p>
          </div>
        </div>
        <div className="space-y-4">
          <div className="bg-tertiary-container/20 p-4 rounded-[2rem] flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-tertiary shadow-sm">
              <Star size={20} fill="currentColor" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Top Pick</p>
              <p className="text-sm font-bold">Éclair</p>
            </div>
          </div>
          <div className="bg-surface-container p-4 rounded-[2rem] flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
              <Cake size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Logged</p>
              <p className="text-sm font-bold">148 treats</p>
            </div>
          </div>
        </div>
      </section>

      <p className="text-center text-secondary italic opacity-60 text-sm py-4">
        "A balanced diet is a cookie in each hand."
      </p>
    </motion.div>
  );
};

const DetailView = ({ treat, onBack, key }: { treat: Treat, onBack: () => void, key?: React.Key }) => {
  return (
    <motion.div 
      key={key}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="pt-24 pb-32 px-6 space-y-8"
    >
      <div className="relative rounded-[3rem] overflow-hidden aspect-square cocoa-shadow">
        <img src={treat.image} alt={treat.name} className="w-full h-full object-cover" />
        <div className="absolute bottom-6 left-6 right-6 glass p-6 rounded-3xl flex justify-between items-center">
          <div>
            <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Signature Treat</p>
            <h2 className="text-2xl font-black leading-tight">{treat.name}</h2>
          </div>
          <button className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg active:scale-90 transition-transform">
            <Heart size={24} fill="currentColor" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface-container p-6 rounded-[2rem] space-y-2">
          <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Overall Rating</p>
          <div className="flex gap-1 text-primary">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill={i < Math.floor(treat.rating) ? 'currentColor' : 'none'} />
            ))}
          </div>
          <p className="text-2xl font-black">{treat.rating}<span className="text-sm text-secondary opacity-40">/5</span></p>
        </div>
        <div className="bg-secondary-container p-6 rounded-[2rem] space-y-2">
          <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Sweetness</p>
          <div className="h-2 bg-white/50 rounded-full overflow-hidden">
            <div className="h-full bg-primary" style={{ width: `${treat.sweetness}%` }} />
          </div>
          <p className="text-sm font-bold">Sublime Balance</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-surface-container-low p-4 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
            <Store size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Place Bought</p>
            <p className="font-bold">{treat.place}</p>
          </div>
        </div>
        <div className="bg-surface-container-low p-4 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
            <Euro size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Price Point</p>
            <p className="font-bold">{treat.price}</p>
          </div>
        </div>
      </div>

      <div className="bg-surface-container-highest p-8 rounded-[2.5rem] relative">
        <Quote size={48} className="absolute top-4 right-4 text-white opacity-20" />
        <div className="flex items-center gap-2 mb-4">
          <HistoryIcon size={18} className="text-primary" />
          <h3 className="text-sm font-black uppercase tracking-widest">Tasting Notes</h3>
        </div>
        <p className="text-on-surface-variant italic leading-relaxed">
          "{treat.tastingNotes}"
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest ml-2">Flavor Profile</h3>
        <div className="flex justify-between px-4">
          {['Tart', 'Nutty', 'Floral', 'Berry'].map(flavor => (
            <span key={flavor} className="text-[10px] font-bold text-secondary uppercase tracking-widest opacity-60">{flavor}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const AddView = ({ onBack, key }: { onBack: () => void, key?: React.Key }) => {
  const [rating, setRating] = useState(0);
  const [sweetness, setSweetness] = useState(50);

  return (
    <motion.div 
      key={key}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="pt-24 pb-32 px-6 space-y-8"
    >
      <div className="space-y-1">
        <h2 className="text-4xl font-black text-on-surface tracking-tighter">Add a New Treat</h2>
        <p className="text-sm text-on-surface-variant font-medium">Capture the magic of your latest discovery.</p>
      </div>

      <div className="w-full aspect-[4/3] bg-surface-container rounded-[2rem] border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-surface-container-highest transition-colors group">
        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
          <Plus size={32} />
        </div>
        <p className="text-sm font-bold text-on-surface-variant">Upload a Photo of your Treat</p>
      </div>

      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-secondary ml-2">Dessert Name</label>
          <input 
            type="text" 
            placeholder="What did you enjoy today?"
            className="w-full h-16 px-6 bg-surface-container-lowest rounded-full border-none cocoa-shadow focus:ring-2 focus:ring-primary text-on-surface placeholder:text-outline-variant font-medium"
          />
        </div>

        <div className="bg-surface-container-low p-6 rounded-[2rem] space-y-4">
          <label className="text-[10px] font-black uppercase tracking-widest text-secondary">Overall Rating</label>
          <div className="flex gap-2 text-tertiary">
            {[1, 2, 3, 4, 5].map((s) => (
              <button key={s} onClick={() => setRating(s)} className="active:scale-90 transition-transform">
                <Star size={32} fill={s <= rating ? 'currentColor' : 'none'} strokeWidth={1.5} />
              </button>
            ))}
          </div>
        </div>

        <div className="bg-surface-container p-6 rounded-[2rem] space-y-6">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-black uppercase tracking-widest text-secondary">Sweetness Score</label>
            <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-[10px] font-black uppercase">Balanced</span>
          </div>
          <div className="space-y-4">
            <input 
              type="range" 
              value={sweetness}
              onChange={(e) => setSweetness(parseInt(e.target.value))}
              className="w-full h-2 bg-white rounded-full appearance-none accent-primary cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-black text-secondary uppercase tracking-widest opacity-60">
              <span>Subtle</span>
              <span>Intense</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <Store className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" size={20} />
            <input 
              type="text" 
              placeholder="Where did you find this?"
              className="w-full h-16 pl-14 pr-6 bg-surface-container-lowest rounded-full border-none cocoa-shadow focus:ring-2 focus:ring-primary text-on-surface placeholder:text-outline-variant font-medium"
            />
          </div>
          <div className="relative">
            <Euro className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" size={20} />
            <input 
              type="text" 
              placeholder="Price Point"
              className="w-full h-16 pl-14 pr-6 bg-surface-container-lowest rounded-full border-none cocoa-shadow focus:ring-2 focus:ring-primary text-on-surface placeholder:text-outline-variant font-medium"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-secondary ml-2">Tasting Note</label>
          <div className="relative">
            <Quote className="absolute left-6 top-6 text-primary-container opacity-40" size={32} />
            <textarea 
              placeholder="Describe the experience..."
              rows={4}
              className="w-full p-6 pl-16 bg-surface-container-lowest rounded-[2rem] border-none cocoa-shadow focus:ring-2 focus:ring-primary text-on-surface placeholder:text-outline-variant font-medium leading-relaxed resize-none"
            />
          </div>
        </div>

        <button className="w-full h-16 rounded-full signature-cta text-white font-black text-lg shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all">
          Log this Treat <Send size={20} />
        </button>
      </form>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>('home');
  const [selectedTreat, setSelectedTreat] = useState<Treat | null>(null);

  const handleSelectTreat = (treat: Treat) => {
    setSelectedTreat(treat);
    setView('detail');
  };

  const handleBack = () => {
    if (view === 'detail') {
      setView('home');
    } else {
      setView('home');
    }
  };

  const getTitle = () => {
    switch (view) {
      case 'home': return 'Pâtisserie Log';
      case 'detail': return 'Pâtisserie Log';
      case 'add': return 'Dessert Archive';
      case 'history': return 'Treat History';
      case 'profile': return 'My Profile';
      default: return 'Pâtisserie Log';
    }
  };

  return (
    <div className="min-h-screen bg-surface max-w-md mx-auto relative overflow-x-hidden">
      <Header 
        title={getTitle()} 
        onBack={view !== 'home' ? handleBack : undefined} 
      />

      <AnimatePresence mode="wait">
        {view === 'home' && <HomeView key="home" onSelectTreat={handleSelectTreat} />}
        {view === 'detail' && selectedTreat && <DetailView key="detail" treat={selectedTreat} onBack={handleBack} />}
        {view === 'add' && <AddView key="add" onBack={handleBack} />}
        {(view === 'history' || view === 'profile') && (
          <motion.div 
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pt-32 px-6 text-center text-secondary opacity-40"
          >
            <p className="text-xl font-black uppercase tracking-widest">Coming Soon</p>
            <p className="text-sm mt-2">We're still baking this feature!</p>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav activeView={view} setView={setView} />
    </div>
  );
}
