import {
  CalendarDays,
  Hourglass,
  Clock,
} from 'lucide-react';

import type { MyEventTab } from '../types/my-events.types';

export const myEventsTabs: MyEventTab[] = [
  {
    value: 'upcoming',
    label: 'À venir',
    count: 1,
    icon: CalendarDays,
  },
  {
    value: 'registration',
    label: 'En cours d’inscription',
    count: 1,
    icon: Hourglass,
  },
  {
    value: 'past',
    label: 'Passés',
    count: 1,
    icon: Clock,
  },
];