
import type { ReactNode } from 'react';

export interface QuickAccessItem {
  id: number;
  title: string;
  description: string;
  icon: ReactNode;
  tab: string;
}

export interface QuickAccessData {
  title: string;
  items: QuickAccessItem[];
}
