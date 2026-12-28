import {
  CalendarDays,
  MapPin,
  Building2,
  UsersRound,
  Video,
  Handshake,
  CheckCircle2,
  Monitor,
} from 'lucide-react';

import type { PastEventsSectionData, UpcomingEventsSectionData } from '../types/upcoming-events.types';

export const upcomingEventsData: UpcomingEventsSectionData = {
  title: 'Événements à venir',

  events: [
    {
      id: 'forum-agroalimentaire-mediterranee',

      image: '/media/events/rencontres-btp.jpeg',
      imageAlt: 'Forum Agroalimentaire Méditerranée',

      day: 14,
      month: 'NOV.',

      status: {
        label: 'Événements de réseautage',
        variant: 'danger',
        icon: <Handshake size={15} />,
      },

      format: {
        label: 'Hybride',
        variant: 'info',
        icon: <UsersRound size={15} />,
      },

      title: 'Forum Agroalimentaire Méditerranée',

      information: [
        {
          id: 'date',
          icon: <CalendarDays size={20} />,
          message: 'du 14 au 15 novembre 2026',
        },
        {
          id: 'location',
          icon: <MapPin size={20} />,
          message: 'Tunis, Tunisie 🇹🇳',
        },
        {
          id: 'organizer',
          icon: <Building2 size={20} />,
          message: 'Maison de l’Export du Nord',
        },
        {
          id: 'participants',
          icon: <UsersRound size={20} />,
          message: '112 inscrits sur 180 places',
        },
      ],

      buttonLabel: "Voir l'événement",
      buttonTo: '/events/forum-agroalimentaire-mediterranee',
      buttonVariant: 'maroon',
    },

    {
      id: 'rencontres-sante-medtech',

      image: '/media/events/rencontres-btp.jpeg',
      imageAlt: 'Rencontres Santé et MedTech',

      day: 3,
      month: 'DÉC.',

      status: {
        label: 'Événements de réseautage',
        variant: 'danger',
        icon: <Handshake size={15} />,
      },

      format: {
        label: 'En ligne',
        variant: 'success',
        icon: <Video size={15} />,
      },

      title: 'Rencontres Santé & MedTech',

      information: [
        {
          id: 'date',
          icon: <CalendarDays size={20} />,
          message: '3 décembre 2026',
        },
        {
          id: 'location',
          icon: <Video size={20} />,
          message: 'À distance',
        },
        {
          id: 'organizer',
          icon: <Building2 size={20} />,
          message: 'Nile MedTech',
        },
        {
          id: 'participants',
          icon: <UsersRound size={20} />,
          message: '64 inscrits sur 120 places',
        },
      ],

      buttonLabel: "Voir l'événement",
      buttonTo: '/events/rencontres-sante-medtech',
      buttonVariant: 'maroon',
    },
  ],
};


export const pastEventsData: PastEventsSectionData = {
  title: 'Événements passés',
  description: 'Bilans, participants et rendez-vous réalisés.',

  events: [
    {
      id: 'tourisme-durable',

      image: '/media/events/rencontres-btp.jpeg',
      imageAlt: 'Rencontres du tourisme durable',

      day: 7,
      month: 'OCT.',

      imageStatus: {
        label: 'Terminé',
        variant: 'neutral',
      },

      status: {
        label: 'Terminé',
        variant: 'neutral',
        icon: <CheckCircle2 size={15} />,
      },

      format: {
        label: 'En salle',
        variant: 'neutral',
        icon: <UsersRound size={15} />,
      },

      title: 'Rencontres du tourisme durable',

      information: [
        {
          id: 'date',
          icon: <CalendarDays size={20} />,
          message: '7 octobre 2026',
        },
        {
          id: 'location',
          icon: <MapPin size={20} />,
          message: 'Athènes, Grèce 🇬🇷',
        },
        {
          id: 'organizer',
          icon: <Building2 size={20} />,
          message: 'Office méditerranéen des PME',
        },
      ],

      buttonLabel: 'Voir le bilan',
      buttonTo: '/events/past/tourisme-durable',
      buttonVariant: 'outline',
    },

    {
      id: 'digital-med-b2b',

      image: '/media/events/rencontres-btp.jpeg',
      imageAlt: 'Digital Med B2B',

      day: 16,
      month: 'SEPT.',

      imageStatus: {
        label: 'Terminé',
        variant: 'neutral',
      },

      status: {
        label: 'Terminé',
        variant: 'neutral',
        icon: <CheckCircle2 size={15} />,
      },

      format: {
        label: 'En ligne',
        variant: 'success',
        icon: <Video size={15} />,
      },

      title: 'Digital Med B2B',

      information: [
        {
          id: 'date',
          icon: <CalendarDays size={20} />,
          message: '16 septembre 2026',
        },
        {
          id: 'location',
          icon: <Video size={20} />,
          message: 'À distance',
        },
        {
          id: 'organizer',
          icon: <Building2 size={20} />,
          message: 'Cèdre Numérique',
        },
      ],

      buttonLabel: 'Voir le bilan',
      buttonTo: '/events/past/digital-med-b2b',
      buttonVariant: 'outline',
    },

    {
      id: 'rencontres-btp-maghreb',

      image: '/media/events/rencontres-btp.jpeg',
      imageAlt: 'Rencontres BTP Maghreb – Europe',

      day: 2,
      month: 'JUIL.',

      imageStatus: {
        label: 'Terminé',
        variant: 'neutral',
      },

      status: {
        label: 'Terminé',
        variant: 'neutral',
        icon: <CheckCircle2 size={15} />,
      },

      format: {
        label: 'Hybride',
        variant: 'info',
        icon: <Monitor size={15} />,
      },

      title: 'Rencontres BTP Maghreb – Europe',

      information: [
        {
          id: 'date',
          icon: <CalendarDays size={20} />,
          message: '2 juillet 2026',
        },
        {
          id: 'location',
          icon: <MapPin size={20} />,
          message: 'Oran, Algérie 🇩🇿',
        },
        {
          id: 'organizer',
          icon: <Building2 size={20} />,
          message: 'Tassili Matériaux',
        },
      ],

      buttonLabel: 'Voir le bilan',
      buttonTo: '/events/past/rencontres-btp-maghreb',
      buttonVariant: 'outline',
    },
  ],
};