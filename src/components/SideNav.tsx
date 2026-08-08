import React from 'react';
import { NavigationTab } from '../types';

interface SideNavProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  userXp?: number;
}

export const SideNav: React.FC<SideNavProps> = ({ activeTab, setActiveTab, userXp = 1200 }) => {
  return (
    <nav className="hidden md:flex fixed inset-y-0 left-0 z-[60] flex-col h-full w-80 border-r border-slate-800/80 shadow-2xl bg-[#020617]/95 backdrop-blur-2xl">
      {/* Profile / XP Banner */}
      <div className="p-6 border-b border-slate-800/60 flex flex-col gap-2">
        <div className="relative w-16 h-16">
          <img 
            className="w-16 h-16 rounded-2xl object-cover border-2 border-[#abd600] neon-glow-primary" 
            alt="Main Character Profile" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSab07bSo7kVcmmTobtCh7AuHCs2BysUAv4MIYo0VXy_J3EuleIud_bpiC4f7tAA7OHRMhQQGpq8Vh95KM14E8-qkqJAJEGdptkwP-TeK2WHJWD3nM2HkmYPAZP5eUU3sIx2NaVhiD8OfSiU3_3PlJ8AZG_OcyB1i3lEQj1xos3cnI1iup_hzE47CvGy7clB4lpiM07mHBLBkGAfctz1DCpdCcUikpHG5xC4KTuqRTRGEBv1ZoDN7LpA" 
          />
          <span className="absolute -bottom-1 -right-1 text-base">👑</span>
        </div>
        <h2 className="font-['Space_Grotesk'] text-[24px] font-bold text-[#abd600] mt-2 tracking-tight">
          Main Character
        </h2>
        <p className="font-['DM_Sans'] text-sm text-slate-400">Tier: Budget Boss</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-['Space_Mono'] text-xs font-bold text-[#6366f1] bg-[#6366f1]/15 px-2.5 py-0.5 rounded-full border border-[#6366f1]/30">
            {userXp.toLocaleString()} XP
          </span>
          <span className="text-[11px] text-slate-500 font-['Space_Mono']">Level {Math.floor(userXp / 500) + 1}</span>
        </div>
        
        {/* Visual XP Progress Bar */}
        <div className="mt-3 flex items-center gap-2 w-full pr-4">
          <div className="flex-1 h-1.5 bg-slate-900 border border-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#6366f1] to-[#818cf8] transition-all duration-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"
              style={{ width: `${(userXp % 500) / 5}%` }}
            ></div>
          </div>
          <span className="text-[10px] text-[#6366f1] font-['Space_Mono'] font-bold w-6 text-right">
            {Math.floor((userXp % 500) / 5)}%
          </span>
        </div>
      </div>

      {/* Navigation items */}
      <div className="flex-1 py-6 flex flex-col gap-2 px-3">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all duration-200 text-left border ${
            activeTab === 'home'
              ? 'bg-[#ff4b89] text-[#590026] border-[#ffb1c3] shadow-[0_0_20px_rgba(255,75,137,0.35)]'
              : 'text-slate-400 border-transparent hover:bg-slate-800/60 hover:text-white hover:border-slate-700/40'
          }`}
        >
          <span className="material-symbols-outlined">person</span>
          <span>My Vibes</span>
        </button>

        <button
          onClick={() => setActiveTab('log')}
          className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all duration-200 text-left border ${
            activeTab === 'log'
              ? 'bg-[#ff4b89] text-[#590026] border-[#ffb1c3] shadow-[0_0_20px_rgba(255,75,137,0.35)]'
              : 'text-slate-400 border-transparent hover:bg-slate-800/60 hover:text-white hover:border-slate-700/40'
          }`}
        >
          <span className="material-symbols-outlined">add_circle</span>
          <span>Quick Log</span>
        </button>

        <button
          onClick={() => setActiveTab('ai-bestie')}
          className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all duration-200 text-left border ${
            activeTab === 'ai-bestie'
              ? 'bg-[#ff4b89] text-[#590026] border-[#ffb1c3] shadow-[0_0_20px_rgba(255,75,137,0.35)]'
              : 'text-slate-400 border-transparent hover:bg-slate-800/60 hover:text-white hover:border-slate-700/40'
          }`}
        >
          <span className="material-symbols-outlined">smart_toy</span>
          <span>AI Money Bestie</span>
        </button>

        <button
          onClick={() => setActiveTab('stats')}
          className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all duration-200 text-left border ${
            activeTab === 'stats'
              ? 'bg-[#ff4b89] text-[#590026] border-[#ffb1c3] shadow-[0_0_20px_rgba(255,75,137,0.35)]'
              : 'text-slate-400 border-transparent hover:bg-slate-800/60 hover:text-white hover:border-slate-700/40'
          }`}
        >
          <span className="material-symbols-outlined">military_tech</span>
          <span>Stats & Badges</span>
        </button>

        <div className="mt-auto pt-4 border-t border-slate-800/60 space-y-1">
          <div className="p-4 bento-card text-xs text-slate-300 flex flex-col gap-1.5 border border-slate-800">
            <div className="flex justify-between items-center text-white font-bold">
              <span>Monthly Budget</span>
              <span className="text-[#abd600]">75% Safe</span>
            </div>
            <p className="text-[11px] text-slate-400">No impulse buys for 15 days straight!</p>
          </div>
        </div>
      </div>
    </nav>
  );
};
