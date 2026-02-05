
import React, { useRef } from 'react';
import { GlassCard } from './GlassCard.tsx';
import { MOCK_USER, INITIAL_ACHIEVEMENTS } from '../constants.tsx';
import { Settings, Award, Share2, ChevronRight, TrendingUp, Users, Heart, Star, Sparkles, Trophy, Medal } from 'lucide-react';
import { AppView } from '../types.ts';

interface ProfileProps {
  onNavigate: (view: AppView) => void;
}

export const Profile: React.FC<ProfileProps> = ({ onNavigate }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const unlockedAchievements = INITIAL_ACHIEVEMENTS.filter(a => !!a.unlockedAt);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-24 lg:pb-0 px-2">
      <div className="flex justify-between items-center">
        <h2 className="font-display text-4xl font-bold text-primary dark:text-white tracking-tight">My Profile</h2>
        <button className="w-14 h-14 liquid-glass rounded-2xl flex items-center justify-center text-primary dark:text-white hover:bg-white/40 dark:hover:bg-white/10 transition-all active:rotate-90 active:scale-90 border-primary/5 dark:border-white/5 shadow-xl group">
          <Settings size={26} className="group-hover:text-accent transition-colors" />
        </button>
      </div>

      {/* Profile Header */}
      <div className="text-center py-12 relative overflow-hidden liquid-glass rounded-[3rem] border-primary/5 dark:border-white/5 shadow-2xl group/profile">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-primary/5 dark:bg-accent/5 rounded-full blur-[100px] animate-pulse"></div>
        
        <div className="relative inline-block mb-8 group/avatar cursor-pointer">
          <div className="w-40 h-40 rounded-full border-4 border-accent/20 dark:border-accent/10 p-2 group-hover/avatar:border-accent transition-all duration-700 shadow-2xl relative z-10">
            <img src={MOCK_USER.avatar} alt="Profile" className="w-full h-full rounded-full object-cover shadow-inner group-hover/avatar:scale-105 transition-transform duration-700" />
          </div>
          <div className="absolute bottom-3 right-3 w-12 h-12 bg-accent rounded-2xl border-4 border-white dark:border-background-dark flex items-center justify-center shadow-2xl transform rotate-12 group-hover/avatar:rotate-0 transition-all duration-500 z-20">
            <Star size={24} className="text-white fill-current" />
          </div>
          <div className="absolute inset-0 rounded-full border-2 border-accent/5 scale-125 animate-pulse"></div>
          <div className="absolute inset-0 rounded-full border-2 border-primary/5 scale-150 animate-[ping_4s_linear_infinite]"></div>
        </div>

        <h3 className="font-display text-4xl font-bold mb-3 text-primary dark:text-white tracking-tight">{MOCK_USER.name}</h3>
        <div className="flex items-center justify-center gap-4 text-[11px] font-black uppercase tracking-[0.25em] text-primary/50 dark:text-white/40">
           <span className="flex items-center gap-2"><Award size={14} className="text-accent" /> Elite Strider</span>
           <span className="w-1.5 h-1.5 bg-accent/30 rounded-full"></span>
           <span>Level 14</span>
           <span className="w-1.5 h-1.5 bg-accent/30 rounded-full"></span>
           <span>842 KM Total</span>
        </div>
      </div>

      {/* Showcase Carousel - UNLOCKED ACHIEVEMENTS */}
      <section className="space-y-6">
        <div className="flex items-end justify-between px-4">
          <div>
            <h3 className="font-display text-3xl font-bold text-primary dark:text-white tracking-tight leading-none mb-2">Trophy Room</h3>
            <p className="text-[10px] text-primary/40 dark:text-white/40 font-black uppercase tracking-[0.2em]">Your most prestigious accolades</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => scrollRef.current?.scrollBy({ left: -300, behavior: 'smooth' })}
              className="w-10 h-10 liquid-glass rounded-full flex items-center justify-center text-primary/40 dark:text-white/40 hover:text-accent transition-all"
            >
              <ChevronRight className="rotate-180" size={20} />
            </button>
            <button 
              onClick={() => scrollRef.current?.scrollBy({ left: 300, behavior: 'smooth' })}
              className="w-10 h-10 liquid-glass rounded-full flex items-center justify-center text-primary/40 dark:text-white/40 hover:text-accent transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 pb-4 scroll-smooth"
        >
          {unlockedAchievements.map((ach) => (
            <div 
              key={ach.id}
              className="snap-center shrink-0 w-[280px] md:w-[320px] aspect-[4/5] liquid-glass rounded-[2.5rem] p-8 border-accent/20 relative overflow-hidden group/card shadow-2xl"
            >
              {/* Prestige Effects */}
              <div className={`absolute inset-0 bg-gradient-to-br ${ach.colorClass} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
              
              <div className="relative h-full flex flex-col items-center justify-center text-center">
                <div className="mb-8 relative">
                   <div className="absolute inset-0 bg-white/20 rounded-full blur-2xl animate-pulse scale-150"></div>
                   <div className="w-24 h-24 rounded-3xl liquid-glass border-white/50 dark:border-white/10 flex items-center justify-center text-6xl shadow-inner relative z-10 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                    <span className="material-icons text-5xl">{ach.icon}</span>
                   </div>
                   <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-accent rounded-full border-4 border-white dark:border-background-dark flex items-center justify-center text-white shadow-lg animate-bounce duration-[2000ms]">
                    <Medal size={18} />
                   </div>
                </div>

                <div className="space-y-2 mb-6">
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-accent">{ach.tier} Achievement</span>
                  <h4 className="font-display text-2xl font-bold text-primary dark:text-white">{ach.title}</h4>
                  <p className="text-xs text-primary/60 dark:text-white/50 font-medium px-4">{ach.description}</p>
                </div>

                <div className="mt-auto w-full">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-primary/40 dark:text-white/40 mb-3">
                    <span>Unlocked</span>
                    <span>{new Date(ach.unlockedAt!).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                  </div>
                  <button className="w-full py-4 liquid-glass bg-white/10 border-white/20 text-primary dark:text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-accent hover:text-white transition-all">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
          {/* Add a "Coming Soon" or "Goal" placeholder for motivation */}
          <div className="snap-center shrink-0 w-[280px] md:w-[320px] aspect-[4/5] liquid-glass rounded-[2.5rem] p-8 border-dashed border-primary/20 flex flex-col items-center justify-center text-center opacity-50 hover:opacity-100 transition-opacity">
            <div className="w-20 h-20 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center mb-6">
              <Trophy size={32} className="text-primary/20" />
            </div>
            <p className="font-display text-xl font-bold text-primary/40 dark:text-white/40 mb-2">Next Triumphs</p>
            <p className="text-xs text-primary/30 dark:text-white/30 px-6 font-medium">Keep walking to fill your gallery with more medals.</p>
          </div>
        </div>
      </section>

      {/* Social Stats */}
      <div className="grid grid-cols-2 gap-6">
        <GlassCard 
          onClick={() => onNavigate(AppView.COMMUNITY)}
          className="text-center p-8 border-primary/5 dark:border-white/5 group hover:border-accent/30 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center justify-center gap-3 mb-2 relative z-10">
            <Users size={18} className="text-accent opacity-60" />
            <span className="block text-4xl font-display font-bold text-primary dark:text-white group-hover:text-accent transition-colors">1.2k</span>
          </div>
          <span className="text-[10px] text-primary/40 dark:text-white/40 uppercase tracking-[0.2em] font-black mt-1 relative z-10">Following</span>
        </GlassCard>
        <GlassCard 
          onClick={() => onNavigate(AppView.COMMUNITY)}
          className="text-center p-8 border-primary/5 dark:border-white/5 group hover:border-accent/30 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center justify-center gap-3 mb-2 relative z-10">
            <Heart size={18} className="text-accent opacity-60" />
            <span className="block text-4xl font-display font-bold text-primary dark:text-white group-hover:text-accent transition-colors">4.8k</span>
          </div>
          <span className="text-[10px] text-primary/40 dark:text-white/40 uppercase tracking-[0.2em] font-black mt-1 relative z-10">Kudos</span>
        </GlassCard>
      </div>

      {/* All Achievements Section */}
      <div className="space-y-6 pb-12">
        <div className="flex justify-between items-center px-4">
          <div className="flex items-center gap-3">
            <h3 className="font-display text-2xl font-bold text-primary dark:text-white tracking-tight">Milestone Collection</h3>
            <Sparkles size={18} className="text-accent animate-pulse" />
          </div>
          <div className="px-4 py-1.5 liquid-glass rounded-full border-accent/20 text-accent font-black text-[10px] uppercase tracking-widest bg-accent/5">
            {unlockedAchievements.length} / {INITIAL_ACHIEVEMENTS.length}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {INITIAL_ACHIEVEMENTS.map((achievement) => {
            const isUnlocked = !!achievement.unlockedAt;
            
            return (
              <GlassCard 
                key={achievement.id} 
                className={`p-7 transition-all duration-700 border-primary/5 dark:border-white/5 overflow-hidden group/ach relative ${isUnlocked ? 'ring-2 ring-accent/10' : 'opacity-40 grayscale blur-[0.3px]'}`}
              >
                {isUnlocked && (
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${achievement.colorClass} opacity-10 blur-2xl -translate-y-12 translate-x-12`}></div>
                )}
                
                <div className="flex justify-between items-start mb-5 relative z-10">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 shadow-xl group-hover/ach:scale-110 group-hover/ach:rotate-3 transition-all duration-500 bg-white/20 backdrop-blur-md ${isUnlocked ? 'border-accent/30' : 'border-primary/10'}`}>
                    <span className="material-icons text-3xl text-primary dark:text-white">{achievement.icon}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[8px] font-black uppercase tracking-widest text-primary/30 dark:text-white/30 mb-1">XP Reward</span>
                    <span className="px-3 py-1 liquid-glass rounded-full text-[10px] font-black text-accent bg-accent/5">
                      +{achievement.xpValue}
                    </span>
                  </div>
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-1.5">
                    <h4 className="font-display text-2xl font-bold text-primary dark:text-white leading-tight">{achievement.title}</h4>
                    {isUnlocked && <Sparkles size={14} className="text-accent opacity-60" />}
                  </div>
                  <p className="text-[11px] text-primary/50 dark:text-white/40 font-bold uppercase tracking-tight leading-relaxed mb-6">{achievement.description}</p>
                </div>

                {/* Enhanced Progress Indicator */}
                <div className="relative z-10 space-y-3">
                  <div className="h-2 flex-1 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden shadow-inner border border-white/5">
                    <div 
                      className={`h-full transition-all duration-1000 ease-out relative ${isUnlocked ? 'bg-accent' : 'bg-primary/20'}`}
                      style={{ width: `${achievement.progress}%` }}
                    >
                      {isUnlocked && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]"></div>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                    <span className={isUnlocked ? 'text-accent' : 'text-primary/30'}>
                      Rank: {achievement.tier}
                    </span>
                    <span className={isUnlocked ? 'text-accent' : 'text-primary/30'}>
                      {achievement.progress}%
                    </span>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>

      {/* Performance Insights */}
      <div className="space-y-6 pb-12">
        <h3 className="font-display text-2xl font-bold px-4 text-primary dark:text-white tracking-tight">Performance & Insights</h3>
        <div className="space-y-4">
          <GlassCard className="p-6 flex items-center justify-between group border-primary/5 dark:border-white/5 hover:bg-white/40 dark:hover:bg-white/10">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <TrendingUp size={28} />
              </div>
              <div>
                <span className="font-bold text-lg text-primary dark:text-white block leading-none mb-1.5 tracking-tight">Stride Analytics</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-primary/40 dark:text-white/40 leading-none">Monthly Progress Reports</span>
              </div>
            </div>
            <div className="w-10 h-10 liquid-glass rounded-full flex items-center justify-center group-hover:translate-x-3 transition-transform">
              <ChevronRight size={22} className="text-primary/40 dark:text-white/40" />
            </div>
          </GlassCard>
          <GlassCard 
            onClick={() => onNavigate(AppView.COMMUNITY)}
            className="p-6 flex items-center justify-between group border-primary/5 dark:border-white/5 hover:bg-white/40 dark:hover:bg-white/10"
          >
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-purple-500/10 rounded-2xl text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 shadow-lg">
                <Share2 size={28} />
              </div>
              <div>
                <span className="font-bold text-lg text-primary dark:text-white block leading-none mb-1.5 tracking-tight">Community Referrals</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-primary/40 dark:text-white/40 leading-none">Expand Your Local Pack</span>
              </div>
            </div>
            <div className="w-10 h-10 liquid-glass rounded-full flex items-center justify-center group-hover:translate-x-3 transition-transform">
              <ChevronRight size={22} className="text-primary/40 dark:text-white/40" />
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
