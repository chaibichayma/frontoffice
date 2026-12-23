import type { PublishedEvent } from '../types/published-events.types';

export const publishedEventsData: PublishedEvent[] = [
  {
    id: 'event-1',
    title: 'Journées portes ouvertes de la coopérative',
    date: '20 et 21 nov. 2026',
    location: 'Mahdia',
    status: 'Publié',
    statusVariant: 'success',
  },
  {
    id: 'event-2',
    title: 'Webinaire : exporter l’huile bio vers le Canada',
    date: '9 déc. 2026',
    location: 'En ligne',
    status: 'Publié',
    statusVariant: 'success',
  },
  {
    id: 'event-3',
    title: 'Dégustation professionnelle, Milan',
    date: '14 sept. 2026',
    location: 'Terminé',
    status: 'Passé',
    statusVariant: 'neutral',
  },
];