
import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard.tsx';
import { Community } from './components/Community.tsx';
import { ActivityTracker } from './components/ActivityTracker.tsx';
import { Profile } from './components/Profile.tsx';
import { AppView } from './types.ts';
import { MOCK_USER } from './constants.tsx';
import { 
  Layout, 
  Users, 
  Activity, 
  User, 
  Settings, 
  Moon, 
  Sun,
  Bell,
  Map as MapIcon,
  Trophy
} from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add('dark');
      html.classList.remove('light');
    } else {
      html.classList.add('light');
      html.classList.remove('dark');
    }
  }, [isDarkMode]);

  const navItems = [
    { id: AppView.DASHBOARD, icon: Layout, label: 'Dashboard', mIcon: 'dashboard' },
    { id: AppView.COMMUNITY, icon: Users, label: 'Community', mIcon: 'groups' },
    { id: AppView.ACTIVITY, icon: Activity, label: 'Activity', mIcon: 'directions_run' },
    { id: AppView.PROFILE, icon: User, label: 'Me', mIcon: 'person' },
  ];

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    // Smooth scroll to top on navigation
    const mainArea = document.querySelector('main');
    if (mainArea) mainArea.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderView = () => {
    const props = { onNavigate: handleNavigate };
    switch (currentView) {
      case AppView.DASHBOARD: return <Dashboard {...props} />;
      case AppView.COMMUNITY: return <Community {...props} />;
      case AppView.ACTIVITY: return <ActivityTracker {...props} />;
      case AppView.PROFILE: return <Profile {...props} />;
      default: return <Dashboard {...props} />;
    }
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="flex h-screen overflow-hidden p-4 lg:p-6 gap-6 transition-colors duration-700">
      {/* Sidebar - Handles both mobile (icons) and desktop (full) */}
      <aside className="w-20 lg:w-64 liquid-glass rounded-3xl flex flex-col items-center lg:items-stretch py-8 px-4 transition-all duration-300 shrink-0">
        <div className="flex items-center gap-3 px-2 mb-12 cursor-pointer" onClick={() => handleNavigate(AppView.DASHBOARD)}>
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/20">
            <span className="material-icons text-white">directions_run</span>
          </div>
          <span className="hidden lg:block font-display text-2xl font-bold text-primary dark:text-white">StrideSocial</span>
        </div>
        
        <nav className="flex-1 space-y-2 w-full">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`w-full flex items-center justify-center lg:justify-start gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${
                currentView === item.id 
                  ? 'bg-primary/10 dark:bg-white/10 text-primary dark:text-white shadow-sm' 
                  : 'text-primary/60 dark:text-white/60 hover:bg-white/20 dark:hover:bg-white/5 hover:text-primary dark:hover:text-white'
              }`}
            >
              <span className="material-icons">{item.mIcon}</span>
              <span className="hidden lg:block font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/20 space-y-2 w-full">
          <button 
            onClick={toggleTheme}
            className="w-full flex items-center justify-center lg:justify-start gap-4 px-4 py-3 text-primary/70 dark:text-white/70 hover:bg-white/20 dark:hover:bg-white/10 rounded-xl transition-all active:scale-95 group"
          >
            <span className="material-icons transition-transform group-hover:rotate-12">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
            <span className="hidden lg:block font-medium">Theme</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto space-y-6 pb-6 scroll-smooth">
        <header className="flex justify-between items-center px-2 py-4">
          <div className="animate-in fade-in slide-in-from-left-4 duration-700">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-1">
              Welcome back, {MOCK_USER.name.split(' ')[0]}
            </h1>
            <p className="text-white/80 font-medium text-sm md:text-base">
              Today is a beautiful day for a stride.
            </p>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button className="w-12 h-12 liquid-glass rounded-full flex items-center justify-center relative hover:scale-105 transition-all shadow-lg">
              <span className="material-icons text-primary dark:text-white">notifications</span>
              <span className="absolute top-3 right-3 w-2 h-2 bg-accent rounded-full border-2 border-white dark:border-background-dark"></span>
            </button>
            <div 
              className="flex items-center gap-3 p-1 pl-4 liquid-glass rounded-full shadow-lg cursor-pointer hover:bg-white/20 transition-all"
              onClick={() => handleNavigate(AppView.PROFILE)}
            >
              <span className="hidden md:block font-bold text-sm text-primary dark:text-white">{MOCK_USER.name}</span>
              <img alt="Profile" className="w-10 h-10 rounded-full border-2 border-primary/20 dark:border-white/30 object-cover" src={MOCK_USER.avatar} />
            </div>
          </div>
        </header>

        <div className="px-2">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
