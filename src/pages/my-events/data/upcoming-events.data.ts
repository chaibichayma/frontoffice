import type { UpcomingEvent } from '../types/upcoming-events.types';

export const upcomingEvents: UpcomingEvent[] = [
  {
    id: 'forum-agro',
    day: 14,
    month: 'NOV.',
    title: 'Forum Agroalimentaire Méditerranée',
    date: '14 et 15 novembre 2026',
    location: 'Tunis, et en ligne',
    status: 'Inscription acceptée',
    statusVariant: 'success',
    confirmedAppointments: 3,
    pendingAppointments: 1,
    availableSlots: 5,
    reservationDeadline: 'Réservations ouvertes jusqu’au 12 novembre, 23 h 59.',
    actionLabel: 'Ouvrir mon espace',
  },
];