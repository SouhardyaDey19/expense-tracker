import React, { useState } from 'react';
import { BadgeItem } from '../types';

interface StatsViewProps {
  badges: BadgeItem[];
  onApologizeClick: () => void;
  weeklySpendTotal?: number;
}

export const StatsView: React.FC<StatsViewProps> = ({
  badges,
  onApologizeClick,
  weeklySpendTotal = 420,
}) => {
  const [hoveredPoint, setHoveredPoint] = useState<{ day: string; amount: number; x: number; y: number } | null>(null);

  const chartPoints = [
    { day: 'M', amount: 40, x: 0, y: 40 },
    { day: 'T', amount: 35, x: 20, y: 45 },
    { day: 'W', amount: 85, x: 40, y: 25 },
    { day: 'T', amount: 60, x: 60, y: 35 },
    { day: 'F', amount: 110, x: 80, y: 10 },
    { day: 'S', amount: 90, x: 100, y: 20 },
  ];

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 md:px-6 py-6 pt-20 pb-28 md:pb-8 grid grid-cols-1 md:grid-cols-8 gap-4 md:gap-6 relative z-10">
      {/* Header Section */}
      <div className="col-span-1 md:col-span-8 flex flex-col gap-1 mb-2">
        <h1 className="font-['Space_Grotesk'] text-[32px] md:text-[48px] font-bold text-[#abd600] tracking-tight">
          Stats & Streaks
        </h1>
        <p className="font-['DM_Sans'] text-base md:text-lg text-slate-400">
          Tracking your financial aura. ✨
        </p>
      </div>

      {/* Chart Bento Card */}
      <div className="col-span-1 md:col-span-8 lg:col-span-5 bento-card p-6 md:p-8 flex flex-col gap-4 relative overflow-hidden group border-slate-700/60 hover:border-[#abd600]/40 transition-all duration-300">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="font-['Space_Grotesk'] text-[24px] md:text-[28px] font-bold text-white">
              Spending Vibes
            </h2>
            <p className="font-['Space_Mono'] text-[11px] font-bold text-slate-400 mt-1 tracking-widest uppercase">
              THIS WEEK
            </p>
          </div>
          <div className="text-right">
            <p className="font-['Space_Grotesk'] text-[28px] md:text-[36px] font-bold text-[#abd600] neon-text-primary">
              -${weeklySpendTotal}
            </p>
            <p className="font-['Space_Mono'] text-[11px] font-bold text-[#ff4b89] mt-1 tracking-wider">
              +15% VS LAST WK
            </p>
          </div>
        </div>

        {/* Mock Chart Area (SVG) */}
        <div className="w-full h-52 mt-2 relative bg-slate-900/80 rounded-2xl p-3 border border-slate-800">
          {/* Grid Lines */}
          <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
            <div className="border-b border-slate-400 w-full h-0"></div>
            <div className="border-b border-slate-400 w-full h-0"></div>
            <div className="border-b border-slate-400 w-full h-0"></div>
            <div className="border-b border-slate-400 w-full h-0"></div>
          </div>

          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 50">
            <defs>
              <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Line */}
            <polyline
              className="animated-chart-line drop-shadow-[0_0_8px_rgba(195,244,0,0.8)] transition-all duration-500"
              fill="none"
              filter="url(#neon-glow)"
              points="0,40 20,45 40,25 60,35 80,10 100,20"
              stroke="#c3f400"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />

            {/* Data Points */}
            {chartPoints.map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r={hoveredPoint?.day === pt.day ? 3.5 : 2}
                fill="#020617"
                stroke="#c3f400"
                strokeWidth="1.5"
                className="cursor-pointer hover:r-4 transition-all duration-200"
                onMouseEnter={() => setHoveredPoint(pt)}
                onMouseLeave={() => setHoveredPoint(null)}
              />
            ))}
          </svg>

          {/* Interactive Tooltip */}
          {hoveredPoint && (
            <div
              className="absolute bg-slate-900 border border-[#c3f400] text-xs px-2.5 py-1 rounded-xl text-white font-['Space_Mono'] pointer-events-none shadow-xl -translate-x-1/2 -translate-y-full"
              style={{ left: `${hoveredPoint.x}%`, top: `${(hoveredPoint.y / 50) * 100}%` }}
            >
              Day {hoveredPoint.day}: ${hoveredPoint.amount}
            </div>
          )}

          {/* X Axis Labels */}
          <div className="absolute bottom-1 left-0 w-full flex justify-between px-4 pointer-events-none">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
              <span key={idx} className="font-['Space_Mono'] text-[10px] font-bold text-slate-400">
                {day}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Badges Bento Area */}
      <div className="col-span-1 md:col-span-8 lg:col-span-3 flex flex-col gap-3">
        <h3 className="font-['Space_Grotesk'] text-[22px] font-bold text-white mt-2 lg:mt-0">
          Flex Board
        </h3>

        {badges.map((badge) => {
          if (!badge.isUnlocked) {
            return (
              <div
                key={badge.id}
                className="bento-card rounded-2xl p-4 flex items-center gap-4 opacity-50 grayscale cursor-not-allowed border-slate-800"
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-800/80 flex items-center justify-center text-xl text-slate-400">
                  <span className="material-symbols-outlined">lock</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-['DM_Sans'] text-base font-bold text-white">{badge.title}</h4>
                  <p className="font-['Space_Mono'] text-[11px] text-slate-400">{badge.subtitle}</p>
                </div>
                {badge.progressPercent !== undefined && (
                  <div className="w-14 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-600"
                      style={{ width: `${badge.progressPercent}%` }}
                    ></div>
                  </div>
                )}
              </div>
            );
          }

          return (
            <div
              key={badge.id}
              className={`bento-card rounded-2xl p-4 flex items-center gap-4 hover:border-[#abd600] transition-all cursor-pointer group ${
                badge.isCompleted ? 'border-[#ff4b89]/40' : 'border-slate-800'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                {badge.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-['DM_Sans'] text-base font-bold text-white">{badge.title}</h4>
                <p className="font-['Space_Mono'] text-[11px] text-slate-400">{badge.subtitle}</p>
              </div>
              {badge.isCompleted ? (
                <span className="material-symbols-outlined text-[#ff4b89]">check_circle</span>
              ) : (
                <span className="material-symbols-outlined text-slate-600 group-hover:text-[#abd600] transition-colors">
                  chevron_right
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Hype / Roasty Notification Bento Card */}
      <div className="col-span-1 md:col-span-8 bento-card p-6 bg-[#ff4b89]/10 border border-[#ff4b89]/50 mt-2 flex flex-col md:flex-row items-center gap-6 justify-between neon-glow-secondary">
        <div className="flex items-center gap-4">
          <div className="text-4xl animate-bounce">🏝️💸</div>
          <div>
            <h4 className="font-['Space_Grotesk'] text-[22px] font-bold text-[#ff4b89] uppercase tracking-wide">
              VIBE CHECK
            </h4>
            <p className="font-['DM_Sans'] text-sm md:text-base text-slate-300 mt-1">
              Your bank account called... it needs a vacation from you.
            </p>
          </div>
        </div>

        <button
          onClick={onApologizeClick}
          className="w-full md:w-auto px-6 py-3 rounded-2xl border border-[#ff4b89] text-[#ff4b89] font-['Space_Mono'] text-xs font-bold hover:bg-[#ff4b89] hover:text-[#590026] transition-all duration-200 neon-glow-pink active:scale-95 whitespace-nowrap"
        >
          APOLOGIZE TO WALLET
        </button>
      </div>
    </div>
  );
};
