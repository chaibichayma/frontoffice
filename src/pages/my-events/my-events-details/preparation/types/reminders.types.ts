import type { LucideIcon } from 'lucide-react';

export interface ReminderItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface RemindersData {
  title: string;
  items: ReminderItem[];
  description: string;
  infoMessage: string;
}