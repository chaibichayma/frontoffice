export interface PastEventStatistic {
  number: number;
  label: string;
}

export interface PastEventDocument {
  id: string;
  name: string;
  format: string;
  size: string;
  downloadUrl: string;
}

export interface PastEventDetailData {
  eventId: string;
  eventPageUrl: string;
  statistics: PastEventStatistic[];
  description: string;
  documents: PastEventDocument[];
}

import type { StatusBadgeVariant } from '../../../../components/common/statusbadge';

export interface PastEventAppointment {
  id: string;
  name: string;
  date: string;
  location: string;
  status: string;
  statusVariant: StatusBadgeVariant;
}

export interface PastEventAppointmentsSectionProps {
  appointments?: PastEventAppointment[];
  onWriteMessage?: (appointment: PastEventAppointment) => void;
}

export interface PastEventContact {
  id: string;
  name: string;
  initials: string;
  company: string;
  meetingDate: string;
  meetingMode: string;
  privateNote: string;
}

export interface PastEventContactsData {
  eventId: string;
  contacts: PastEventContact[];
}