
import type { NetworkingEventsPageData, NetworkingEventStep } from '../types/networking-events.types';

export const networkingEventsPageData: NetworkingEventsPageData = {
  title: 'Événements de réseautage',

  description:
    "Des rendez-vous d'affaires préprogrammés, en salle ou en ligne.",

  openEventsCount: 4,

  sortOptions: [
    {
      label: 'Date la plus proche',
      value: 'date-asc',
    },
    {
      label: 'Date la plus éloignée',
      value: 'date-desc',
    },
    {
      label: 'Nom (A à Z)',
      value: 'name-asc',
    },
    {
      label: 'Nom (Z à A)',
      value: 'name-desc',
    },
  ],
};




export const networkingEventStepsData: NetworkingEventStep[] = [
  {
    id: 'participate',
    title: 'Demandez à participer',
    description: "BCD ou l'organisateur valide votre inscription.",
    icon: 'ticket',
  },
  {
    id: 'partners',
    title: 'Repérez vos partenaires',
    description: "Le catalogue des participants s'ouvre.",
    icon: 'search',
  },
  {
    id: 'appointments',
    title: 'Planifiez vos rendez-vous',
    description: 'Des créneaux en salle ou en ligne, fixés pour chaque événement.',
    icon: 'calendar',
  },
];


