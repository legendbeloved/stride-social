
import React, { useState, useEffect } from 'react';
import { GlassCard } from './GlassCard.tsx';
import { Play, Square, MapPin, Navigation, Clock, Zap, Target } from 'lucide-react';
import { AppView } from '../types.ts';

interface ActivityTrackerProps {
  onNavigate: (view: AppView) => void;
}

export const ActivityTracker: React.FC<ActivityTrackerProps> = ({ onNavigate }) => {
  const [isActive, setIsActive] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [steps, setSteps] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
        if (Math.random() > 0.3) {
          setSteps(st => st + Math.floor(Math.random() * 2) + 1);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const calculateDistance = (currentSteps: number) => {
    return (currentSteps * 0.000762).toFixed(2);
  };

  return (
    <div className="h-full flex flex-col animate-in fade-in slide-in-from-bottom-6 duration-700 px-2 pb-24 lg:pb-0">
      <div className="flex-1 relative min-h-[420px] mb-8 overflow-hidden rounded-[3rem] shadow-2xl border border-primary/5 dark:border-white/10 liquid-glass group/map">
        {/* Dynamic Theme Map Background Mock */}
        <div className="absolute inset-0 bg-primary/5 dark:bg-black/40"></div>
        <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(var(--text-main) 1.5px, transparent 1px)', backgroundSize: '48px 48px' }}></div>
        
        {/* Simulated Route Line */}
        <svg className="absolute inset-0 w-full h-full opacity-40 drop-shadow-2xl" preserveAspectRatio="none">
          <path d="M50 380 Q 220 180 320 330 T 550 220" fill="none" stroke="var(--accent)" strokeWidth="10" strokeLinecap="round" strokeDasharray="2 25" className={isActive ? 'animate-pulse' : ''} />
        </svg>

        {/* Animated User Indicator */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative group/user cursor-pointer">
            <div className={`w-32 h-32 bg-accent/20 rounded-full absolute -inset-8 transition-all duration-1000 ${isActive ? 'animate-ping opacity-60' : 'opacity-0'}`}></div>
            <div className="w-18 h-18 liquid-glass flex items-center justify-center rounded-[2rem] border-white/50 dark:border-white/10 shadow-2xl transform hover:rotate-12 transition-all duration-500 scale-110">
              <Navigation className="text-accent w-10 h-10 fill-current transform rotate-45" />
            </div>
          </div>
        </div>
        
        {/* Map UI Overlay */}
        <div className="absolute top-8 left-8 right-8">
          <div className="liquid-glass py-5 px-8 flex justify-between items-center backdrop-blur-3xl border-white/40 dark:border-white/5 shadow-2xl rounded-[2rem] animate-in slide-in-from-top-6 duration-1000">
            <div className="flex items-center gap-4">
              <div className={`w-3.5 h-3.5 rounded-full ${isActive ? 'bg-green-500 animate-pulse shadow-[0_0_12px_rgba(34,197,94,0.6)]' : 'bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.6)]'}`}></div>
              <div className="flex flex-col">
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-primary dark:text-white leading-none">{isActive ? 'Session Active' : 'GPS Ready'}</span>
                <span className="text-[9px] font-bold text-primary/40 dark:text-white/30 uppercase mt-1 tracking-widest">Signal: High Precision</span>
              </div>
            </div>
            <div className="flex items-center gap-3 border-l border-primary/10 dark:border-white/10 pl-6 ml-4">
              <Target size={16} className="text-primary dark:text-white opacity-40" />
              <span className="text-xs font-black uppercase tracking-widest text-primary dark:text-white">Alpine Circuit</span>
            </div>
          </div>
        </div>

        {/* Pace Indicator Bubble */}
        <div className="absolute bottom-8 left-8 animate-in slide-in-from-left-6 duration-700">
          <div className="liquid-glass rounded-2xl px-6 py-3.5 flex items-center gap-4 border-white/40 dark:border-white/5 shadow-2xl">
            <div className="w-3 h-3 bg-yellow-500 rounded-full shadow-[0_0_10px_rgba(234,179,8,0.5)] animate-pulse"></div>
            <div className="flex flex-col">
              <span className="text-[11px] font-black uppercase tracking-widest text-primary dark:text-white">Current Pace</span>
              <span className="text-sm font-bold text-accent">5'24" <span className="text-[10px] opacity-60">/KM</span></span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-5 md:gap-8">
          <GlassCard className="text-center py-8 border-primary/5 dark:border-white/5 group">
            <Clock size={24} className="mx-auto mb-3 text-blue-500 group-hover:scale-110 transition-transform" />
            <span className="block text-4xl font-display font-bold text-primary dark:text-white tracking-tighter leading-none">{formatTime(seconds)}</span>
            <span className="text-[10px] text-primary/40 dark:text-white/40 font-black uppercase tracking-[0.2em] mt-2 block">Elapsed</span>
          </GlassCard>
          <GlassCard className="text-center py-8 border-accent/20 bg-accent/5 group">
            <Zap size={24} className="mx-auto mb-3 text-accent animate-float group-hover:scale-110 transition-transform" />
            <span className="block text-4xl font-display font-bold text-primary dark:text-white tracking-tighter leading-none">{steps}</span>
            <span className="text-[10px] text-accent font-black uppercase tracking-[0.2em] mt-2 block">Steps</span>
          </GlassCard>
          <GlassCard className="text-center py-8 border-primary/5 dark:border-white/5 group">
            <MapPin size={24} className="mx-auto mb-3 text-green-500 group-hover:scale-110 transition-transform" />
            <span className="block text-4xl font-display font-bold text-primary dark:text-white tracking-tighter leading-none">{calculateDistance(steps)}</span>
            <span className="text-[10px] text-primary/40 dark:text-white/40 font-black uppercase tracking-[0.2em] mt-2 block">KM</span>
          </GlassCard>
        </div>

        <div className="flex gap-6">
          {!isActive ? (
            <button 
              onClick={() => setIsActive(true)}
              className="flex-1 bg-primary text-white h-24 rounded-[2.5rem] flex items-center justify-center gap-5 font-black text-xl uppercase tracking-[0.3em] shadow-[0_25px_50px_rgba(14,77,68,0.35)] dark:shadow-[0_25px_50px_rgba(0,0,0,0.5)] hover:bg-accent hover:shadow-[0_25px_50px_rgba(217,82,43,0.4)] transition-all active:scale-95 group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              <div className="w-14 h-14 bg-white/20 rounded-[1.25rem] flex items-center justify-center group-hover:rotate-12 transition-transform relative z-10 shadow-lg">
                <Play className="fill-current ml-1" size={26} />
              </div>
              <span className="relative z-10">Start Session</span>
            </button>
          ) : (
            <>
              <button 
                onClick={() => setIsActive(false)}
                className="flex-1 liquid-glass h-24 rounded-[2.5rem] flex items-center justify-center gap-5 font-black text-xl uppercase tracking-[0.3em] text-primary dark:text-white hover:bg-white/40 dark:hover:bg-white/10 transition-all active:scale-95 border-primary/10 dark:border-white/10 shadow-xl"
              >
                <div className="w-14 h-14 liquid-glass border-primary/10 dark:border-white/10 rounded-[1.25rem] flex items-center justify-center shadow-lg">
                  <Square className="fill-current w-6 h-6" />
                </div>
                Pause
              </button>
              <button 
                onClick={() => {
                  setIsActive(false);
                  setSteps(0);
                  setSeconds(0);
                }}
                className="w-24 bg-red-500 text-white rounded-[2.5rem] flex items-center justify-center shadow-[0_20px_40px_rgba(239,68,68,0.3)] hover:bg-red-600 transition-all active:scale-95 group"
              >
                <span className="material-icons text-4xl group-hover:scale-110 transition-transform">stop</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
