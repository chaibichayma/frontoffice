
import type { ProfileCompletionData, UpcomingEventData } from '../types/dashboard.types';

export const profileCompletionData: ProfileCompletionData = {
  percentage: 72,

  title: 'Votre profil est complet à 72 %',

  description:
    'Un profil complet à 80 % apparaît plus haut dans les suggestions des autres membres.',

  completeProfileUrl: '/profile',

  missingLabel: 'Il manque :',

  missingItems: [
    {
      id: 'photo',
      label: 'Photo de profil',
      to: '/profile',
    },
    {
      id: 'languages',
      label: 'Langues parlées',
      to: '/profile',
    },
    {
      id: 'countries',
      label: 'Pays ciblés',
      to: '/profile',
    },
  ],
};



export const upcomingEventData: UpcomingEventData = {
  title: 'Mon prochain événement',

  description:
    'Vous participez à 2 événements. Le plus proche s’affiche ici.',

  allEventsUrl: '/my-events',

  day: '14',
  month: 'NOV',

  eventName: 'Forum Agroalimentaire Méditerranée',

  eventDate: '14 et 15 novembre 2026',

  eventLocation: 'Tunis, et en ligne',

  status: 'confirmed',
  statusLabel: 'Inscription acceptée',

  eventSpaceUrl: '/my-events/1',

  statistics: [
    {
      id: 'confirmed',
      number: 3,
      title: 'rendez-vous confirmés',
    },
    {
      id: 'pending',
      number: 1,
      title: 'en attente de réponse',
    },
    {
      id: 'available',
      number: 5,
      title: 'créneaux encore libres',
    },
  ],

  appointment: {
    name: 'Prochain : Ella Fitzgerald',
    description: 'Sam. 14 nov., 10 h 30 · Table 12, salle Carthage',
    to: '/my-events/1/appointments',
  },
};


import type { MessagesCardData } from '../types/dashboard.types';

export const messagesCardData: MessagesCardData = {
  title: 'Messages',
  description: 'conversations non lues',
  unreadCount: 2,
  allMessagesUrl: '/messages',

  messages: [
    {
      id: '1',
      name: 'Nina Simon',
      message: 'Parfait, je vous envoie la liste des distributeurs lundi.',
      time: '09:42',
      avatarType: 'person',
      initials: 'NS',
      unread: true,
      to: '/messages/1',
    },
    {
      id: '2',
      name: 'Delta Foods',
      message: 'Vous : Merci, nous serons au Forum les deux jours.',
      time: 'Hier',
      avatarType: 'company',
      unread: true,
      to: '/messages/2',
    },
    {
      id: '3',
      name: 'Miles Davies',
      message: 'Le modèle de contrat de distribution est prêt.',
      time: 'Lun.',
      avatarType: 'person',
      initials: 'MD',
      unread: false,
      to: '/messages/3',
    },
  ],
};

