
import type { ReactNode } from 'react';
import type { StatusBadgeVariant } from '../../../components/common/statusbadge';

export interface AgendaEvent {
  id: string;
  day: string;
  month: string;
  weekday: string;

  image: string;
  imageAlt: string;

  category: string;
  categoryVariant: StatusBadgeVariant;
  categoryIcon?: ReactNode;

  sectors: string[];
  title: string;

  dateLabel: string;
  location: string;
  flag: string;
  organizer: string;

  to: string;
}

export interface AgendaMonthGroup {
  id: string;
  title: string;
  events: AgendaEvent[];
}

export interface AgendaEventsSectionData {
  upcomingGroups: AgendaMonthGroup[];
  pastEventsTitle: string;
  pastEventsDescription: string;
  pastEvents: AgendaEvent[];
}

export interface AgendaEventsSectionProps {
  data: AgendaEventsSectionData;
  className?: string;
}
