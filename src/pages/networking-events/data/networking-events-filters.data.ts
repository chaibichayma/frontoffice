
import type { NetworkingEventsFiltersData } from '../types/networking-events-filters.types';

export const networkingEventsFiltersData: NetworkingEventsFiltersData = {
  formatOptions: [
    {
      label: 'En salle',
      value: 'in-person',
      count: 2,
    },
    {
      label: 'En ligne',
      value: 'online',
      count: 1,
    },
    {
      label: 'Hybride',
      value: 'hybrid',
      count: 2,
    },
  ],

  countries: [
    { label: 'Tunisie', value: 'tunisia' },
    { label: 'France', value: 'france' },
    { label: 'Maroc', value: 'morocco' },
    { label: 'Algérie', value: 'algeria' },
  ],

  sectors: [
    { label: 'Technologie', value: 'technology' },
    { label: 'Industrie', value: 'industry' },
    { label: 'Agriculture', value: 'agriculture' },
    { label: 'Transport et logistique', value: 'logistics' },
    { label: 'Énergie', value: 'energy' },
    { label: 'Commerce', value: 'trade' },
  ],
};
