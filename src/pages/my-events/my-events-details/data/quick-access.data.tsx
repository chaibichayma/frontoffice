
import {
  Compass,
  Users,
  Building2,
  CalendarDays,
} from 'lucide-react';

import type { QuickAccessData } from '../types/quick-access.types';

export const quickAccessData: QuickAccessData = {
  title: 'Accès rapides',

  items: [
    {
      id: 1,
      title: 'Catalogue des participants',
      description: '184 personnes inscrites',
      icon: <Users size={20} />,
      tab: 'participants',
    },
    {
      id: 2,
      title: 'Structures représentées',
      description: '61 structures',
      icon: <Building2 size={20} />,
      tab: 'structures',
    },
    {
      id: 3,
      title: 'Mon agenda de rendez-vous',
      description: '4 confirmés',
      icon: <CalendarDays size={20} />,
      tab: 'agenda',
    },
  ],
};
