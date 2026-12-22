
import type { OrganizationOverviewData } from './organization-overview.types';

export const organizationOverviewData: OrganizationOverviewData = {
  name: 'Ma structure · Sahel Agri Coop',

  pendingRequests: 2,

  requestNames:
    'Bessie Smyth et Ray Charlz souhaitent rejoindre Sahel Agri Coop.',

  stats: [
    {
      number: 6,
      title: 'membres',
    },
    {
      number: '2 / 3',
      title: 'administrateurs',
    },
    {
      number: 4,
      title: 'publications en ligne',
    },
    {
      number: 318,
      title: 'vues en 30 jours',
    },
  ],

  visitorsTitle: 'Ils ont consulté votre fiche',

  visitors: [
    {
      id: 1,
      name: 'Carla Bruny',
      description: 'Consorzio Agrumi Etna · Italie',
      date: 'Il y a 1 h',
      initials: 'CB',
      avatarColor: 'bg-[#EAE4D6] text-[#9A8B68]',
    },
    {
      id: 2,
      name: 'Ella Fitzgerald',
      description: 'Experte · Espagne',
      date: 'Hier',
      initials: 'EF',
      avatarColor: 'bg-[#EEF1F6] text-[#AAB3C2]',
    },
    {
      id: 3,
      name: 'Un membre de BCD',
      description: 'Navigation discrète',
      date: 'Mar.',
      initials: 'BC',
      avatarColor: 'bg-[#EEF1F6] text-[#AAB3C2]',
    },
  ],

  verified: true,
};
