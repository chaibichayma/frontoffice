
import type { ReactNode } from 'react';

export interface EventReminderItem {
  id: number;
  title: string;
  description: string;
  icon: ReactNode;
}

export interface EventReminderData {
  title: string;
  publicPageLabel: string;
  items: EventReminderItem[];
}
