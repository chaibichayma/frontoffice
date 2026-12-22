export interface UpcomingEvent {
  id: string;
  day: number;
  month: string;
  title: string;
  date: string;
  location: string;
  status: string;
  statusVariant: 'success' | 'warning' | 'info';
  confirmedAppointments: number;
  pendingAppointments: number;
  availableSlots: number;
  reservationDeadline: string;
  actionLabel: string;
}