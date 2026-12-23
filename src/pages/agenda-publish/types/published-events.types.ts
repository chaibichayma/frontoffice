import type { StatusBadgeVariant } from '@/components/common/statusbadge';

export interface PublishedEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  status: string;
  statusVariant: StatusBadgeVariant;
}

export interface PublishedEventsProps {
  events?: PublishedEvent[];
  className?: string;
  onEventClick?: (event: PublishedEvent) => void;
}