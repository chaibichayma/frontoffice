
import type { ReactNode } from 'react';

export interface HomeStatistic {
  id: string;
  value: number;
  label: string;
  icon: ReactNode;
}

export interface HomeStatisticsData {
  title: string;
  description: string;
  statistics: HomeStatistic[];
}
