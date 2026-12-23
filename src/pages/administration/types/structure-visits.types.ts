import type { ReactNode } from 'react';

export interface StructureVisit {
  id: string;
  name: string;
  description: string;
  time: string;
  avatarBackground: string;
  avatarColor: string;
  isAnonymous?: boolean;
}

export interface StructureVisitsSectionProps {
  visits?: StructureVisit[];
  totalVisits?: number;
  unconnectedVisitors?: number;
  children?: ReactNode;
}