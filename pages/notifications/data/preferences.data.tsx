import {
  MessageSquare,
  CalendarDays,
  Newspaper,
  Bell,
} from 'lucide-react';

import type { NotificationPreferencesData } from '../types/preferences.types';

export const preferencesData: NotificationPreferencesData = {
  emailNotifications: {
    id: 'email-notifications',
    title: 'Recevoir les notifications par email',
    description:
      'Par défaut : immédiat pour les messages et les rendez-vous, résumé hebdomadaire pour le reste.',
    defaultChecked: true,
  },

  newsletter: {
    id: 'newsletter',
    title: 'Lettre d’information mensuelle',
    description:
      'Les nouveautés du réseau, une fois par mois. Désabonnement immédiat.',
    defaultChecked: true,
  },

  selectPreferences: [
    {
      id: 'messages-frequency',
      label: 'Messages',
      icon: <MessageSquare size={20} />,
      defaultValue: 'immediate',
      options: [
        { label: 'Email immédiat', value: 'immediate' },
        { label: 'Résumé quotidien', value: 'daily' },
        { label: 'Résumé hebdomadaire', value: 'weekly' },
        { label: 'Désactivé', value: 'disabled' },
      ],
    },
    {
      id: 'appointments-frequency',
      label: 'Rendez-vous',
      icon: <CalendarDays size={20} />,
      defaultValue: 'immediate',
      options: [
        { label: 'Email immédiat', value: 'immediate' },
        { label: 'Résumé quotidien', value: 'daily' },
        { label: 'Résumé hebdomadaire', value: 'weekly' },
        { label: 'Désactivé', value: 'disabled' },
      ],
    },
    {
      id: 'news-frequency',
      label: 'Opportunités, publications, actualités',
      icon: <Newspaper size={20} />,
      defaultValue: 'weekly',
      options: [
        { label: 'Email immédiat', value: 'immediate' },
        { label: 'Résumé quotidien', value: 'daily' },
        { label: 'Résumé hebdomadaire', value: 'weekly' },
        { label: 'Désactivé', value: 'disabled' },
      ],
    },
  ],

  infoMessage: (
    <>
      Les notifications dans l’interface restent{' '}
      <strong>toujours actives</strong> : c’est ici que vous retrouvez tout.
    </>
  ),
};