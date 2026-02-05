
import React from 'react';
import { Achievement } from './types';

export const COLORS = {
  primary: '#0E4D44', 
  accent: '#D9522B', 
  backgroundLight: '#F4F7F6',
  backgroundDark: '#0A1A18',
};

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { 
    id: '1', 
    title: 'Early Bird', 
    icon: 'wb_twilight', 
    description: '5 Walks before 7 AM', 
    unlockedAt: '2023-10-01', 
    tier: 'gold',
    progress: 100,
    xpValue: 500,
    colorClass: 'from-amber-400/20 to-orange-500/10 border-amber-500/30 text-amber-600' 
  },
  { 
    id: '2', 
    title: 'Local Legend', 
    icon: 'location_on', 
    description: 'Most active in Midtown', 
    unlockedAt: '2023-10-05', 
    tier: 'silver',
    progress: 100,
    xpValue: 250,
    colorClass: 'from-slate-300/20 to-slate-500/10 border-slate-400/30 text-slate-500' 
  },
  { 
    id: '3', 
    title: 'Speedster', 
    icon: 'bolt', 
    description: 'Pace under 9\'00"/km', 
    tier: 'bronze',
    progress: 75,
    xpValue: 150,
    colorClass: 'from-orange-400/20 to-red-500/10 border-orange-500/30 text-orange-600' 
  },
  { 
    id: '4', 
    title: 'Social Butterfly', 
    icon: 'groups', 
    description: 'Join 10 group walks', 
    tier: 'platinum',
    progress: 20,
    xpValue: 1000,
    colorClass: 'from-cyan-400/20 to-blue-600/10 border-cyan-500/30 text-cyan-600' 
  },
];

export const MOCK_USER = {
  id: 'u1',
  name: 'Alex Johnson',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbWyf4sEnBeeZEWSgpaVy4pywBvXbMwD9Sx_aehn9NpKCpVicqlsrjm15gI-nHdsi6VVCL8iyH-O_MZ5dTAIrB9tDDAMY9IAOiqz__Yyet_ajk9z84PG3Axvj2B68lBKYSgoG5U15KZ7qqSujyO5QY225UHJZpMbpJeeJsbywEAqNikWxuIKu7BoBsPtoygih2r5n9qxE_3YHFrSj_jc7boRXaG-RlLTab4draRDtrXo2tbR3yZ4boc8rLgcxWIbjNxdlZhgqv5bEo',
  dailyGoal: 10000,
  currentSteps: 8432,
  streak: 7,
  achievements: INITIAL_ACHIEVEMENTS
};

export const MOCK_GROUP_WALKS = [
  { id: 'g1', title: 'Riverside Morning Stroll', organizer: 'Sarah J.', startTime: 'Tomorrow, 08:30 AM', participants: 12, interestedCount: 42, distance: 3.2, location: { lat: 0, lng: 0, name: 'Central Park North' } },
  { id: 'g2', title: 'Downtown Commuter Pack', organizer: 'Mike L.', startTime: 'Today, 05:15 PM', participants: 28, interestedCount: 156, distance: 1.8, location: { lat: 0, lng: 0, name: 'Union Square' } },
];

export const MOCK_ROUTES = [
  { id: 'r1', title: 'Redwood Trail', distance: '4.2 mi', tags: 'Hilly • Forest • Moderate', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBF00-ET7xXLZ7yEW2V61Ar_6fP-eNP1Vn8jVGzCF432sedfMfvnJpY-1fKYYptR1nGYGTQeM9EX_9Ni6hweHpKqGJVpldtkUk9HXQLZpn6JaGsrpRGO38jEKa_sUiSJktbe629dFlkkvW9-NVi-1C8bXL5h0zeNatVsYn0YfEm-mZwqgQf8_xBOvRUhQ25iZUek8fBZg6Vdv1sg9OFxz2E-X9wxGzV1uVxc8N8UQw2B1dbn3YZigk1N7Ul4AEXqKaSUXhrwrRYFaZC' },
  { id: 'r2', title: 'Sunset Boulevard', distance: '2.5 mi', tags: 'Flat • City • Easy', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYmVOwYVol-pKGEqYHNJOFDJSoeZJmc_3Jiy7YXMKgT00nCfr_hn2k3fZNQ21ApEBGG6MhjRMo487x9B7R_zfK8xPXgjlFQiafKwNq9Ubj6oZV4cqqgOoqu6zJjexRUTevNEu4mZOSbvcwzY5e9X1R_d9F0Lc5JtF6MH3xmHOSsy9HhRnaMa33kmn0EWF-G-uVjkJ9rsLg6jSuhiLOKPWkHNL7F9CpVicqlsrjm15gI-nHdsi6VVCL8iyH-O_MZ5dTAIrB9tDDAMY9IAOiqz__Yyet_ajk9z84PG3Axvj2B68lBKYSgoG5U15KZ7qqSujyO5QY225UHJZpMbpJeeJsbywEAqNikWxuIKu7BoBsPtoygih2r5n9qxE_3YHFrSj_jc7boRXaG-RlLTab4draRDtrXo2tbR3yZ4boc8rLgcxWIbjNxdlZhgqv5bEo' },
  { id: 'r3', title: 'Lake Loop', distance: '3.8 mi', tags: 'Paved • Scenic • Easy', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA74mIOTPW3LilyfODkMWWrgu8e5-Ls4GQw8hpu8kQ-1DKz0CNt7IJj_eTAwNUMSu50rKYWASUKyyDmDF_X0t8_vluZhBqSny0gBxTZUi8cPGpQrN_2OsK1_SMIntfmE8oQKPuuXk2sEMf36EYG8u-7G7YawLYKjJILWaGdG211_nLXlTIg0RDgYCVJ5RsQLlRpEfrIAtz4yfMOE8uDpPRC5mwR-o0Io4l5CynEHH2kwZF1VhI6KqGmy502PX5xQs05IvaFP6X66F0F' },
  { id: 'r4', title: 'Alpine Ascent', distance: '5.1 mi', tags: 'Steep • Nature • Hard', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArpILWoDlgi3xWqP-T3agkY6ijpyN38KwwNikYecheayyHyY4QaNvThXrp5_ASeevjSjepzk3ePwkZOA-otoorZvJFqZD4_V1rktygxEF4OoM916YgZunMI166_PIRO9GVlDqQMof92Ev3hiJcuIFvAXOyqUL36CgbfQRD06Wp7RULWpBmvkIYmVmNbAv_d2CdEhP_f132TJcPvMEN1WQs4fV29WdiUQ53S39qV5c3mvOJ9ajAJyagdk2p-AxWiRV4olq-srWd5Gi2' }
];

// Emptying the active friends list for the empty state demonstration
export const MOCK_FRIENDS_ACTIVE = [];
