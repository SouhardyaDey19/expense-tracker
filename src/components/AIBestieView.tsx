import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Transaction } from '../types';

interface AIBestieViewProps {
  chatHistory: ChatMessage[];
  onSendMessage: (text: string) => Promise<void>;
  isThinking?: boolean;
  transactions?: Transaction[];
  totalBalance?: number;
}

export const AIBestieView: React.FC<AIBestieViewProps> = ({
  chatHistory,
  onSendMessage,
  isThinking = false,
  transactions = [],
  totalBalance = 4206.9,
}) => {
  const [inputText, setInputText] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isThinking]);

  const handleSend = async () => {
    const text = inputText.trim();
    if (!text || isThinking) return;
    setInputText('');
    await onSendMessage(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChipClick = async (chipText: string) => {
    if (isThinking) return;
    await onSendMessage(chipText);
  };

  return (
    <div className="flex-1 flex flex-col pt-16 pb-36 md:pb-8 h-screen overflow-hidden relative max-w-[800px] mx-auto w-full">
      {/* Abstract Background Glow */}
      <div className="absolute inset-0 pointer-events-none z-0 flex justify-center items-center opacity-20">
        <div className="w-[300px] h-[300px] bg-[#00dbe9] rounded-full blur-[100px]"></div>
      </div>

      {/* Chat History Canvas */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6 flex flex-col gap-4 z-10 no-scrollbar">
        {/* Date Divider */}
        <div className="flex justify-center my-2">
          <span className="font-['Space_Mono'] text-[11px] font-bold text-[#c4c9ac] bg-[#2a2a2a]/60 px-3 py-1 rounded-full glass-stroke uppercase tracking-wider">
            TODAY
          </span>
        </div>

        {chatHistory.map((msg) => {
          const isUser = msg.sender === 'user';

          if (isUser) {
            return (
              <div key={msg.id} className="flex items-end gap-3 max-w-[85%] self-end mt-2 animate-in fade-in duration-200">
                <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 text-[#abd600] shadow-sm">
                  <p className="font-['DM_Sans'] text-sm md:text-base">{msg.text}</p>
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex flex-col gap-2 max-w-[88%] self-start mt-2 animate-in fade-in duration-200">
              <div className="flex items-end gap-3">
                <div className="w-8 h-8 rounded-2xl overflow-hidden border border-[#00dbe9]/50 bg-slate-900 flex-shrink-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#00dbe9] text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                    smart_toy
                  </span>
                </div>
                <div className="bento-card border-[#00dbe9]/40 bg-slate-900/90 rounded-2xl p-4 text-white shadow-md">
                  <p className="font-['DM_Sans'] text-sm md:text-base leading-relaxed">{msg.text}</p>

                  {/* Optional Category / Amount Badge embedded in message */}
                  {msg.categoryBadge && (
                    <div className="mt-3 bg-slate-950/80 rounded-xl p-3 border border-slate-800 flex items-center gap-3">
                      <span className="text-2xl">🧋</span>
                      <div>
                        <p className="font-['Space_Mono'] text-[10px] font-bold text-slate-400 tracking-wider">
                          {msg.categoryBadge}
                        </p>
                        <p className="font-['Space_Grotesk'] text-xl font-bold text-[#ff4b89]">
                          {msg.amountBadge || '-$50.00'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Suggestion Chips */}
              {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                <div className="flex flex-wrap gap-2 ml-11 mt-1">
                  {msg.suggestedActions.map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleChipClick(chip)}
                      className="bg-slate-900 border border-slate-800 hover:border-[#00dbe9] hover:bg-[#00dbe9]/10 text-slate-200 rounded-full px-4 py-2 font-['Space_Mono'] text-xs font-bold transition-all duration-200 active:scale-95 shadow-sm"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Thinking indicator */}
        {isThinking && (
          <div className="flex items-center gap-3 self-start max-w-[85%] mt-2 animate-pulse">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-[#00dbe9]/50 bg-[#131313] flex items-center justify-center">
              <span className="material-symbols-outlined text-[#00dbe9] text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                smart_toy
              </span>
            </div>
            <div className="message-incoming neon-border-blue rounded-2xl px-4 py-3 text-[#c4c9ac] text-xs font-['Space_Mono'] flex items-center gap-2">
              <span>Bestie is typing...</span>
              <span className="inline-block w-2 h-2 bg-[#00dbe9] rounded-full animate-ping"></span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Glassmorphic Chat Input Area */}
      <div className="fixed bottom-[72px] md:bottom-4 w-full max-w-[800px] px-4 z-40">
        <div className="bg-slate-900/95 backdrop-blur-2xl rounded-2xl border border-slate-800 p-2.5 flex items-end gap-2 shadow-[0_4px_30px_rgba(0,0,0,0.6)] focus-within:border-[#abd600] transition-colors duration-300">
          <button
            onClick={() => handleChipClick('Give me a funny spending roast! 🔥')}
            className="p-2 text-slate-400 hover:text-[#abd600] transition-colors"
            title="Roast my spending"
          >
            <span className="material-symbols-outlined">electric_bolt</span>
          </button>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none focus:ring-0 resize-none font-['DM_Sans'] text-sm md:text-base text-white placeholder-slate-500 max-h-32 py-2"
            placeholder="Ask your Money Bestie..."
            rows={1}
            style={{ minHeight: '40px', outline: 'none' }}
          />

          <button
            onClick={handleSend}
            disabled={!inputText.trim() || isThinking}
            className={`p-2.5 rounded-xl font-bold transition-all active:scale-95 flex items-center justify-center ${
              inputText.trim() && !isThinking
                ? 'bg-[#abd600] text-slate-950 shadow-[0_0_15px_rgba(171,214,0,0.4)] cursor-pointer'
                : 'bg-slate-800 text-slate-500 opacity-50 cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined">send</span>
          </button>
        </div>
      </div>
    </div>
  );
};
