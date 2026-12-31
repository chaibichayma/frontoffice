import type { ReactNode } from 'react';

export interface OpportunityResult {
  id: string;
  countdown: string;
  closingDate: string;
  closingLabel?: string;
  etat?: string;
  closingYear?: string;
  urgency?: 'default' | 'warning';
  isClosed?: boolean;

  category: string;
  categoryIcon?: ReactNode;

  title: string;
  company: string;
  companyInitials?: string;
  companyColor?: string;
  verified?: boolean;

  location: string;
  countryFlag: string;
  contract?: string;
  publishedDate: string;
  sectors: string[];

  to: string;
}

export interface OpportunityResultsData {
  items: OpportunityResult[];
  total: number;
  initialVisibleCount: number;
  loadMoreLabel: string;
}

export interface OpportunityResultSectionProps {
  data: OpportunityResultsData;
  sortBy: string;
  filters: {
    keyword: string;
    types: string[];
    country: string;
    sector: string;
    closingDate: string;
    publicationDate: string;
    showClosed: boolean;
  };
}