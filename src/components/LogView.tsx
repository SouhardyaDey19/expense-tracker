import React, { useState } from 'react';
import { Category, Transaction } from '../types';
import { CATEGORIES } from '../data/mockData';

interface LogViewProps {
  onAddTransaction: (newTx: Omit<Transaction, 'id' | 'timestamp'>) => void;
  onSuccessLog?: () => void;
}

export const LogView: React.FC<LogViewProps> = ({ onAddTransaction, onSuccessLog }) => {
  const [currentAmountStr, setCurrentAmountStr] = useState<string>('0');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(CATEGORIES[0]);
  const [customTitle, setCustomTitle] = useState<string>('');
  const [showSuccessToast, setShowSuccessToast] = useState<boolean>(false);

  const WARNING_THRESHOLD = 50.0;
  const numAmount = parseFloat(currentAmountStr || '0');
  const isHighAmount = numAmount > WARNING_THRESHOLD;
  const canLog = numAmount > 0 && selectedCategory !== null;

  const handleKeypadPress = (val: string) => {
    if (val === '.' && currentAmountStr.includes('.')) return;
    if (currentAmountStr.replace('.', '').length >= 6) return;

    if (currentAmountStr === '0' && val !== '.') {
      setCurrentAmountStr(val);
    } else {
      setCurrentAmountStr((prev) => prev + val);
    }
  };

  const handleDeletePress = () => {
    if (currentAmountStr.length > 1) {
      setCurrentAmountStr((prev) => prev.slice(0, -1));
    } else {
      setCurrentAmountStr('0');
    }
  };

  const handleLogIt = () => {
    if (!canLog || !selectedCategory) return;

    const title = customTitle.trim() || `${selectedCategory.name} Vibe`;

    onAddTransaction({
      title,
      category: selectedCategory.name,
      amount: numAmount,
      type: 'expense',
      hashtag: selectedCategory.hashtag,
      icon: selectedCategory.emoji,
    });

    // Reset state & show feedback
    setShowSuccessToast(true);
    setCurrentAmountStr('0');
    setCustomTitle('');

    setTimeout(() => {
      setShowSuccessToast(false);
      if (onSuccessLog) onSuccessLog();
    }, 1200);
  };

  return (
    <div className="flex-1 flex flex-col pt-20 pb-28 md:pb-8 px-4 md:px-6 max-w-[600px] mx-auto w-full relative z-10 min-h-[calc(100vh-80px)]">
      {/* Background ambient glow */}
      <div className="absolute top-10 left-[-10%] w-[50vw] h-[50vw] max-w-[300px] max-h-[300px] rounded-full bg-[#ff4b89] opacity-15 blur-[100px] pointer-events-none"></div>

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 glass-panel border-[#abd600] bg-[#abd600]/20 text-[#abd600] px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <span className="text-2xl">⚡</span>
          <div>
            <p className="font-['Space_Grotesk'] font-bold text-sm">Vibe Logged, Bestie!</p>
            <p className="font-['DM_Sans'] text-xs text-white">${numAmount.toFixed(2)} added to history</p>
          </div>
        </div>
      )}

      {/* Vibe Check Warning Alert */}
      <div
        className={`bento-card border-[#ff4b89]/50 bg-[#ff4b89]/10 rounded-2xl p-4 mb-4 flex items-start gap-3 transition-all duration-300 ${
          isHighAmount
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-4 pointer-events-none h-0 p-0 mb-0 overflow-hidden'
        }`}
      >
        <span className="text-2xl animate-pulse">🚨</span>
        <div>
          <p className="font-['Space_Grotesk'] font-bold text-[#ffd9e0] text-sm md:text-base">
            Rethink that venti latte, bestie? ☕️💔
          </p>
          <p className="font-['DM_Sans'] text-xs md:text-sm text-slate-300 mt-0.5">
            Your budget is crying rn. You sure about this ${numAmount.toFixed(2)}?
          </p>
        </div>
      </div>

      {/* Amount Display */}
      <div className="flex-1 flex flex-col items-center justify-center py-6">
        <div className="relative w-full text-center">
          <span className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 font-['Space_Grotesk'] text-[36px] md:text-[48px] font-bold text-slate-500 opacity-60">
            $
          </span>
          <input
            className={`w-full bg-transparent border-none text-center font-['Space_Grotesk'] text-[56px] md:text-[64px] font-bold focus:ring-0 tracking-tighter ${
              isHighAmount ? 'text-[#ffd9e0]' : numAmount > 0 ? 'text-white' : 'text-slate-600'
            }`}
            readOnly
            style={{ lineHeight: 1, outline: 'none' }}
            type="text"
            value={parseFloat(currentAmountStr || '0').toFixed(2)}
          />
        </div>

        {/* Amount Underline */}
        <div className="w-full max-w-[200px] h-[3px] bg-slate-800 mt-4 relative rounded-full overflow-hidden">
          <div
            className={`absolute inset-0 transition-all duration-300 ${
              isHighAmount ? 'bg-[#ff4b89] shadow-[0_0_10px_rgba(255,75,137,0.8)]' : 'bg-[#abd600] shadow-[0_0_10px_rgba(171,214,0,0.8)]'
            }`}
            style={{ width: numAmount > 0 ? '100%' : '0%' }}
          ></div>
        </div>

        {/* Optional Custom Note Input */}
        <input
          type="text"
          placeholder="Add title/note (e.g., Late Night Munchies)..."
          value={customTitle}
          onChange={(e) => setCustomTitle(e.target.value)}
          className="mt-4 w-full max-w-[320px] bg-slate-900/80 border border-slate-700/60 rounded-xl px-4 py-2 text-xs text-center text-white placeholder-slate-500 focus:outline-none focus:border-[#abd600]"
        />
      </div>

      {/* Category Bubbles */}
      <div className="mb-6">
        <h3 className="font-['Space_Mono'] text-xs font-bold text-slate-400 mb-3 uppercase tracking-widest pl-1">
          Select Vibe
        </h3>
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2 px-1">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory?.id === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat)}
                className={`bento-card rounded-full px-5 py-2.5 flex items-center gap-2 whitespace-nowrap transition-all active:scale-95 group border ${
                  isSelected
                    ? 'border-[#ff4b89] bg-[#ff4b89]/20 text-white shadow-[0_0_15px_rgba(255,75,137,0.4)]'
                    : 'border-slate-800 text-slate-300 hover:border-[#abd600]'
                }`}
              >
                <span className="text-xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
                <span className="font-['DM_Sans'] text-sm font-bold">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-3 gap-3 mb-6 max-w-[400px] mx-auto w-full">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0'].map((digit) => (
          <button
            key={digit}
            onClick={() => handleKeypadPress(digit)}
            className="bento-card rounded-2xl h-14 md:h-16 font-['Space_Grotesk'] text-[24px] font-bold text-white hover:bg-slate-800/80 transition-colors active:scale-95 flex items-center justify-center border border-slate-800"
          >
            {digit}
          </button>
        ))}
        <button
          onClick={handleDeletePress}
          className="bento-card rounded-2xl h-14 md:h-16 text-slate-400 hover:text-[#ffd9e0] hover:bg-slate-800/80 transition-colors active:scale-95 flex items-center justify-center border border-slate-800"
        >
          <span className="material-symbols-outlined">backspace</span>
        </button>
      </div>

      {/* Log Action Button */}
      <div className="mt-auto max-w-[400px] mx-auto w-full">
        <button
          onClick={handleLogIt}
          disabled={!canLog}
          className={`w-full font-['Space_Grotesk'] font-bold text-lg md:text-xl py-4 rounded-xl border transition-all duration-300 flex justify-center items-center gap-2 ${
            canLog
              ? 'bg-[#ff4b89] text-[#590026] border-[#ffb1c3] neon-glow-pink-intense pulse-pink cursor-pointer active:scale-95'
              : 'bg-[#ff4b89]/40 text-[#590026]/50 border-[#ffb1c3]/20 opacity-50 cursor-not-allowed'
          }`}
        >
          <span>Log It</span>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            electric_bolt
          </span>
        </button>
      </div>
    </div>
  );
};
