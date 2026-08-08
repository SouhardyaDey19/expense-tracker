import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Transaction, NavigationTab } from '../types';

interface HomeViewProps {
  transactions: Transaction[];
  totalBalance: number;
  streakDays: number;
  setActiveTab: (tab: NavigationTab) => void;
  onOpenSeeAll: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  transactions,
  totalBalance,
  streakDays,
  setActiveTab,
  onOpenSeeAll,
}) => {
  const recentList = transactions.slice(0, 3);

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-6 grid grid-cols-1 md:grid-cols-8 gap-4 md:gap-6 relative z-10 pt-20 pb-28 md:pb-8">
      {/* Top Section: Vibe Status & Total Balance */}
      <div className="col-span-1 md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {/* Vibe Level Header Bento Card */}
        <div className="bento-card p-6 md:p-8 flex flex-col justify-center relative overflow-hidden group hover:border-[#abd600]/50 transition-all duration-300">
          <div className="absolute -right-10 -top-10 w-48 h-48 bg-[#6366f1]/15 rounded-full blur-[90px] pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#abd600]/10 rounded-full blur-[70px] pointer-events-none"></div>
          <h3 className="font-['Space_Mono'] text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3">
            Current Vibe
          </h3>
          <div className="flex items-center gap-4 relative z-10">
            <motion.span 
              whileHover={{ scale: 1.2, rotate: 10 }}
              aria-label="fire" 
              className="text-5xl md:text-6xl animate-bounce cursor-pointer inline-block" 
              role="img"
            >
              🔥
            </motion.span>
            <div>
              <h2 className="font-['Space_Grotesk'] text-[34px] md:text-[44px] font-bold text-[#abd600] neon-text-primary leading-tight tracking-tight">
                Budget Boss
              </h2>
              <p className="font-['DM_Sans'] text-sm md:text-base text-slate-300 mt-1">
                You're crushing it rn. Keep that energy.
              </p>
            </div>
          </div>
        </div>

        {/* Total Balance Bento Card */}
        <div className="bento-card p-6 md:p-8 relative overflow-hidden flex flex-col justify-between group hover:border-[#ff4b89]/50 transition-all duration-300">
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#ff4b89]/15 rounded-full blur-[90px] pointer-events-none"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <h3 className="font-['Space_Mono'] text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">
                Total Balance
              </h3>
              <p className="font-['Space_Grotesk'] text-[36px] md:text-[42px] font-bold text-white tracking-tight">
                ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            {/* Money Bestie Shortcut */}
            <button 
              onClick={() => setActiveTab('ai-bestie')}
              className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700/60 flex items-center justify-center hover:border-[#abd600] transition-all duration-200 group active:scale-95 shadow-[0_0_15px_rgba(171,214,0,0.15)]"
              title="Chat with AI Money Bestie"
            >
              <span className="material-symbols-outlined text-[#abd600] group-hover:scale-110 transition-transform">
                smart_toy
              </span>
            </button>
          </div>

          <div className="mt-6 flex items-center gap-3 relative z-10">
            <div className="flex-1 h-3 bg-slate-900 border border-slate-800 rounded-full overflow-hidden p-0.5">
              <div 
                className="h-full bg-[#abd600] neon-glow-primary transition-all duration-500 rounded-full"
                style={{ width: '75%' }}
              ></div>
            </div>
            <span className="font-['Space_Mono'] text-xs font-bold text-[#abd600]">75% Safe</span>
          </div>
        </div>
      </div>

      {/* Middle Section: Streak & Recent Vibes */}
      <div className="col-span-1 md:col-span-8 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 mt-2">
        {/* Spending Streak Bento Card */}
        <div className="lg:col-span-5 bento-card p-6 md:p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#6366f1]/10 rounded-full blur-[80px] pointer-events-none"></div>
          <h3 className="font-['Space_Mono'] text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-6 w-full text-left">
            Streak Energy
          </h3>
          <div className="relative w-48 h-48 flex items-center justify-center z-10">
            <svg className="w-full h-full" viewBox="0 0 120 120">
              {/* Background Circle */}
              <circle cx="60" cy="60" fill="none" r="54" stroke="#1e293b" strokeWidth="8"></circle>
              {/* Progress Circle */}
              <circle
                className="progress-ring__circle"
                cx="60"
                cy="60"
                fill="none"
                filter="drop-shadow(0 0 8px rgba(171,214,0,0.6))"
                r="54"
                stroke="#abd600"
                strokeDasharray="339.292"
                strokeDashoffset={339.292 - (339.292 * (streakDays / 30))}
                strokeLinecap="round"
                strokeWidth="8"
              ></circle>
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="font-['Space_Grotesk'] text-[42px] font-bold text-[#abd600] neon-text-primary">
                {streakDays}
              </span>
              <span className="font-['Space_Mono'] text-[11px] font-bold text-slate-400 uppercase tracking-wider">Days Clean</span>
            </div>
          </div>
          <p className="font-['DM_Sans'] text-sm md:text-base text-slate-300 mt-6 max-w-[85%] z-10">
            Halfway through the month and no impulse buys. Big flex.
          </p>
        </div>

        {/* Recent Vibes List Bento Card */}
        <div className="lg:col-span-7 bento-card p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-['Space_Mono'] text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                Recent Vibes
              </h3>
              <button
                onClick={onOpenSeeAll}
                className="font-['Space_Mono'] text-[11px] font-bold text-[#abd600] hover:text-white transition-colors flex items-center gap-1 group"
              >
                <span>See All</span>
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>

            <motion.div 
              className="flex flex-col gap-3"
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.1 } }
              }}
              initial="hidden"
              animate="show"
            >
              {recentList.map((tx) => {
                const isExpense = tx.type === 'expense';
                return (
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      show: { opacity: 1, y: 0 }
                    }}
                    key={tx.id}
                    className="flex items-center justify-between p-4 bg-slate-900/60 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-800 flex items-center justify-center rounded-2xl text-2xl group-hover:scale-110 transition-transform border border-slate-700/40">
                        {tx.icon}
                      </div>
                      <div>
                        <p className="font-['Space_Grotesk'] text-[18px] font-bold text-white">
                          {tx.title}
                        </p>
                        <span className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-['Space_Mono'] font-bold mt-1 ${
                          isExpense 
                            ? 'border-[#ff4b89]/40 text-[#ff4b89] bg-[#ff4b89]/10' 
                            : 'border-[#abd600]/40 text-[#abd600] bg-[#abd600]/10'
                        }`}>
                          {tx.hashtag}
                        </span>
                      </div>
                    </div>

                    <p className={`font-['Space_Grotesk'] text-[22px] font-bold ${
                      isExpense ? 'text-[#ff4b89]' : 'text-[#abd600]'
                    }`}>
                      {isExpense ? `-$${tx.amount.toFixed(2)}` : `+$${tx.amount.toFixed(2)}`}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          <button 
            onClick={() => setActiveTab('log')}
            className="mt-6 w-full py-3.5 bg-slate-900 hover:bg-slate-800 border border-[#abd600]/40 hover:border-[#abd600] rounded-2xl text-[#abd600] font-['Space_Mono'] text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(171,214,0,0.1)] active:scale-[0.99]"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Log New Spending Vibe
          </button>
        </div>
      </div>
    </div>
  );
};
