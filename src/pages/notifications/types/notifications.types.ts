import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export type NotificationCategory = 'activity' | 'news';

export type NotificationTone = 'primary' | 'success' | 'danger' | 'warning';

export interface NotificationItem {
  id: string;
  category: NotificationCategory;
  title: ReactNode;
  time: string;
  source: string;
  icon: LucideIcon;
  tone: NotificationTone;
  unread?: boolean;
  group: string;
}

export interface NotificationGroup {
  label: string;
  items: NotificationItem[];
}