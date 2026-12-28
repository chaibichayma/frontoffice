import type { MarketplaceFiltersData } from '../types/marketplace-filters.types';

export const marketplaceFiltersData: MarketplaceFiltersData = {
  title: 'Filtres',

  keywordLabel: 'MOTS-CLÉS',
  keywordPlaceholder: 'Produit, service, référence...',

  typeLabel: 'TYPE',

  countryLabel: 'PAYS',
  countryPlaceholder: 'Tous les pays',

  sectorLabel: "SECTEUR D’ACTIVITÉ",
  sectorPlaceholder: 'Tous les secteurs',

  typeOptions: [
    {
      label: 'Produits',
      value: 'products',
      count: 1142,
    },
    {
      label: 'Services',
      value: 'services',
      count: 734,
    },
  ],

  countries: [
    { label: 'Tunisie', value: 'tunisia' },
    { label: 'France', value: 'france' },
    { label: 'Maroc', value: 'morocco' },
    { label: 'Algérie', value: 'algeria' },
    { label: 'Italie', value: 'italy' },
    { label: 'Allemagne', value: 'germany' },
    { label: 'Canada', value: 'canada' },
  ],

  sectors: [
    { label: 'Agriculture', value: 'agriculture' },
    { label: 'Agroalimentaire', value: 'agri-food' },
    { label: 'Commerce', value: 'commerce' },
    { label: 'Industrie', value: 'industry' },
    { label: 'Informatique et technologie', value: 'technology' },
    { label: 'Transport et logistique', value: 'logistics' },
    { label: 'Services', value: 'services' },
    { label: 'Tourisme', value: 'tourism' },
  ],
};

