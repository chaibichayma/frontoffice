
import type { NotificationItem } from './notifications-card.types';

export const notificationsData: NotificationItem[] = [
  {
    id: 1,
    type: 'affiliation',
    before: 'Bessie Smyth demande à rejoindre ',
    highlight: 'Sahel Agri Coop.',
    date: 'Il y a 2 jours',
  },
  {
    id: 2,
    type: 'appointment',
    before: '',
    highlight: 'Ella Fitzgerald',
    after: ' a confirmé votre rendez-vous du 14 nov. à 10 h 30.',
    date: 'Hier',
  },
  {
    id: 3,
    type: 'profile',
    before: 'Votre fiche a été consultée ',
    highlight: '12 fois cette semaine.',
    date: 'Lun.',
  },
];
