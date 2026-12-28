
import type { OrganizerMessagesData } from '../types/organizer-messages.types';

export const organizerMessagesData: OrganizerMessagesData = {
  title: 'Messages des organisateurs',
  description: 'Envoyés par l’équipe BCD à tous les participants.',

  messages: [
    {
      id: 1,
      title: 'Badges à retirer dès 8 h 15, hall A',
      author: 'Organisateurs',
      date: '29 oct.',
      content:
        'Pensez à votre pièce d’identité. Le vestiaire est gratuit.',
    },
    {
      id: 2,
      title: 'Prise de rendez-vous ouverte jusqu’au 12 novembre',
      author: 'Organisateurs',
      date: '20 oct.',
    },
  ],
};
