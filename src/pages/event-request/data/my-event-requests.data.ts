import type { MyEventRequestsData } from '../types/my-event-requests.types';

export const myEventRequestsData: MyEventRequestsData = {
  title: 'Mes demandes',

  requests: [
    {
      id: 1,
      title: 'Rencontres oléicoles Tunisie–Italie',
      date: 'Envoyée le 28 oct.',
      status: 'pending',
      statusLabel: 'En cours d’instruction',
    },
    {
      id: 2,
      title: 'Forum des coopératives du Sahel',
      date: 'Envoyée le 4 mars · close le 30 avril',
      status: 'closed',
      statusLabel: 'Close',
    },
    {
      id: 3,
      title: 'Forum Agroalimentaire Méditerranée',
      date: 'Envoyée le 12 juin · acceptée le 2 juillet',
      status: 'accepted',
      statusLabel: 'Acceptée, événement créé',
    },
  ],
};