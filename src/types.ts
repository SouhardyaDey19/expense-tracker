export type NavigationTab = 'home' | 'log' | 'ai-bestie' | 'stats';

export interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number;
  type: 'expense' | 'income';
  hashtag: string;
  icon: string;
  timestamp: string;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  hashtag: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  categoryBadge?: string;
  amountBadge?: string;
  suggestedActions?: string[];
}

export interface BadgeItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  isUnlocked: boolean;
  isCompleted?: boolean;
  progressPercent?: number;
}
