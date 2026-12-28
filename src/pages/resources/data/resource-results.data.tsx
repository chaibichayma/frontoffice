import {
  CalendarDays,
  Building2,
  MapPin,
} from 'lucide-react';

import type { Resource } from '../types/resource.types';

export const resourceResultsData: Resource[] = [
  {
    id: 'resource-1',
    image: '/media/events/rencontres-btp.jpeg',
    imageAlt: 'Guide de l’exportateur',

    type: 'Guide',
    typeVariant: 'info',

    format: 'PDF · 48 pages · 3,2 Mo',
    formatVariant: 'neutral',

    title: "Guide de l'exportateur vers l'Union européenne",

    description:
      "Règles d'origine, marquage, normes sanitaires et formalités douanières, chapitre par chapitre.",

    metaItems: [
      <>
        <CalendarDays size={18} />
        12 octobre 2026
      </>,
      <>
        <Building2 size={18} />
        Office méditerranéen des PME
      </>,
      <>
        <MapPin size={18} />
        France 🇫🇷
      </>,
    ],

    buttonLabel: 'Voir la ressource',
    to: '/resources/resource-1',
    isLocked: true,
  },

  {
    id: 'resource-2',
    image: '/media/events/rencontres-btp.jpeg',
    imageAlt: 'Étude du marché de l’huile d’olive',

    type: 'Étude de marché',
    typeVariant: 'info',

    format: 'PDF · 32 pages · 2,1 Mo',
    formatVariant: 'neutral',

    title: "Le marché de l'huile d'olive en Europe du Nord, 2026",

    description:
      'Volumes, prix, circuits de distribution et attentes des acheteurs dans six pays.',

    metaItems: [
      <>
        <CalendarDays size={18} />
        3 octobre 2026
      </>,
      <>
        <Building2 size={18} />
        Sahel Agri Coop
      </>,
      <>
        <MapPin size={18} />
        Tunisie 🇹🇳
      </>,
    ],

    buttonLabel: 'Voir la ressource',
    to: '/resources/resource-2',
    isLocked: true,
  },

  {
    id: 'resource-3',
    image: '/media/events/rencontres-btp.jpeg',
    imageAlt: 'Tableau de bord des coûts du fret maritime',

    type: 'Données',
    typeVariant: 'success',

    format: 'XLSX · 12 onglets · 640 Ko',
    formatVariant: 'neutral',

    title: 'Coûts du fret maritime en Méditerranée, tableau de bord',

    description:
      'Prix moyens par conteneur sur vingt liaisons, mis à jour chaque trimestre.',

    metaItems: [
      <>
        <CalendarDays size={18} />
        27 août 2026
      </>,
      <>
        <Building2 size={18} />
        Aegean Freight
      </>,
      <>
        <MapPin size={18} />
        Grèce 🇬🇷
      </>,
    ],

    buttonLabel: 'Voir la ressource',
    to: '/resources/resource-3',
    isLocked: true,
  },
];