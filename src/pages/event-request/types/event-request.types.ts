import type { ReactNode } from 'react';

export type ProcessStepVariant = 'default' | 'highlight';

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  actor: string;
  icon: ReactNode;
  variant: ProcessStepVariant;
}

export interface EventRequestData {
  title: string;
  description: string;
  cardTitle: string;
  steps: ProcessStep[];
  information: string;
}