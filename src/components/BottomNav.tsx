import React from 'react';
import { NavigationTab } from '../types';

interface BottomNavProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-[#020617]/90 backdrop-blur-2xl border-t border-slate-800 shadow-[0_-4px_25px_rgba(0,0,0,0.8)] transition-transform duration-300">
      {/* Home / My Vibes */}
      <button
        onClick={() => setActiveTab('home')}
        className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 active:scale-95 ${
          activeTab === 'home'
            ? 'bg-[#c3f400]/20 text-[#abd600] drop-shadow-[0_0_8px_rgba(171,214,0,0.5)]'
            : 'text-slate-400 hover:text-[#c3f400]'
        }`}
      >
        <span 
          className="material-symbols-outlined" 
          style={{ fontVariationSettings: activeTab === 'home' ? "'FILL' 1" : "'FILL' 0" }}
        >
          home
        </span>
        <span className="font-['Space_Mono'] text-[12px] font-bold mt-1">Home</span>
      </button>

      {/* Log */}
      <button
        onClick={() => setActiveTab('log')}
        className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 active:scale-95 ${
          activeTab === 'log'
            ? 'bg-[#c3f400]/20 text-[#abd600] drop-shadow-[0_0_8px_rgba(171,214,0,0.5)]'
            : 'text-slate-400 hover:text-[#c3f400]'
        }`}
      >
        <span 
          className="material-symbols-outlined" 
          style={{ fontVariationSettings: activeTab === 'log' ? "'FILL' 1" : "'FILL' 0" }}
        >
          add_circle
        </span>
        <span className="font-['Space_Mono'] text-[12px] font-bold mt-1">Log</span>
      </button>

      {/* AI Bestie */}
      <button
        onClick={() => setActiveTab('ai-bestie')}
        className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 active:scale-95 ${
          activeTab === 'ai-bestie'
            ? 'bg-[#c3f400]/20 text-[#abd600] drop-shadow-[0_0_8px_rgba(171,214,0,0.5)]'
            : 'text-slate-400 hover:text-[#c3f400]'
        }`}
      >
        <span 
          className="material-symbols-outlined" 
          style={{ fontVariationSettings: activeTab === 'ai-bestie' ? "'FILL' 1" : "'FILL' 0" }}
        >
          smart_toy
        </span>
        <span className="font-['Space_Mono'] text-[12px] font-bold mt-1">AI Bestie</span>
      </button>

      {/* Stats */}
      <button
        onClick={() => setActiveTab('stats')}
        className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 active:scale-95 ${
          activeTab === 'stats'
            ? 'bg-[#c3f400]/20 text-[#abd600] drop-shadow-[0_0_8px_rgba(171,214,0,0.5)]'
            : 'text-slate-400 hover:text-[#c3f400]'
        }`}
      >
        <span 
          className="material-symbols-outlined" 
          style={{ fontVariationSettings: activeTab === 'stats' ? "'FILL' 1" : "'FILL' 0" }}
        >
          leaderboard
        </span>
        <span className="font-['Space_Mono'] text-[12px] font-bold mt-1">Stats</span>
      </button>
    </nav>
  );
};
