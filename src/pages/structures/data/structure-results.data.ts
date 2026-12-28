import { Structure } from "../types/structures.types";


export const structureResultsData: Structure[] = [
  {
    id: 1,
    name: 'Delta Foods',
    country: 'Tunisie',
    countryFlag: '🇹🇳',
    type: 'Entreprise',
    description:
      'Transformation et export de produits de la mer depuis le port de Sfax, deux unités certifiées.',
    sectors: ['Produits de la mer', 'Agroalimentaire', 'Logistique'],
    initials: 'DF',
    verified: true,
    to: '/partners/structures/1',
  },
  {
    id: 2,
    name: 'Atlas Logistique',
    country: 'Maroc',
    countryFlag: '🇲🇦',
    type: 'Entreprise',
    description:
      'Transit et groupage maritime entre Tanger Med et les ports de la Méditerranée nord.',
    sectors: ['Logistique', 'Transport maritime'],
    initials: 'AL',
    verified: true,
    to: '/partners/structures/2',
  },
  {
    id: 3,
    name: 'Consorzio Agrumi Etna',
    country: 'Italie',
    countryFlag: '🇮🇹',
    type: 'Organisation',
    description:
      "Consortium de 120 producteurs d'agrumes de Sicile orientale, en recherche de distributeurs.",
    sectors: ['Agriculture', 'Agroalimentaire'],
    initials: 'CA',
    verified: false,
    to: '/partners/structures/3',
  },
  {
    id: 4,
    name: 'Nile MedTech',
    country: 'Égypte',
    countryFlag: '🇪🇬',
    type: 'Entreprise',
    description:
      'Dispositifs de diagnostic portables pour les centres de santé ruraux.',
    sectors: ['Santé & Médical', 'Recherche et innovation'],
    initials: 'NM',
    verified: false,
    to: '/partners/structures/4',
  },
  {
    id: 5,
    name: 'Épices du Bardo',
    country: 'Tunisie',
    countryFlag: '🇹🇳',
    type: 'Entreprise',
    description:
      "Transformation d'épices, d'herbes et de condiments pour l'industrie et la distribution.",
    sectors: ['Agroalimentaire', 'Industrie'],
    initials: 'EB',
    verified: false,
    to: '/partners/structures/5',
  },
  {
    id: 6,
    name: 'Cèdre Numérique',
    country: 'Liban',
    countryFlag: '🇱🇧',
    type: 'Entreprise',
    description:
      'Éditeur de logiciels de gestion commerciale et de traçabilité pour les PME exportatrices.',
    sectors: ['Numérique', 'Services aux entreprises'],
    initials: 'CN',
    verified: true,
    to: '/partners/structures/6',
  },
];