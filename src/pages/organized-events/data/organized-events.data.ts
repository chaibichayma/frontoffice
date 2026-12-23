import type { OrganizedEventsData } from '../types/organized-events.types';

export const organizedEventsData: OrganizedEventsData = {
  title: 'Événements organisés',

  description:
    'Les événements de réseautage que votre structure organise avec BCD.',

  eventsTitle: 'Mes événements',

  events: [
    {
      id: 'event-1',
      title: 'Forum Agroalimentaire Méditerranée',
      date: '14 et 15 novembre 2026',
      details: '184 inscrits sur 200',
      highlight: '12 demandes à valider',
      status: 'published',
      day: '14',
      actionLabel: 'Suivre',
    },
    {
      id: 'event-2',
      title: 'Rencontres oléicoles Tunisie–Italie',
      date: 'Demande envoyée le 28 octobre',
      details: '',
      status: 'pending',
    },
    {
      id: 'event-3',
      title: 'Forum des coopératives du Sahel',
      date: '12 et 13 mars 2026',
      details: '96 participants · 410 rendez-vous tenus',
      status: 'closed',
      day: '12',
      actionLabel: 'Bilan',
    },
  ],
};