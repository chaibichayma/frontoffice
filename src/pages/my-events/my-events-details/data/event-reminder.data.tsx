
import {
  CalendarDays,
  MapPin,
  Monitor,
  Building2,
  Info,
} from 'lucide-react';

import type { EventReminderData } from '../types/event-reminder.types';

export const eventReminderData: EventReminderData = {
  title: "Rappel de l’événement",
  publicPageLabel: 'Page publique',

  items: [
    {
      id: 1,
      title: 'Dates',
      description: '14 et 15 novembre 2026, de 9 h à 17 h 30.',
      icon: <CalendarDays size={20} />,
    },
    {
      id: 2,
      title: 'Lieu',
      description:
        'Hôtel Les Berges du Lac, Tunis. Espace rencontres, tables 1 à 60.',
      icon: <MapPin size={20} />,
    },
    {
      id: 3,
      title: 'Format',
      description:
        'Hybride : chaque créneau existe en salle et en ligne.',
      icon: <Monitor size={20} />,
    },
    {
      id: 4,
      title: 'Organisateurs',
      description: 'Sahel Agri Coop, avec BCD.',
      icon: <Building2 size={20} />,
    },
  ],
};
