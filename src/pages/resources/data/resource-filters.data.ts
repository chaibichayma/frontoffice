import type { ResourceFiltersData } from '../types/resource-filters.types';

export const resourceFiltersData: ResourceFiltersData = {
  searchPlaceholder: 'Titre, thème, pays...',

  typeOptions: [
    { value: 'guide', label: 'Guide', count: 412 },
    { value: 'market-study', label: 'Étude de marché', count: 688 },
    { value: 'webinar', label: 'Webinaire', count: 274 },
    { value: 'document-template', label: 'Modèle de document', count: 319 },
    { value: 'country-sheet', label: 'Fiche pays', count: 96 },
    { value: 'data', label: 'Données', count: 151 },
  ],

  countryOptions: [
    { value: 'all', label: 'Tous les pays' },
    { value: 'tunisia', label: 'Tunisie' },
    { value: 'france', label: 'France' },
    { value: 'morocco', label: 'Maroc' },
    { value: 'canada', label: 'Canada' },
    { value: 'germany', label: 'Allemagne' },
  ],

  sectorOptions: [
    { value: 'all', label: 'Tous les secteurs' },
    { value: 'logistics', label: 'Logistique' },
    { value: 'industry', label: 'Industrie' },
    { value: 'trade', label: 'Commerce international' },
    { value: 'technology', label: 'Technologie' },
    { value: 'agriculture', label: 'Agriculture' },
  ],

  countryPlaceholder: 'Tous les pays',
  sectorPlaceholder: 'Tous les secteurs',
};