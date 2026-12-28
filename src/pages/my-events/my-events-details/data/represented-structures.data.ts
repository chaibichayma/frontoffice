import type { RepresentedStructuresData } from '../types/represented-structures.types';

export const representedStructuresData: RepresentedStructuresData = {
  title: 'Structures représentées',
  totalCount: 61,

  structures: [
    {
      id: 'consorzio-agrume',
      name: 'Consorzio Agrumi Etna',
      verified: false,
      countryFlag: '🇮🇹',
      country: 'Italie',
      sector: 'Agriculture',
      icon: 'citrus',
      representatives: [
        {
          id: 'billie-holiday',
          name: 'Billie Holiday',
          position: 'Responsable export',
        },
        {
          id: 'muddy-waterz',
          name: 'Muddy Waterz',
          position: 'Acheteur grande distribution',
        },
      ],
    },
    {
      id: 'delta-foods',
      name: 'Delta Foods',
      verified: true,
      countryFlag: '🇹🇳',
      country: 'Tunisie',
      sector: 'Produits de la mer',
      icon: 'waves',
      representatives: [
        {
          id: 'etta-james',
          name: 'Etta Jamès',
          position: 'Directrice commerciale',
          appointmentLabel: 'RDV le 14 à 15 h',
        },
      ],
    },
    {
      id: 'atlas-logistique',
      name: 'Atlas Logistique',
      verified: true,
      countryFlag: '🇲🇦',
      country: 'Maroc',
      sector: 'Logistique',
      icon: 'compass',
      representatives: [
        {
          id: 'bibi-king',
          name: 'Bibi King',
          position: 'Directeur des opérations',
        },
      ],
    },
    {
      id: 'office-pme',
      name: 'Office méditerranéen des PME',
      verified: true,
      countryFlag: '🇫🇷',
      country: 'France',
      sector: 'Services aux entreprises',
      icon: 'building',
      representatives: [
        {
          id: 'chuck-berri',
          name: 'Chuck Berri',
          position: 'Chargé de mission export',
        },
      ],
    },
  ],

  information:
    "Une structure ne s’inscrit pas elle-même : elle apparaît dès qu’un de ses membres ou experts affiliés est inscrit, et disparaît si plus personne ne la représente. Un rendez-vous se demande toujours à une personne.",
};