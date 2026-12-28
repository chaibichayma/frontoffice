import type { EventAudienceData, EventDescription, EventDetailData, EventDocument, EventOrganizersData, EventParticipant, EventParticipationData, EventProgramDay } from '../types/event-detail.types';

export const eventDetails: EventDetailData[] = [
  {
    // Même ID que dans ongoing-events.data.ts
    id: 'rencontres-logistique',

    category: 'Événements de réseautage',
    format: 'Hybride',

    requestStatus: 'Inscription en attente de validation',
    requestStatusVariant: 'warning',

    title: 'Rencontres Logistique & Ports',

    description:
      "Un événement professionnel réunissant les acteurs du secteur de la logistique et des activités portuaires. Rencontrez des professionnels, développez votre réseau et échangez avec les entreprises du secteur. Participation en présentiel à Marseille ou en ligne.",

    date: '17 février 2027',

    location: 'Marseille, France et en ligne',

    registered: 112,
    capacity: 180,
  },
];


export const eventDescriptionData: EventDescription = {
  id: 'forum-agroalimentaire-mediterranee',
  title: 'Description',
  paragraphs: [
    "Le Forum réunit pendant deux jours les entreprises de la filière agroalimentaire des deux rives autour de rendez-vous d'affaires préprogrammés. Chaque participant choisit ses interlocuteurs dans le catalogue avant l'événement ; l'organisateur construit ensuite son agenda personnel.",
    'Les rendez-vous ont lieu sur place à Tunis ou en visioconférence, pour les participants qui ne peuvent pas se déplacer.',
  ],
};

import {
  Box,
  BriefcaseBusiness,
  Sun,
  Building2,
} from 'lucide-react';


export const eventAudienceData: EventAudienceData = {
  audiences: [
    {
      id: 'producers',
      title: 'Producteurs et transformateurs',
      description: 'Huiles, produits de la mer, fruits et légumes, épices.',
      icon: Box,
    },
    {
      id: 'buyers',
      title: 'Acheteurs et importateurs',
      description: "Centrales d'achat, grossistes, distributeurs spécialisés.",
      icon: BriefcaseBusiness,
    },
    {
      id: 'providers',
      title: 'Prestataires de la filière',
      description: 'Emballage, logistique du froid, vérification.',
      icon: Sun,
    },
    {
      id: 'organizations',
      title: "Organismes d'appui",
      description: 'Chambres, agences de promotion, financeurs.',
      icon: Building2,
    },
  ],

  sectors: [
    'Agroalimentaire',
    'Oléiculture',
    'Produits de la mer',
    'Industrie',
    'Logistique',
  ],
};


export const eventProgramData: EventProgramDay[] = [
  {
    id: 'day-1',
    day: 14,
    month: 'NOV.',
    title: 'Jour 1 — Rencontres sur place',
    time: '8 h 30 – 18 h',
    location: 'Hôtel Les Berges du Lac, Tunis',
    defaultOpen: true,

    activities: [
      {
        id: 'activity-1',
        time: '8 h 30',
        title: 'Accueil et retrait des badges',
        location: 'Hall principal',
      },
      {
        id: 'activity-2',
        time: '8 h 45',
        title: 'Ouverture officielle',
        location: 'Salle Carthage',
      },
      {
        id: 'activity-3',
        time: '9 h – 12 h 30',
        title: 'Rendez-vous B2B, session 1',
        location: 'Espace rencontres, 60 tables',
      },
      {
        id: 'activity-4',
        time: '14 h – 17 h 30',
        title: 'Rendez-vous B2B, session 2',
        location: 'Espace rencontres et visioconférence',
      },
    ],
  },
  {
    id: 'day-2',
    day: 15,
    month: 'NOV.',
    title: 'Jour 2 — Rencontres et visite de site',
    time: '9 h – 16 h',
    location: 'Hybride',
    defaultOpen: false,

    activities: [
      {
        id: 'activity-5',
        time: '9 h',
        title: 'Accueil des participants',
        location: 'Hall principal',
      },
      {
        id: 'activity-6',
        time: '9 h 30 – 12 h',
        title: 'Rencontres professionnelles',
        location: 'Espace rencontres',
      },
      {
        id: 'activity-7',
        time: '13 h 30 – 16 h',
        title: 'Visite de site',
        location: 'Site partenaire',
      },
    ],
  },
];


export const eventOrganizersData: EventOrganizersData = {
  organizers: [
    {
      id: 'sahel-agri-coop',
      name: 'Sahel Agri Coop',
      role: 'ORGANISATEUR',
    },
    {
      id: 'bcd-businessmed',
      name: 'BCD — BUSINESSMED',
      role: 'CO-ORGANISATEUR',
    },
  ],

  partners: [
    {
      id: 'partner-1',
      name: 'Partenaire 1',
    },
    {
      id: 'partner-2',
      name: 'Partenaire 2',
    },
    {
      id: 'partner-3',
      name: 'Partenaire 3',
    },
    {
      id: 'partner-4',
      name: 'Partenaire 4',
    },
  ],
};


export const eventDocuments: EventDocument[] = [
  {
    id: 'programme-detaille',
    title: 'Programme détaillé',
    format: 'PDF',
    pages: 4,
    size: '820 Ko',
    fileUrl: '/documents/programme-detaille.pdf',
  },
  {
    id: 'guide-participant',
    title: 'Guide du participant',
    format: 'PDF',
    pages: 8,
    size: '1,1 Mo',
    fileUrl: '/documents/guide-participant.pdf',
  },
  {
    id: 'plan-acces',
    title: "Plan d'accès et hébergement",
    format: 'PDF',
    pages: 2,
    size: '540 Ko',
    fileUrl: '/documents/plan-acces.pdf',
  },
];


export const eventParticipants: EventParticipant[] = [
  {
    id: 'sahel-agri-coop',
    name: 'Sahel Agri Coop',
    country: 'Tunisie',
    countryFlag: '🇹🇳',
    initials: 'SA',
    verified: true,
    type: 'Organisation',
    sectors: ['Oléiculture', 'Agroalimentaire', 'Agriculture'],
  },
  {
    id: 'consorzio-agrumi-etna',
    name: 'Consorzio Agrumi Etna',
    country: 'Italie',
    countryFlag: '🇮🇹',
    initials: 'CE',
    verified: false,
    type: 'Organisation',
    sectors: ['Agriculture', 'Agroalimentaire'],
  },
];


export const eventParticipation: EventParticipationData = {
  registered: 112,
  capacity: 180,

  deadline: '7 novembre 2026',

  days: [
    {
      label: 'Jour 1',
      value: 'Samedi 14 novembre, 8 h 30 – 18 h',
    },
    {
      label: 'Jour 2',
      value: 'Dimanche 15 novembre, 9 h – 16 h',
    },
  ],

  timezone: 'Heure de Tunis (UTC+1). Connecté, vous voyez aussi votre heure locale.',

  format: 'Hybride, sur place ou en visio',

  fee: 'Gratuit pour les membres',

  requestMessage:
    'Les organisateurs l’examinent. En attendant, vous voyez les structures représentées.',

  requestDate: '30 octobre',

  buttonLabel: 'Voir les structures',
};