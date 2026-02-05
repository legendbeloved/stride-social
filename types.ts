
export interface User {
  id: string;
  name: string;
  avatar: string;
  dailyGoal: number;
  currentSteps: number;
  streak: number;
  achievements: Achievement[];
}

export type AchievementTier = 'bronze' | 'silver' | 'gold' | 'platinum';

export interface Achievement {
  id: string;
  title: string;
  icon: string;
  description: string;
  unlockedAt?: string;
  tier: AchievementTier;
  progress: number; // 0 to 100
  xpValue: number;
  colorClass: string;
}

export interface Walk {
  id: string;
  title: string;
  distance: number; // km
  steps: number;
  duration: number; // minutes
  date: string;
  type: 'solo' | 'group';
}

export interface GroupWalk {
  id: string;
  title: string;
  organizer: string;
  startTime: string;
  participants: number;
  interestedCount: number;
  distance: number;
  location: { lat: number; lng: number; name: string };
}

export enum AppView {
  DASHBOARD = 'dashboard',
  COMMUNITY = 'community',
  ACTIVITY = 'activity',
  STATS = 'stats',
  PROFILE = 'profile'
}
