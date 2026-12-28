import type { ReactNode } from 'react';

export interface MarketplaceBannerData {
  title: string;
  description: string;
  buttonLabel: string;
  buttonTo: string;
  icon: ReactNode;
}