import type { ReactNode } from 'react';
import type { StatusBadgeVariant } from '../../../components/common/statusbadge';
import type { AppButtonVariant } from '../../../components/common/appbutton';

export interface UpcomingEventBadge {
  label: string;
  variant: StatusBadgeVariant;
  icon?: ReactNode;
}

export interface UpcomingEventInformation {
  id: string;
  icon: ReactNode;
  message: ReactNode;
}

export interface UpcomingEvent {
  id: string;
  image: string;
  imageAlt: string;

  day: string | number;
  month: string;

  status?: UpcomingEventBadge;
  format?: UpcomingEventBadge;

  title: string;
  information: UpcomingEventInformation[];

  buttonLabel?: string;
  buttonTo: string;
  buttonVariant?: AppButtonVariant;
}

export interface UpcomingEventsSectionData {
  title: string;
  events: UpcomingEvent[];
}


export interface PastEventBadge {
  label: string;
  variant: StatusBadgeVariant;
  icon?: ReactNode;
}

export interface PastEventInformation {
  id: string;
  icon: ReactNode;
  message: ReactNode;
}

export interface PastEvent {
  id: string;
  image: string;
  imageAlt: string;
  day: number;
  month: string;

  imageStatus: PastEventBadge;
  status: PastEventBadge;
  format: PastEventBadge;

  title: string;
  information: PastEventInformation[];

  buttonLabel: string;
  buttonTo: string;
  buttonVariant: AppButtonVariant;
}

export interface PastEventsSectionData {
  title: string;
  description: string;
  events: PastEvent[];
}