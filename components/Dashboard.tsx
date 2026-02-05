
import React, { useState, useEffect } from 'react';
import { GlassCard } from './GlassCard.tsx';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { 
  ChevronRight, 
  CheckCircle, 
  Users,
  Search,
  Radar,
  Trophy,
  ArrowUpRight
} from 'lucide-react';
import { MOCK_USER, MOCK_FRIENDS_ACTIVE, MOCK_ROUTES, INITIAL_ACHIEVEMENTS } from '../constants.tsx';
import { AppView } from '../types.ts';

interface DashboardProps {
  onNavigate: (view: AppView) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [activeTooltip, setActiveTooltip] = useState<number | null>(null);
  const [displaySteps, setDisplaySteps] = useState(0);

  useEffect(() => {
    const animationTimeout = setTimeout(() => {
      setDisplaySteps(MOCK_USER.currentSteps);
    }, 100);

    const liveUpdateInterval = setInterval(() => {
      setDisplaySteps(prev => prev + Math.floor(Math.random() * 3));
    }, 5000);

    return () => {
      clearTimeout(animationTimeout);
      clearInterval(liveUpdateInterval);
    };
  }, []);

  const progressData = [
    { name: 'Completed', value: displaySteps },
    { name: 'Remaining', value: Math.max(0, MOCK_USER.dailyGoal - displaySteps) }
  ];

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'];
  const mockPastSteps = [7234, 9120, 10500, 8900, 11200, 9800, MOCK_USER.currentSteps];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-1000">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Progress Circle Section */}
        <div className="xl:col-span-6 liquid-glass rounded-[2.5rem] p-8 md:p-10 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/15 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-primary/10 rounded-full blur-[80px]"></div>
          
          <h2 className="font-display text-3xl font-bold text-primary dark:text-white mb-10 self-start tracking-tight">Today's Stride</h2>
          
          {/* 
              Fix: Added explicit height/width to the wrapper and 
              added 'aspect={1}' to ResponsiveContainer.
          */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 drop-shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
             <ResponsiveContainer width="100%" aspect={1}>
                <PieChart>
                  <Pie
                    data={progressData}
                    cx="50%"
                    cy="50%"
                    innerRadius="82%"
                    outerRadius="100%"
                    startAngle={90}
                    endAngle={450}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                    cornerRadius={12}
                    animationDuration={1800}
                    animationEasing="ease-out"
                  >
                    <Cell fill="var(--primary)" className="dark:fill-[var(--accent)] drop-shadow-[0_0_10px_rgba(217,82,43,0.4)] transition-all duration-1000" />
                    <Cell fill="var(--chart-track)" className="transition-all duration-1000" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-4">
                <div className="w-full h-full bg-white dark:bg-background-dark/80 rounded-full flex flex-col items-center justify-center border border-white/40 dark:border-white/5 backdrop-blur-2xl shadow-inner relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  
                  <span className="material-icons text-primary dark:text-accent text-4xl mb-3 opacity-60">directions_walk</span>
                  <span className="text-6xl md:text-7xl font-bold text-slate-800 dark:text-white tracking-tighter leading-none transition-all duration-500 tabular-nums">
                    {displaySteps.toLocaleString()}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 font-black text-[11px] uppercase tracking-[0.2em] mt-2">Steps Taken</span>
                </div>
              </div>
          </div>

          <div className="grid grid-cols-3 gap-6 md:gap-8 mt-12 w-full max-w-lg">
            <div className="text-center group/stat">
              <p className="text-slate-500 dark:text-slate-400 text-[10px] mb-1 uppercase tracking-widest font-black">Calories</p>
              <p className="text-2xl font-bold text-primary dark:text-white group-hover/stat:text-accent transition-colors">412 <span className="text-xs font-medium opacity-50">kcal</span></p>
            </div>
            <div className="text-center border-x border-slate-200 dark:border-white/10 px-4 group/stat">
              <p className="text-slate-500 dark:text-slate-400 text-[10px] mb-1 uppercase tracking-widest font-black">Distance</p>
              <p className="text-2xl font-bold text-primary dark:text-white group-hover/stat:text-accent transition-colors">{(displaySteps * 0.000762).toFixed(1)} <span className="text-xs font-medium opacity-50">km</span></p>
            </div>
            <div className="text-center group/stat">
              <p className="text-slate-500 dark:text-slate-400 text-[10px] mb-1 uppercase tracking-widest font-black">Time</p>
              <p className="text-2xl font-bold text-primary dark:text-white group-hover/stat:text-accent transition-colors">48 <span className="text-xs font-medium opacity-50">min</span></p>
            </div>
          </div>
        </div>

        {/* Milestones Stack - ENHANCED */}
        <div className="xl:col-span-3 liquid-glass rounded-[2.5rem] p-8 flex flex-col h-full overflow-hidden relative">
          <div className="flex justify-between items-center mb-8 relative z-10">
            <h3 className="font-display text-2xl font-bold text-primary dark:text-white tracking-tight">Milestones</h3>
            <button 
              onClick={() => onNavigate(AppView.PROFILE)}
              className="w-10 h-10 liquid-glass rounded-xl flex items-center justify-center text-primary/40 dark:text-white/40 hover:text-accent transition-colors"
            >
              <ArrowUpRight size={20} />
            </button>
          </div>
          
          <div className="flex flex-col gap-4 flex-1 justify-center relative z-10">
            {INITIAL_ACHIEVEMENTS.slice(0, 3).map(ach => (
              <div 
                key={ach.id} 
                onClick={() => onNavigate(AppView.PROFILE)}
                className={`p-5 rounded-[1.75rem] bg-gradient-to-br ${ach.colorClass} border-2 flex flex-col gap-3 group transition-all duration-500 cursor-pointer hover:shadow-xl active:scale-95 relative overflow-hidden`}
              >
                {/* Background Glow */}
                <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity bg-current`}></div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/30 backdrop-blur-md flex items-center justify-center shadow-lg border border-white/40 group-hover:rotate-6 transition-transform shrink-0">
                    <span className="material-icons text-3xl">{ach.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <p className="font-display text-lg font-bold text-primary dark:text-white truncate group-hover:text-accent transition-colors">{ach.title}</p>
                      <span className="text-[8px] font-black uppercase tracking-widest bg-white/40 px-2 py-0.5 rounded-full">{ach.tier}</span>
                    </div>
                    <p className="text-[9px] text-primary/60 dark:text-white/60 font-black uppercase tracking-tight opacity-70 leading-none">{ach.description}</p>
                  </div>
                </div>

                {/* Mini Progress Bar */}
                <div className="w-full h-1.5 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-current opacity-80 transition-all duration-1000 ease-out"
                    style={{ width: `${ach.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-primary/5 dark:border-white/5 text-center">
            <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary/40 dark:text-white/40">
              <Trophy size={14} />
              <span>Rank: Master Strider</span>
            </div>
          </div>
        </div>

        {/* Friends & Group Panel */}
        <div className="xl:col-span-3 space-y-6">
          <div className="liquid-glass rounded-[2.5rem] p-8 flex flex-col h-full min-h-[400px]">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-display text-xl font-bold text-primary dark:text-white">Active Nearby</h3>
              {MOCK_FRIENDS_ACTIVE.length > 0 && (
                <div className="flex items-center gap-1.5 px-3 py-1 bg-green-500/10 text-green-600 dark:text-green-400 text-[10px] font-black rounded-full border border-green-500/20">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  {MOCK_FRIENDS_ACTIVE.length} Live
                </div>
              )}
            </div>
            
            <div className="flex-1 flex flex-col">
              {MOCK_FRIENDS_ACTIVE.length > 0 ? (
                <div className="space-y-5">
                  {MOCK_FRIENDS_ACTIVE.map((friend, i) => (
                    <div 
                      key={i} 
                      onClick={() => onNavigate(AppView.COMMUNITY)}
                      className="flex items-center gap-4 p-2.5 hover:bg-white/40 dark:hover:bg-white/5 rounded-2xl transition-all cursor-pointer group"
                    >
                      <div className="relative">
                        <img alt={friend.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary/10 dark:border-white/10 group-hover:border-accent transition-colors shadow-md" src={friend.avatar} />
                        <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white dark:border-background-dark rounded-full"></div>
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-sm text-primary dark:text-white leading-tight">{friend.name}</p>
                        <p className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mt-0.5">{friend.dist}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center flex-1 py-6 text-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-accent/20 rounded-full blur-3xl animate-pulse scale-150"></div>
                    <div className="w-24 h-24 liquid-glass rounded-[2rem] flex items-center justify-center relative z-10 border-accent/30 shadow-2xl rotate-3 group-hover:-rotate-3 transition-transform duration-700">
                      <Radar className="text-accent w-12 h-12 animate-[spin_4s_linear_infinite]" />
                    </div>
                  </div>
                  <h4 className="font-display text-xl font-bold text-primary dark:text-white mb-2">Solo Stride Mode</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium max-w-[200px] leading-relaxed mb-8">
                    The trails are quiet... for now. Ping your pack or start a new route!
                  </p>
                  <button 
                    onClick={() => onNavigate(AppView.COMMUNITY)}
                    className="group/ping flex items-center gap-3 px-6 py-3 liquid-glass bg-accent/5 border-accent/20 hover:bg-accent text-primary dark:text-white hover:text-white rounded-2xl transition-all active:scale-95"
                  >
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Ping Friends</span>
                    <ChevronRight size={14} className="group-hover/ping:translate-x-1 transition-transform" />
                  </button>
                </div>
              )}
            </div>
          </div>
          
          <div 
            onClick={() => onNavigate(AppView.ACTIVITY)}
            className="liquid-glass rounded-[2.5rem] p-8 bg-gradient-to-br from-primary/15 to-transparent border-primary/20 group cursor-pointer overflow-hidden relative theme-transition"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700"></div>
            <h3 className="font-display text-xl font-bold text-primary dark:text-white mb-2">Group Walk</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed font-medium">
              "Morning Trailblazers" starts in <span className="text-accent font-bold">15m</span>. 24 joining.
            </p>
            <button className="w-full bg-primary text-white py-4 rounded-[1.25rem] font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-primary/90 transition-all flex items-center justify-center gap-3 shadow-xl shadow-primary/20 active:scale-95">
              Join Pack
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Weekly Streak Section */}
      <div className="liquid-glass rounded-[2.5rem] p-10 relative overflow-hidden group/streak">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -skew-x-12 transform translate-x-32 group-hover/streak:translate-x-16 transition-transform duration-1000"></div>
        <div className="flex flex-col lg:flex-row items-center gap-10 relative z-10">
          <div className="flex-1 text-center lg:text-left">
            <div className="flex flex-col lg:flex-row items-center gap-6 mb-2">
              <div className="w-16 h-16 bg-accent/10 rounded-3xl flex items-center justify-center streak-glow shadow-inner">
                <span className="material-symbols-outlined fill text-accent text-5xl">local_fire_department</span>
              </div>
              <div>
                <h3 className="font-display text-3xl font-bold text-primary dark:text-white tracking-tight">Active Streak</h3>
                <p className="text-slate-600 dark:text-slate-400 font-medium text-sm md:text-base">You're on fire! Keep the momentum going.</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-5 overflow-x-auto no-scrollbar pb-2 pt-8">
            {days.map((day, i) => (
              <div 
                key={day} 
                className="flex flex-col items-center gap-3 shrink-0 relative"
                onMouseEnter={() => setActiveTooltip(i)}
                onMouseLeave={() => setActiveTooltip(null)}
                onClick={() => setActiveTooltip(activeTooltip === i ? null : i)}
              >
                {/* Tooltip */}
                {activeTooltip === i && (
                  <div className="absolute -top-14 left-1/2 -translate-x-1/2 liquid-glass px-4 py-2 rounded-2xl text-[11px] font-black text-primary dark:text-white whitespace-nowrap z-50 animate-in fade-in zoom-in slide-in-from-bottom-2 duration-200 shadow-2xl border-accent/20">
                    <span className="text-accent">{mockPastSteps[i].toLocaleString()}</span> STEPS
                  </div>
                )}

                {i < 6 ? (
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl liquid-glass border-accent/30 flex items-center justify-center text-accent group-hover/streak:scale-105 transition-transform cursor-pointer hover:bg-white/20 dark:hover:bg-white/5 active:scale-90">
                    <CheckCircle size={22} strokeWidth={2.5} />
                  </div>
                ) : (
                  <div className="w-16 h-16 md:w-18 md:h-18 rounded-[1.5rem] bg-accent text-white flex items-center justify-center shadow-2xl shadow-accent/40 ring-4 ring-accent/20 scale-110 animate-pulse cursor-pointer hover:brightness-110 active:scale-95">
                    <span className="text-3xl font-bold">7</span>
                  </div>
                )}
                <span className={`text-[10px] font-black uppercase tracking-widest ${i === 6 ? 'text-accent' : 'text-slate-500'}`}>{day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Routes Section */}
      <div className="liquid-glass rounded-[2.5rem] p-10">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
          <h3 className="font-display text-3xl font-bold text-primary dark:text-white tracking-tight">Nearby Discoveries</h3>
          <button 
            onClick={() => onNavigate(AppView.COMMUNITY)}
            className="text-primary dark:text-accent font-black flex items-center gap-2 hover:gap-3 transition-all text-[11px] uppercase tracking-[0.2em]"
          >
            View All Routes <ChevronRight size={18}/>
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_ROUTES.map((route) => (
            <div 
              key={route.id} 
              className="group cursor-pointer"
              onClick={() => onNavigate(AppView.COMMUNITY)}
            >
              <div className="relative aspect-video rounded-[2rem] overflow-hidden mb-5 border-2 border-transparent group-hover:border-accent transition-all duration-700 shadow-xl">
                <img alt={route.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" src={route.image} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 bg-white/95 dark:bg-black/80 rounded-full text-[9px] font-black uppercase tracking-widest text-primary dark:text-white backdrop-blur-md shadow-lg">
                    {route.distance}
                  </span>
                </div>
              </div>
              <h4 className="font-bold text-xl text-primary dark:text-white group-hover:text-accent transition-colors mb-1 leading-tight">{route.title}</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-[0.15em]">{route.tags}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
