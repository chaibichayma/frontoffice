
import type { StatusBadgeVariant } from '../../../../components/common/statusbadge';

export interface Participant {
  id: number;
  name: string;
  position: string;
  organization?: string;
  independent?: boolean;
  country: string;
  countryFlag: string;
  sector: string;
  verified?: boolean;
  relevanceMessage: string;
  status?: string;
  statusVariant?: StatusBadgeVariant;
  appointmentLabel: string;
  appointmentDisabled?: boolean;
}

export interface ParticipantsData {
  title: string;
  description: string;
  searchCriteria: string;
  participants: Participant[];
}
