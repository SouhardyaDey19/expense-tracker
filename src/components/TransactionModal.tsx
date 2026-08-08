import React, { useState } from 'react';
import { Transaction } from '../types';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

export const TransactionModal: React.FC<TransactionModalProps> = ({
  isOpen,
  onClose,
  transactions,
  onDeleteTransaction,
}) => {
  const [filter, setFilter] = useState<'all' | 'expense' | 'income'>('all');
  const [search, setSearch] = useState<string>('');

  if (!isOpen) return null;

  const filtered = transactions.filter((tx) => {
    if (filter !== 'all' && tx.type !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        tx.title.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q) ||
        tx.hashtag.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bento-card w-full max-w-lg rounded-3xl p-6 border border-slate-700/80 shadow-2xl flex flex-col max-h-[85vh] relative">
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-800">
          <div>
            <h2 className="font-['Space_Grotesk'] text-xl font-bold text-white">All Spending Vibes</h2>
            <p className="font-['DM_Sans'] text-xs text-slate-400">History of your cash flow</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Filter controls */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Search vibes (#Survival, Boba, etc)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#abd600]"
          />

          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
            {(['all', 'expense', 'income'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-2.5 py-1 text-[11px] font-['Space_Mono'] font-bold rounded-lg capitalize transition-colors ${
                  filter === type
                    ? 'bg-[#abd600] text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto space-y-3 no-scrollbar pr-1">
          {filtered.length === 0 ? (
            <div className="text-center py-10 text-slate-500 font-['Space_Mono'] text-xs">
              No vibes found matching filter!
            </div>
          ) : (
            filtered.map((tx) => {
              const isExpense = tx.type === 'expense';
              return (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-3.5 bg-slate-900/60 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-800 flex items-center justify-center rounded-2xl text-xl">
                      {tx.icon}
                    </div>
                    <div>
                      <p className="font-['Space_Grotesk'] font-bold text-sm text-white">{tx.title}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="font-['Space_Mono'] text-[10px] text-slate-400">{tx.timestamp}</span>
                        <span className={`px-2 py-0.2 rounded-full text-[10px] font-['Space_Mono'] font-bold ${
                          isExpense ? 'bg-[#ff4b89]/20 text-[#ff4b89]' : 'bg-[#abd600]/20 text-[#abd600]'
                        }`}>
                          {tx.hashtag}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`font-['Space_Grotesk'] font-bold text-base ${
                      isExpense ? 'text-[#ff4b89]' : 'text-[#abd600]'
                    }`}>
                      {isExpense ? `-$${tx.amount.toFixed(2)}` : `+$${tx.amount.toFixed(2)}`}
                    </span>
                    <button
                      onClick={() => onDeleteTransaction(tx.id)}
                      className="text-slate-500 hover:text-[#ff4b89] p-1 transition-colors"
                      title="Delete log"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
