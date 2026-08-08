import React, { useState } from 'react';

interface ApologizeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApologizeSuccess: (xpGained: number) => void;
}

export const ApologizeModal: React.FC<ApologizeModalProps> = ({
  isOpen,
  onClose,
  onApologizeSuccess,
}) => {
  const [selectedPledge, setSelectedPledge] = useState<string>('');
  const [isApologized, setIsApologized] = useState<boolean>(false);

  if (!isOpen) return null;

  const pledges = [
    "I promise to skip DoorDash for 3 days straight 🚪",
    "I will make coffee at home instead of $8 matcha lattes ☕",
    "I will wait 24 hours before buying anything over $30 ⏳",
    "Forgive me wallet, I was weak. I'm locking in now fr 😭🔒",
  ];

  const handleApologize = () => {
    if (!selectedPledge) return;
    setIsApologized(true);

    setTimeout(() => {
      onApologizeSuccess(50);
      setIsApologized(false);
      setSelectedPledge('');
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bento-card w-full max-w-md rounded-3xl p-6 border border-[#ff4b89]/60 neon-glow-secondary shadow-2xl relative text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
        >
          ✕
        </button>

        {isApologized ? (
          <div className="py-8 flex flex-col items-center gap-3 animate-in zoom-in duration-300">
            <span className="text-6xl animate-bounce">💖💳</span>
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-[#abd600]">
              Apology Accepted!
            </h2>
            <p className="font-['DM_Sans'] text-sm text-slate-300">
              Your wallet forgives you bestie. You earned <span className="text-[#00dbe9] font-bold">+50 XP</span>!
            </p>
          </div>
        ) : (
          <div>
            <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-[#ff4b89]/20 border border-[#ff4b89] flex items-center justify-center text-3xl">
              💸
            </div>

            <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-white mb-1">
              Apologize To Wallet
            </h2>
            <p className="font-['DM_Sans'] text-xs text-slate-400 mb-5">
              Make a sacred pledge to your bank account to restore your financial aura.
            </p>

            <div className="space-y-2 mb-6 text-left">
              {pledges.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedPledge(p)}
                  className={`w-full p-3 rounded-2xl border text-xs font-['DM_Sans'] transition-all text-left flex items-center gap-3 ${
                    selectedPledge === p
                      ? 'border-[#ff4b89] bg-[#ff4b89]/20 text-white font-bold'
                      : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-[#abd600]'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedPledge === p ? 'border-[#ff4b89] bg-[#ff4b89]' : 'border-slate-600'
                  }`}>
                    {selectedPledge === p && <span className="text-[10px] text-white">✓</span>}
                  </span>
                  <span>{p}</span>
                </button>
              ))}
            </div>

            <button
              onClick={handleApologize}
              disabled={!selectedPledge}
              className={`w-full py-3.5 rounded-2xl font-['Space_Grotesk'] font-bold text-sm uppercase tracking-wider transition-all duration-200 ${
                selectedPledge
                  ? 'bg-[#ff4b89] text-slate-950 border border-[#ffb1c3] neon-glow-pink cursor-pointer active:scale-95'
                  : 'bg-slate-800 text-slate-500 opacity-50 cursor-not-allowed'
              }`}
            >
              Forgive Me Wallet 🙏 (+50 XP)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
