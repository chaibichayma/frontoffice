
import type { ReactNode } from 'react';

export interface AffiliationRule {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface AffiliationRulesData {
  title: string;
  rules: AffiliationRule[];
}
