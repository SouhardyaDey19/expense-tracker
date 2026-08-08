import { Transaction, Category, BadgeItem, ChatMessage } from '../types';

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Late Night Munchies',
    category: 'Food',
    amount: 24.50,
    type: 'expense',
    hashtag: '#Survival',
    icon: '🍔',
    timestamp: 'Today, 11:42 PM'
  },
  {
    id: 'tx-2',
    title: 'Steam Sale Victim',
    category: 'Gaming',
    amount: 59.99,
    type: 'expense',
    hashtag: '#Oops',
    icon: '🎮',
    timestamp: 'Yesterday, 4:15 PM'
  },
  {
    id: 'tx-3',
    title: 'Payday bb!',
    category: 'Income',
    amount: 1200.00,
    type: 'income',
    hashtag: '#Secured',
    icon: '💸',
    timestamp: 'Aug 5, 9:00 AM'
  },
  {
    id: 'tx-4',
    title: 'Iced Oat Matcha Latte',
    category: 'Food',
    amount: 8.75,
    type: 'expense',
    hashtag: '#Sip',
    icon: '🧋',
    timestamp: 'Aug 4, 2:10 PM'
  },
  {
    id: 'tx-5',
    title: 'Thrift Store Slay',
    category: 'Fits',
    amount: 32.00,
    type: 'expense',
    hashtag: '#OOTD',
    icon: '👕',
    timestamp: 'Aug 2, 6:30 PM'
  }
];

export const CATEGORIES: Category[] = [
  { id: 'food', name: 'Food', emoji: '🍕', hashtag: '#Survival' },
  { id: 'beauty', name: 'Beauty', emoji: '💄', hashtag: '#SelfCare' },
  { id: 'experiences', name: 'Experiences', emoji: '🎟️', hashtag: '#Memories' },
  { id: 'fits', name: 'Fits', emoji: '👕', hashtag: '#OOTD' },
  { id: 'gaming', name: 'Gaming', emoji: '🎮', hashtag: '#Oops' },
  { id: 'boba', name: 'Boba', emoji: '🧋', hashtag: '#Sip' },
];

export const INITIAL_BADGES: BadgeItem[] = [
  {
    id: 'badge-1',
    title: 'No-Spend Legend',
    subtitle: '3 DAYS SURVIVED',
    icon: '🏆',
    isUnlocked: true,
  },
  {
    id: 'badge-2',
    title: 'Budget Baddie',
    subtitle: 'SLAYED THE GROCERY BILL',
    icon: '💅',
    isUnlocked: true,
    isCompleted: true,
  },
  {
    id: 'badge-3',
    title: 'Savings Supreme',
    subtitle: 'SAVE $1K',
    icon: '🔒',
    isUnlocked: false,
    progressPercent: 35,
  },
  {
    id: 'badge-4',
    title: 'Streak Master',
    subtitle: '15 DAYS NO IMPULSE BUYS',
    icon: '🔥',
    isUnlocked: true,
  }
];

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'bot',
    text: 'Hey bestie! 💅 Just looking at your weekend vibe...',
    timestamp: '10:11 AM',
  },
  {
    id: 'msg-2',
    sender: 'bot',
    text: "You spent $50 on boba this week. That's literally half a concert ticket! 🎤✨",
    timestamp: '10:11 AM',
    categoryBadge: 'CATEGORY: BOBA',
    amountBadge: '-$50.00',
    suggestedActions: ['How to save? 💸', 'Spending Roast 🔥']
  },
  {
    id: 'msg-3',
    sender: 'user',
    text: 'Okay but I needed it for my mental health 😫',
    timestamp: '10:12 AM',
  },
  {
    id: 'msg-4',
    sender: 'bot',
    text: "Valid. But let's set a \"Treat Yo Self\" limit next week so we can actually afford to see Chappell Roan. Deal? 🤝",
    timestamp: '10:12 AM',
  }
];
