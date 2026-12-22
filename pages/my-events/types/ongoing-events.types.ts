export interface OngoingEvent {
  id: string;
  day: number;
  month: string;
  title: string;
  date: string;
  location: string;
  status: string;
  statusVariant: 'warning' | 'info' | 'success';
  information: string;
  actionLabel: string;
}