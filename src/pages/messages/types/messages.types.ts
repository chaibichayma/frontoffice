
import type { LucideIcon } from 'lucide-react';

export type MessageCategory = 'personal' | 'organization';

export interface MessageTab {
  value: MessageCategory;
  label: string;
  count?: number;
  icon: LucideIcon;
}

export interface Conversation {
  id: string;
  name: string;
  category: MessageCategory;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  avatar?: string;
  subtitle?: string;
  online?: boolean;
  isOrganization?: boolean;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  sender: 'me' | 'them';
  content: string;
  time: string;
  dateLabel?: string;
}

export interface SenderOption {
  value: string;
  label: string;
}
