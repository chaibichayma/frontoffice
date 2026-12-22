import type { OngoingEvent } from '../types/ongoing-events.types';

export const ongoingEvents: OngoingEvent[] = [
  {
    id: 'rencontres-logistique',
    day: 17,
    month: 'FÉVR.',
    title: 'Rencontres Logistique & Ports',
    date: '17 février 2027',
    location: 'Marseille, et en ligne',
    status: 'Inscription en attente de validation',
    statusVariant: 'warning',
    information:
      'L’équipe BCD ou l’organisateur valide votre inscription. La prise de rendez-vous ouvrira ensuite.',
    actionLabel: 'Voir l’événement',
  },
];