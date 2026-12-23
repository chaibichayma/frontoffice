import type { ReactNode } from 'react';

export type OrganizedEventStatus = 'published' | 'pending' | 'closed';

export interface OrganizedEvent {
  id: string;
  title: string;
  date: string;
  details: string;
  highlight?: string;
  status: OrganizedEventStatus;
  day?: string;
  actionLabel?: string;
}

export interface OrganizedEventsData {
  title: string;
  description: string;
  eventsTitle: string;
  events: OrganizedEvent[];
}

export interface OrganizedEventsSectionProps {
  data?: OrganizedEventsData;
  onCreate?: () => void;
  onFollow?: (event: OrganizedEvent) => void;
  onReport?: (event: OrganizedEvent) => void;
}