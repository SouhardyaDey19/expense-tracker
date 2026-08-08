import React, { useState } from 'react';

interface HeaderProps {
  onNotificationClick?: () => void;
  unreadCount?: number;
}

export const Header: React.FC<HeaderProps> = ({ onNotificationClick, unreadCount = 2 }) => {
  const [showNotificationModal, setShowNotificationModal] = useState(false);

  const handleBellClick = () => {
    setShowNotificationModal(!showNotificationModal);
    if (onNotificationClick) onNotificationClick();
  };

  return (
    <>
      <header className="fixed top-0 w-full md:w-[calc(100%-20rem)] md:ml-80 bg-[#020617]/80 backdrop-blur-xl border-b border-slate-800/80 z-50 flex justify-between items-center px-5 h-16 transition-all duration-200">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img 
              className="w-10 h-10 rounded-full border border-[#abd600]/40 bg-slate-900 object-cover" 
              alt="VibeCheck Robot Mascot" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOFS-FHWi6WcnfVD6WtF1sdY1fSk3jK478rvK-0stVqZ1O7Jw7NKMs0Nxbd5F5cSPHcpDTzKaktjVatptkhfRhBIrkbhR2tuTKWDpDg9tSSmyarLA-mR2eON6FCEIwImK-fB7bPpiMS5F571qn5PfIk1y5oyjNcF5qA7-6iNHW3-gZ-IDXES7cqpwGekhQ0GSss7rx-A6pgnMNnXVmHA59vdWFklhLsPxOcemttfbIW44CwZdqeG2LFQ" 
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#abd600] rounded-full border-2 border-[#020617]"></span>
          </div>
          <h1 className="font-['Space_Grotesk'] text-[24px] font-bold text-[#abd600] drop-shadow-[0_0_15px_rgba(171,214,0,0.3)] tracking-tight">
            VibeCheck
          </h1>
        </div>
        
        <div className="relative">
          <button 
            onClick={handleBellClick}
            className="relative text-slate-400 hover:text-[#abd600] hover:opacity-100 active:scale-95 transition-all duration-200 p-2 rounded-xl hover:bg-slate-800/60 flex items-center justify-center border border-transparent hover:border-slate-700/50"
            title="Notifications"
          >
            <span className="material-symbols-outlined text-[24px]">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#ff4b89] rounded-full ring-2 ring-[#020617] animate-pulse"></span>
            )}
          </button>

          {/* Notifications Dropdown Modal */}
          {showNotificationModal && (
            <div className="absolute right-0 mt-2 w-80 bento-card rounded-2xl p-4 shadow-2xl z-50 border border-slate-700/60 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-800">
                <h3 className="font-['Space_Grotesk'] font-bold text-slate-200 text-sm uppercase tracking-wider">
                  Vibe Alerts 🔥
                </h3>
                <button 
                  onClick={() => setShowNotificationModal(false)}
                  className="text-slate-400 hover:text-white text-xs"
                >
                  Close
                </button>
              </div>

              <div className="space-y-3">
                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-[#abd600]/20 flex items-start gap-3">
                  <span className="text-xl">🔥</span>
                  <div>
                    <p className="font-bold text-xs text-[#abd600]">Streak Milestone!</p>
                    <p className="text-xs text-slate-300">15 days clean! Halfway through the month with no impulse buys!</p>
                    <span className="text-[10px] text-slate-500 mt-1 block">10m ago</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-[#ff4b89]/20 flex items-start gap-3">
                  <span className="text-xl">💅</span>
                  <div>
                    <p className="font-bold text-xs text-[#ff4b89]">Money Bestie Roasted You</p>
                    <p className="text-xs text-slate-300">"You spent $50 on boba this week. That's literally half a concert ticket!"</p>
                    <span className="text-[10px] text-slate-500 mt-1 block">1h ago</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
