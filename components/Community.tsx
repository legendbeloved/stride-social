
import React from 'react';
import { GlassCard } from './GlassCard.tsx';
import { MapPin, Calendar, Plus, MessageCircle, Search, ChevronRight, Users, Flame, Info } from 'lucide-react';
import { MOCK_GROUP_WALKS } from '../constants.tsx';
import { AppView } from '../types.ts';

interface CommunityProps {
  onNavigate: (view: AppView) => void;
}

export const Community: React.FC<CommunityProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-20">
      <div className="flex justify-between items-center px-2">
        <h2 className="font-display text-4xl font-bold text-primary dark:text-white tracking-tight">Community</h2>
        <button className="w-14 h-14 liquid-glass rounded-2xl flex items-center justify-center text-primary dark:text-white hover:scale-110 hover:bg-accent hover:text-white transition-all active:scale-95 shadow-xl shadow-primary/5">
          <Plus size={28} strokeWidth={2.5} />
        </button>
      </div>

      <div className="relative px-2 group">
        <div className="absolute left-8 top-1/2 -translate-y-1/2 text-primary dark:text-white opacity-40 group-focus-within:opacity-80 transition-opacity">
          <Search size={22} />
        </div>
        <input 
          type="text" 
          placeholder="Find groups, friends, or routes..." 
          className="w-full liquid-glass bg-[var(--input-bg)] rounded-[1.5rem] py-5 pl-16 pr-6 focus:outline-none focus:ring-4 focus:ring-accent/20 transition-all placeholder:text-primary/30 dark:placeholder:text-white/20 font-medium text-lg border-primary/5 dark:border-white/5 shadow-inner"
        />
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 px-2 no-scrollbar scroll-smooth">
        {['Nearby Discoveries', 'My Network', 'Global Challenges', 'Recently Added'].map((tab, i) => (
          <button 
            key={tab} 
            className={`px-8 py-4 rounded-full whitespace-nowrap text-[11px] font-black uppercase tracking-[0.15em] transition-all duration-300 ${
              i === 0 
                ? 'bg-primary text-white shadow-2xl shadow-primary/30 scale-105 ring-4 ring-primary/10' 
                : 'liquid-glass text-primary/60 dark:text-white/60 hover:text-primary dark:hover:text-white border-primary/5 dark:border-white/5 hover:bg-white/40'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-6 px-2">
        <div className="flex justify-between items-center px-4">
          <h3 className="font-display text-2xl font-bold text-primary dark:text-white tracking-tight">Suggested Walks</h3>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent opacity-80 bg-accent/5 px-3 py-1 rounded-full flex items-center gap-2">
            <Info size={12} />
            Greater NYC Area
          </span>
        </div>

        {MOCK_GROUP_WALKS.map((walk) => {
          const startsToday = walk.startTime.toLowerCase().includes('today');
          
          return (
            <GlassCard key={walk.id} className="relative group overflow-hidden p-8 border-primary/5 dark:border-white/5">
              {/* Dynamic Badge for walks starting soonest */}
              {startsToday && (
                <div className="absolute top-0 left-0 bg-accent text-white px-4 py-1.5 rounded-br-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg z-20 animate-pulse">
                  STARTING SOON
                </div>
              )}
              
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -translate-y-32 translate-x-32 group-hover:scale-125 transition-transform duration-1000"></div>
              
              <div className="flex flex-col sm:flex-row justify-between items-start mb-8 relative z-10 gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-display text-2xl font-bold text-primary dark:text-white group-hover:text-accent transition-colors leading-tight">
                      {walk.title}
                    </h4>
                    {walk.interestedCount > 100 && (
                      <div className="flex items-center gap-1 text-[10px] font-black text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded-full ring-1 ring-orange-500/20">
                        <Flame size={12} fill="currentColor" />
                        HOT
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-primary/60 dark:text-white/50 font-bold text-xs uppercase tracking-widest">
                    <MapPin size={16} className="text-accent opacity-80" />
                    <span>{walk.location.name}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="px-5 py-2.5 liquid-glass rounded-2xl text-[11px] font-black uppercase tracking-widest text-primary dark:text-white border-primary/10 dark:border-white/10 shadow-sm self-start">
                    {walk.distance} KM
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] font-black text-primary/40 dark:text-white/40 uppercase tracking-widest pr-2">
                    <Users size={12} />
                    {walk.interestedCount} Interested
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-8 relative z-10">
                <div className="flex items-center gap-5">
                  <div className="flex -space-x-3.5">
                    {[1, 2, 3, 4].map((n) => (
                      <div key={n} className="w-11 h-11 rounded-full border-2 border-white dark:border-background-dark overflow-hidden shadow-xl group-hover:translate-y-[-4px] transition-transform" style={{ transitionDelay: `${n * 50}ms` }}>
                        <img src={`https://picsum.photos/seed/stride${walk.id}${n}/100/100`} alt="Walker" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <div className="w-11 h-11 rounded-full border-2 border-white dark:border-background-dark liquid-glass flex items-center justify-center text-[10px] font-black tracking-tighter shadow-xl">
                      +{walk.participants - 4}
                    </div>
                  </div>
                  <div className="flex flex-col">
                     <span className="text-xs font-black text-primary/70 dark:text-white/60 uppercase tracking-widest leading-none">
                       {walk.participants} Confirmed
                     </span>
                     <span className="text-[9px] font-bold text-green-500 uppercase mt-1">
                       Pack Gaining Momentum
                     </span>
                  </div>
                </div>
                
                <button 
                  onClick={() => onNavigate(AppView.ACTIVITY)}
                  className="px-10 py-4.5 bg-primary text-white rounded-[1.25rem] font-black text-[11px] uppercase tracking-[0.25em] shadow-2xl shadow-primary/30 hover:bg-accent transition-all hover:scale-105 active:scale-95 flex items-center gap-3"
                >
                  Join Stride
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="mt-10 pt-6 border-t border-primary/10 dark:border-white/10 flex flex-wrap items-center justify-between text-[10px] font-black text-primary/40 dark:text-white/40 uppercase tracking-[0.15em] gap-4">
                <div className={`flex items-center gap-2.5 px-4 py-2 rounded-full ${startsToday ? 'bg-accent/10 text-accent' : 'bg-primary/5 dark:bg-white/5'}`}>
                  <Calendar size={14} className={startsToday ? 'text-accent' : 'text-primary dark:text-white opacity-40'} />
                  <span>{walk.startTime}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MessageCircle size={14} className="text-primary dark:text-white opacity-40" />
                  <span>Led by <span className="text-primary dark:text-white opacity-80">{walk.organizer}</span></span>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};
