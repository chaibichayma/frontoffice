import {
  CalendarDays,
  MapPin,
  Monitor,
  Handshake,
  Users,
  Building2,
  CalendarCheck,
  CircleCheck,
} from 'lucide-react';

import type { EventDetailsData } from '../types/event-details.types';

export const eventDetailsData: EventDetailsData = {
  day: 14,
  month: 'NOV.',
  title: 'Forum Agroalimentaire Méditerrané',
  date: '14 et 15 novembre 2026',
  location: 'Hôtel Les Berges du Lac, Tunis, et en ligne',
  format: 'Hybride',
  status: 'Inscription acceptée',
  statusVariant: 'success',
  appointmentLabel: 'Prendre rendez-vous',

  tabs: [
    {
      value: 'overview',
      label: 'Mon espace',
      icon: Handshake,
    },
    {
      value: 'participants',
      label: 'Participants',
      count: 184,
      icon: Users,
    },
    {
      value: 'structures',
      label: 'Structures',
      count: 61,
      icon: Building2,
    },
    {
      value: 'agenda',
      label: 'Mon agenda',
      count: 4,
      icon: CalendarCheck,
    },
    {
      value: 'preparation',
      label: 'Préparation',
      count: 75,
      icon: CircleCheck,
    },
  ],
};