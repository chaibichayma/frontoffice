import type { AboutBcdSectionData, AccueilPageData, CTASectionData, LatestNewsSectionData, OpportunitiesSectionData, PartnersSectionData, RecentExpertsData, RecentStructuresData } from '../types/accueil.types';

export const accueilPageData: AccueilPageData = {
  slides: [
    {
      id: 'partenaires',
      eyebrow: 'Mise en relation économique',
      title: 'Vos partenaires,\npays par pays.',
      description:
        'Rencontrez entreprises, experts et porteurs de projets de toute la Méditerranée, et prenez rendez-vous avec eux.',
      image: '/media/accueil/hero-partenaires.jpg',

      primaryAction: {
        label: "S'inscrire",
        to: '/auth/register',
        variant: 'primary',
      },

      secondaryAction: {
        label: 'Parcourir les structures',
        to: '/partners/structures',
        variant: 'outline',
      },
    },

    {
      id: 'evenements',
      eyebrow: 'Événements de réseautage',
      title: 'Vos rendez-vous,\nen ligne ou en salle.',
      description:
        "Des rencontres B2B toute l'année : en salle, en ligne ou en hybride, avec un agenda qui se construit tout seul.",
      image: '/media/accueil/hero-evenements.jpg',

      primaryAction: {
        label: 'Voir les événements',
        to: '/networking-events',
        variant: 'primary',
      },

      secondaryAction: {
        label: 'Organiser le mien',
        to: '/events/request',
        variant: 'outline',
      },
    },

    {
      id: 'ressources',
      eyebrow: 'Ressources',
      title: '3 540 ressources\npour exporter mieux.',
      description:
        'Études de marché, guides réglementaires et fiches pays, rassemblés et tenus à jour pour les opérateurs des deux rives.',
      image: '/media/accueil/hero-ressources.jpg',

      primaryAction: {
        label: 'Consulter les ressources',
        to: '/resources',
        variant: 'primary',
      },
    },
  ],
};


export const recentStructuresData: RecentStructuresData = {
  title: 'Dernières structures inscrites',
  description: 'Les structures qui viennent de rejoindre le réseau.',
  buttonLabel: 'Voir toutes les structures',
  buttonTo: '/partners/structures',

  structures: [
    {
      id: 'delta-foods',
      name: 'Delta Foods',
      position: 'Entreprise',
      country: 'Tunisie',
      countryFlag: '🇹🇳',
      sector: 'Agroalimentaire',
      sectors: ['Produits de la mer', 'Agroalimentaire', 'Logistique'],
      initials: 'DF',
      verified: true,
      to: '/partners/structures/delta-foods',
    },
    {
      id: 'maison-export-nord',
      name: "Maison de l'Export du Nord",
      position: 'Organisation',
      country: 'Tunisie',
      countryFlag: '🇹🇳',
      sector: 'Services aux entreprises',
      sectors: ['Services aux entreprises', 'Formation'],
      initials: 'MN',
      verified: true,
      to: '/partners/structures/maison-export-nord',
    },
    {
      id: 'atlas-logistique',
      name: 'Atlas Logistique',
      position: 'Entreprise',
      country: 'Maroc',
      countryFlag: '🇲🇦',
      sector: 'Logistique',
      sectors: ['Logistique', 'Transport maritime'],
      initials: 'AL',
      verified: true,
      to: '/partners/structures/atlas-logistique',
    },
    {
      id: 'consorzio-agrumi-etna',
      name: 'Consorzio Agrumi Etna',
      position: 'Organisation',
      country: 'Italie',
      countryFlag: '🇮🇹',
      sector: 'Agriculture',
      sectors: ['Agriculture', 'Agroalimentaire'],
      initials: 'CE',
      verified: false,
      to: '/partners/structures/consorzio-agr​​umi-etna',
    },
  ],
};



export const recentExpertsData: RecentExpertsData = {
  title: 'Derniers experts inscrits',
  description: 'Les spécialistes qui viennent de rejoindre le réseau.',
  buttonLabel: 'Voir tous les experts',
  buttonTo: '/experts',

  experts: [
    {
      id: 'nina-simon',
      name: 'Nina Simon',
      position: 'Conseillère en commerce international',
      country: 'Tunisie',
      countryFlag: '🇹🇳',
      sector: 'Agroalimentaire',
      sectors: ['Agroalimentaire', 'Commerce et distribution'],
      initials: 'NS',
      verified: true,
      to: '/experts/nina-simon',
    },
    {
      id: 'miles-davies',
      name: 'Miles Davies',
      position: 'Avocat en droit des affaires',
      country: 'Maroc',
      countryFlag: '🇲🇦',
      sector: 'Services aux entreprises',
      sectors: ['Services aux entreprises'],
      initials: 'MD',
      verified: true,
      to: '/experts/miles-davies',
    },
    {
      id: 'jimmi-hendrix',
      name: 'Jimmi Hendrix',
      position: 'Ingénieur conseil, énergie solaire',
      country: 'Italie',
      countryFlag: '🇮🇹',
      sector: 'Énergies renouvelables',
      sectors: ['Énergies renouvelables', 'Ingénierie', 'Industrie'],
      initials: 'JH',
      verified: false,
      to: '/experts/jimmi-hendrix',
    },
    {
      id: 'ella-fitzgerald',
      name: 'Ella Fitzgerald',
      position: 'Experte en financement de projets',
      country: 'Espagne',
      countryFlag: '🇪🇸',
      sector: 'Finance',
      sectors: ['Finance', 'BTP'],
      initials: 'EF',
      verified: true,
      to: '/experts/ella-fitzgerald',
    },
  ],
};


export const ctaData: CTASectionData = {
  title: 'Rejoignez les 9 310 inscrits de BCD.',
  description:
    "Créez votre compte en 2 minutes environ. Vous compléterez votre profil quand vous voudrez — seuls quelques champs sont demandés à l'inscription.",

  buttons: [
    {
      id: 'register',
      label: "S'inscrire",
      to: '/auth/signup',
      variant: 'primary',
    },
    {
      id: 'login',
      label: 'Se connecter',
      to: '/auth/login',
      variant: 'outline',
    },
  ],
};

import {
  BriefcaseBusiness,
  Award,
  FileText,
} from 'lucide-react';


export const opportunitiesData: OpportunitiesSectionData = {
  title: 'Dernières opportunités',
  description:
    "Appels d'offres, emplois et stages publiés par les membres du réseau.",
  buttonLabel: 'Toutes les opportunités',
  buttonTo: '/opportunities',

  opportunities: [
    {
      id: 'ingenieur-photovoltaique',
      countdown: 'J-47',
      closingDate: '15 déc.',
      category: 'Emploi',
      categoryVariant: 'success',
      title: 'Ingénieur ou ingénieure photovoltaïque',
      company: 'Helios Énergie',
      companyIcon: '☀',
      country: 'Espagne',
      countryFlag: '🇪🇸',
      to: '/opportunities/ingenieur-photovoltaique',
    },
    {
      id: 'stage-analyse-marche',
      countdown: 'J-22',
      closingDate: '20 nov.',
      category: 'Stage',
      categoryVariant: 'info',
      title: 'Stage en analyse de marché, filière oléicole',
      company: 'Sahel Agri Coop',
      companyIcon: '◐',
      country: 'Tunisie',
      countryFlag: '🇹🇳',
      to: '/opportunities/stage-analyse-marche',
    },
    {
      id: 'responsable-export',
      countdown: 'J-8',
      closingDate: '6 nov.',
      category: 'Emploi',
      categoryVariant: 'success',
      title: 'Responsable export Europe du Nord',
      company: 'Delta Foods',
      companyIcon: '≋',
      country: 'Tunisie',
      countryFlag: '🇹🇳',
      urgency: 'warning',
      to: '/opportunities/responsable-export',
    },
    {
      id: 'distributeurs-dispositifs',
      countdown: 'J-32',
      closingDate: '30 nov.',
      category: "Appel d'offres",
      categoryVariant: 'info',
      title: 'Distributeurs pour dispositifs de diagnostic portables',
      company: 'Nile MedTech',
      companyIcon: '◉',
      country: 'Égypte',
      countryFlag: '🇪🇬',
      to: '/opportunities/distributeurs-dispositifs',
    },
  ],
};


export const latestNewsData: LatestNewsSectionData = {
  title: 'Dernières actualités',
  description: "Ce qui bouge dans l'écosystème euro-méditerranéen.",
  buttonLabel: 'Toutes les actualités',
  buttonTo: '/news',

  news: [
    {
      id: 'accord-origine-agroalimentaire',
      image: '/media/events/rencontres-btp.jpeg',
      imageAlt: 'Actualités agroalimentaires méditerranéennes',
      day: '18',
      month: 'OCT.',
      dateLabel: '18 octobre 2026',
      title: "Agroalimentaire : ce que change le nouvel accord d'origine",
      description:
        "Les règles d'origine préférentielle évoluent pour les exportateurs du pourtour méditerranéen.",
      to: '/news/accord-origine-agroalimentaire',
    },
    {
      id: 'janice-joplin-sahel-agri',
      image: '/media/events/rencontres-btp.jpeg',
      imageAlt: 'Actualité de la coopérative Sahel Agri Coop',
      day: '11',
      month: 'OCT.',
      dateLabel: '11 octobre 2026',
      title: 'Trois questions à Janice Joplin, Sahel Agri Coop',
      description:
        "Comment une coopérative de 340 oléiculteurs a structuré son premier canal d'export.",
      to: '/news/janice-joplin-sahel-agri',
    },
    {
      id: 'bilan-forum-medtech',
      image: '/media/events/rencontres-btp.jpeg',
      imageAlt: 'Forum MedTech',
      day: '02',
      month: 'OCT.',
      dateLabel: '2 octobre 2026',
      title: 'Bilan du Forum MedTech : 312 rendez-vous en deux jours',
      description:
        'Retour sur une édition hybride qui a réuni 180 participants de 14 pays.',
      to: '/news/bilan-forum-medtech',
    },
  ],
};


export const aboutBcdData: AboutBcdSectionData = {
  title: 'À propos Business Country Desk',

  description:
    'Le Business Country Desk (BCD) est conçu par BUSINESSMED.',

  content:
    "Il s'agit d'une plateforme, d'un service d'information en ligne, accessible et intuitif, conçu pour favoriser et soutenir les synergies, les partenariats et les opportunités B2B entre les principaux acteurs de l'écosystème d'affaires euro-méditerranéen, pour renforcer les avantages concurrentiels existants et en construire de nouveaux afin de bien positionner l'excellence de l'économie méditerranéenne.",

  buttonLabel: 'En savoir plus',
  buttonTo: '/about',
};


export const partnersData: PartnersSectionData = {
  title: 'Nos partenaires',
  description: 'Ils nous accompagnent dans le développement du réseau BCD.',

  partners: [
    {
      id: 'partner-1',
      name: 'Partenaire 1',
      logo: '/media/partners/partner-1.png',
    },
    {
      id: 'partner-2',
      name: 'Partenaire 2',
      logo: '/media/partners/partner-2.png',
    },
    {
      id: 'partner-3',
      name: 'Partenaire 3',
      logo: '/media/partners/partner-3.png',
    },
    {
      id: 'partner-4',
      name: 'Partenaire 4',
      logo: '/media/partners/partner-4.png',
    },
    {
      id: 'partner-5',
      name: 'Partenaire 5',
      logo: '/media/partners/partner-5.png',
    },
    {
      id: 'partner-6',
      name: 'Partenaire 6',
      logo: '/media/partners/partner-6.png',
    },
  ],
};