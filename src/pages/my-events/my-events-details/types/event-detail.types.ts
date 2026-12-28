import { StatusBadgeVariant } from "../../../../components/common/statusbadge";


export interface EventDetailData {
  id: string;
  category: string;
  format: string;
  requestStatus: string;
  requestStatusVariant: StatusBadgeVariant;
  title: string;
  description: string;
  date: string;
  location: string;
  registered: number;
  capacity: number;
}
export interface EventDescription {
  id: string;
  title: string;
  paragraphs: string[];
}

import type { LucideIcon } from 'lucide-react';

export interface EventAudience {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface EventAudienceData {
  audiences: EventAudience[];
  sectors: string[];
}

export interface EventProgramActivity {
  id: string;
  time: string;
  title: string;
  location: string;
}

export interface EventProgramDay {
  id: string;
  day: number;
  month: string;
  title: string;
  time: string;
  location: string;
  defaultOpen?: boolean;
  activities: EventProgramActivity[];
}

import type { ReactNode } from 'react';

export interface EventOrganizer {
  id: string;
  name: string;
  role: string;
  logo?: string;
}

export interface EventPartner {
  id: string;
  name: string;
  logo?: string;
}

export interface EventOrganizersData {
  organizers: EventOrganizer[];
  partners: EventPartner[];
}

export interface EventDocument {
  id: string;
  title: string;
  format: string;
  pages: number;
  size: string;
  fileUrl: string;
}

export interface EventParticipant {
  id: string;
  name: string;
  country: string;
  countryFlag: string;
  logo?: string;
  initials?: string;
  verified?: boolean;
  type: string;
  sectors: string[];
}

export interface EventParticipantsSectionProps {
  participants?: EventParticipant[];
  totalRegistered: number;
  onViewParticipant?: (participant: EventParticipant) => void;
}

export interface ParticipationInfo {
  id: string;
  label: string;
  value: string;
  icon: 'deadline' | 'calendar' | 'timezone' | 'format' | 'fee';
}

export interface EventParticipationData {
  registered: number;
  capacity: number;
  deadline: string;
  days: {
    label: string;
    value: string;
  }[];
  timezone: string;
  format: string;
  fee: string;
  requestMessage: string;
  requestDate: string;
  buttonLabel: string;
}