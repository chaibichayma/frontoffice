import type { LucideIcon } from 'lucide-react';
import type { StatusBadgeVariant } from '../../../components/common/statusbadge';

export interface EventDetailsTab {
  value: string;
  label: string;
  count?: number;
  icon: LucideIcon;
}

export interface EventDetailsData {
  day: string | number;
  month: string;
  title: string;
  date: string;
  location: string;
  format: string;
  status: string;
  statusVariant: StatusBadgeVariant;
  appointmentLabel: string;
  tabs: EventDetailsTab[];
}

export interface EventDetailsSectionProps {
  data: EventDetailsData;
  onTakeAppointment?: () => void;
  onTabChange?: (value: string) => void;
  activeTab?: string;
}