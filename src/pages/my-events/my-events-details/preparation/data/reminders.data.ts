import { CalendarDays, Bell } from 'lucide-react';

import type { RemindersData } from '../types/reminders.types';

export const remindersData: RemindersData = {
  title: 'Rappels',

  items: [
    {
      id: 'day-before',
      title: 'La veille, à 18 h',
      description:
        'Récapitulatif de votre journée : interlocuteurs, horaires, tables, accès en ligne.',
      icon: CalendarDays,
    },
    {
      id: 'before-appointment',
      title: '15 minutes avant chaque rendez-vous',
      description:
        "Rappel avec accès direct à la salle d'attente ou à votre table.",
      icon: Bell,
    },
  ],

  description:
    'Délais fixés par les organisateurs pour cet événement. Envoyés en notification et par email.',

  infoMessage:
    'Si vous avez coupé les emails dans vos préférences, seuls les rappels dans l’interface partiront.',
};