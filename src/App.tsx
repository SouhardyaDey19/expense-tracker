/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NavigationTab, Transaction, BadgeItem, ChatMessage } from './types';
import { INITIAL_TRANSACTIONS, INITIAL_BADGES, INITIAL_CHAT } from './data/mockData';
import { Header } from './components/Header';
import { SideNav } from './components/SideNav';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { LogView } from './components/LogView';
import { StatsView } from './components/StatsView';
import { AIBestieView } from './components/AIBestieView';
import { TransactionModal } from './components/TransactionModal';
import { ApologizeModal } from './components/ApologizeModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [badges, setBadges] = useState<BadgeItem[]>(INITIAL_BADGES);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [userXp, setUserXp] = useState<number>(1200);
  const [streakDays, setStreakDays] = useState<number>(15);

  const [isSeeAllOpen, setIsSeeAllOpen] = useState<boolean>(false);
  const [isApologizeOpen, setIsApologizeOpen] = useState<boolean>(false);
  const [isThinking, setIsThinking] = useState<boolean>(false);

  // Calculate dynamic total balance starting from base
  const calculateTotalBalance = (): number => {
    // Base account balance before initial mock transactions
    const baseAccountBalance = 3091.39;
    const netTransactions = transactions.reduce((acc, tx) => {
      return tx.type === 'income' ? acc + tx.amount : acc - tx.amount;
    }, 0);
    return baseAccountBalance + netTransactions;
  };

  const totalBalance = calculateTotalBalance();

  const handleAddTransaction = (newTxData: Omit<Transaction, 'id' | 'timestamp'>) => {
    const newTx: Transaction = {
      ...newTxData,
      id: `tx-${Date.now()}`,
      timestamp: 'Just now',
    };

    setTransactions((prev) => [newTx, ...prev]);
    setUserXp((prev) => prev + 25); // Gain 25 XP per transaction logged!

    // Check if new transaction unlocks any badges
    if (transactions.length + 1 >= 6) {
      setBadges((prev) =>
        prev.map((b) => (b.id === 'badge-3' ? { ...b, isUnlocked: true, progressPercent: 100 } : b))
      );
    }
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleSendMessage = async (userText: string) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatHistory((prev) => [...prev, userMsg]);
    setIsThinking(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: chatHistory.slice(-6).map((m) => ({ sender: m.sender, text: m.text })),
          context: {
            balance: `$${totalBalance.toFixed(2)}`,
            streakDays,
            recentVibes: transactions.slice(0, 3).map((t) => `${t.title} (${t.type === 'expense' ? '-' : '+'}$${t.amount})`),
          },
        }),
      });

      const data = await response.json();
      const botReply = data.reply || "Bestie! I'm here for you 💅";

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: data.suggestedActions || ['How to save? 💸', 'Spending Roast 🔥'],
      };

      setChatHistory((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        sender: 'bot',
        text: "Bestie, I had a quick glitch 😵‍c‍💫 But keep tracking those vibes, you're doing great!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: ['How to save? 💸', 'Spending Roast 🔥'],
      };
      setChatHistory((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleApologizeSuccess = (xpGained: number) => {
    setUserXp((prev) => prev + xpGained);
  };

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] font-['DM_Sans'] antialiased selection:bg-[#c3f400] selection:text-[#161e00] flex flex-col relative overflow-x-hidden">
      {/* Top Header */}
      <Header onNotificationClick={() => setActiveTab('home')} />

      {/* Side Navigation (Desktop) */}
      <SideNav activeTab={activeTab} setActiveTab={setActiveTab} userXp={userXp} />

      {/* Main Screen Views */}
      <main className="flex-1 md:pl-80 transition-all duration-200 overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(5px)' }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {activeTab === 'home' && (
              <HomeView
                transactions={transactions}
                totalBalance={totalBalance}
                streakDays={streakDays}
                setActiveTab={setActiveTab}
                onOpenSeeAll={() => setIsSeeAllOpen(true)}
              />
            )}

            {activeTab === 'log' && (
              <LogView
                onAddTransaction={handleAddTransaction}
                onSuccessLog={() => setActiveTab('home')}
              />
            )}

            {activeTab === 'stats' && (
              <StatsView
                badges={badges}
                onApologizeClick={() => setIsApologizeOpen(true)}
                weeklySpendTotal={420}
              />
            )}

            {activeTab === 'ai-bestie' && (
              <AIBestieView
                chatHistory={chatHistory}
                onSendMessage={handleSendMessage}
                isThinking={isThinking}
                transactions={transactions}
                totalBalance={totalBalance}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation (Mobile) */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Transaction History See All Modal */}
      <TransactionModal
        isOpen={isSeeAllOpen}
        onClose={() => setIsSeeAllOpen(false)}
        transactions={transactions}
        onDeleteTransaction={handleDeleteTransaction}
      />

      {/* Apologize to Wallet Interactive Modal */}
      <ApologizeModal
        isOpen={isApologizeOpen}
        onClose={() => setIsApologizeOpen(false)}
        onApologizeSuccess={handleApologizeSuccess}
      />
    </div>
  );
}
