
import type { HomeSearchFiltersData } from '../types/home-search.types';

export const homeSearchFiltersData: HomeSearchFiltersData = {
  types: [
    { label: 'Tous les contenus', value: 'all' },
    { label: 'Structures', value: 'structures' },
    { label: 'Experts', value: 'experts' },
    { label: 'Événements', value: 'events' },
    { label: 'Ressources', value: 'resources' },
  ],

  countries: [
    { label: 'Tous les pays', value: 'all' },
    { label: 'Tunisie', value: 'tunisia' },
    { label: 'France', value: 'france' },
    { label: 'Italie', value: 'italy' },
    { label: 'Maroc', value: 'morocco' },
    { label: 'Algérie', value: 'algeria' },
    { label: 'Espagne', value: 'spain' },
  ],

  sectors: [
    { label: 'Tous les secteurs', value: 'all' },
    { label: 'Agriculture et agroalimentaire', value: 'agriculture' },
    { label: 'Industrie', value: 'industry' },
    { label: 'Transport et logistique', value: 'logistics' },
    { label: 'Énergie', value: 'energy' },
    { label: 'Technologies', value: 'technology' },
    { label: 'Tourisme', value: 'tourism' },
    { label: 'Environnement', value: 'environment' },
  ],
};
