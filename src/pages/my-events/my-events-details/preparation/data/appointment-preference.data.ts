import {
  MonitorSmartphone,
  Users,
  Video,
} from 'lucide-react';

import type { AppointmentPreferenceData } from '../types/appointment-preference.types';

export const appointmentPreferenceData: AppointmentPreferenceData = {
  title: 'Vos rendez-vous de préférence',

  defaultValue: 'both',

  options: [
    {
      value: 'both',
      label: 'En salle et en ligne',
      icon: MonitorSmartphone,
    },
    {
      value: 'in-person',
      label: 'En salle',
      icon: Users,
    },
    {
      value: 'online',
      label: 'En ligne',
      icon: Video,
    },
  ],

  infoMessage:
    'Les modes qui vous conviennent à tous les deux sont proposés en premier. Vos rendez-vous déjà pris ne changent pas.',
};