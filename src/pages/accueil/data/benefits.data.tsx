import {
  Crosshair,
  Eye,
  CalendarPlus,
  UsersRound,
} from 'lucide-react';
import { BenefitsSectionData, RecentEventsSectionData } from '../types/accueil.types';

export const benefitsData: BenefitsSectionData = {
  title: 'Pourquoi rejoindre la communauté BCD ?',
  description: 'Ce que votre inscription débloque, dès le premier jour.',

  items: [
    {
      id: 'target-partners',
      icon: <Crosshair size={36} strokeWidth={1.8} />,
      title: 'Ciblez vos partenaires',
      description:
        'Consultez les fiches complètes et voyez en temps réel qui a visité votre profil.',
      accentColor: 'blue',
    },
    {
      id: 'referenced',
      icon: <Eye size={36} strokeWidth={1.8} />,
      title: 'Soyez référencé',
      description:
        "Votre structure entre dans l'annuaire, et vous écrivez aux autres membres en messagerie privée.",
      accentColor: 'blue',
    },
    {
      id: 'organize-meetings',
      icon: <CalendarPlus size={36} strokeWidth={1.8} />,
      title: 'Organisez vos rencontres B2B',
      description:
        'Proposez votre événement : BCD le met en place et vous suivez vos participants.',
      accentColor: 'maroon',
    },
    {
      id: 'participate-meetings',
      icon: <UsersRound size={36} strokeWidth={1.8} />,
      title: 'Participez aux rencontres B2B',
      description:
        "Inscrivez-vous aux événements et planifiez vos rendez-vous d'affaires.",
      accentColor: 'maroon',
    },
  ],
};

import { CalendarDays, MapPin, Globe2 } from 'lucide-react';


export const recentEventsData: RecentEventsSectionData = {
  title: 'Derniers événements',
  description:
    'Découvrez les prochains événements et rencontres organisés par le réseau.',
  buttonLabel: 'Tous les événements',
  buttonTo: '/events',

  events: [
    {
      id: 'forum-agroalimentaire-2026',
      image: '/media/events/rencontres-btp.jpeg',
      imageAlt: 'Forum Agroalimentaire Méditerranée',
      description:'Une journée de rencontres en visioconférence entre start-up de la santé numérique, laboratoires et distributeurs des deux rives.',

      status: {
        label: 'Événements de réseautage',
        variant: 'danger',
      },

      format: {
        label: 'Hybride',
        variant: 'info',
      },

      title: 'Forum Agroalimentaire Méditerranée',

      information: [
        {
          id: 'date',
          icon: <CalendarDays size={19} />,
          message: 'du 14 au 15 novembre 2026',
        },
        {
          id: 'location',
          icon: <MapPin size={19} />,
          message: 'Tunis, Tunisie',
        },
      ],

      buttonLabel: "Voir l'événement",
      buttonTo: '/events/forum-agroalimentaire-2026',
      buttonVariant: 'maroon',
    },

    {
      id: 'rencontres-sante-medtech',
      image: '/media/events/rencontres-btp.jpeg',
      imageAlt: 'Rencontres Santé et MedTech',
      description:'Une journée de rencontres en visioconférence entre start-up de la santé numérique, laboratoires et distributeurs des deux rives.',

      status: {
        label: 'Événements de réseautage',
        variant: 'danger',
      },

      format: {
        label: 'En ligne',
        variant: 'success',
      },

      title: 'Rencontres Santé & MedTech',

      information: [
        {
          id: 'date',
          icon: <CalendarDays size={19} />,
          message: '3 décembre 2026',
        },
        {
          id: 'location',
          icon: <Globe2 size={19} />,
          message: 'En ligne',
        },
      ],

      buttonLabel: "Voir l'événement",
      buttonTo: '/events/rencontres-sante-medtech',
      buttonVariant: 'maroon',
    },

    {
      id: 'semaine-economie-bleue',
      image: '/media/events/rencontres-btp.jpeg',
      imageAlt: "Semaine de l'Économie Bleue",
      description:'Une journée de rencontres en visioconférence entre start-up de la santé numérique, laboratoires et distributeurs des deux rives.',

      status: {
        label: 'Agenda',
        variant: 'danger',
      },

      format: {
        label: 'En salle',
        variant: 'neutral',
      },

      title: "Semaine de l'Économie Bleue",

      information: [
        {
          id: 'date',
          icon: <CalendarDays size={19} />,
          message: 'du 2 au 6 décembre 2026',
        },
        {
          id: 'location',
          icon: <MapPin size={19} />,
          message: 'Marseille, France',
        },
      ],

      buttonLabel: "Voir l'événement",
      buttonTo: '/events/semaine-economie-bleue',
      buttonVariant: 'maroon',
    },
  ],
};