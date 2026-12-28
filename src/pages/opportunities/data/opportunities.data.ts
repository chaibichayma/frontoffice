import type { OpportunitiesPageData } from '../types/opportunities.types';

export const opportunitiesPageData: OpportunitiesPageData = {
  title: 'Opportunités',
  description:
    "Appels d'offres, emplois et stages publiés par les membres.",

  totalOpportunities: 1392,

  sortOptions: [
    {
      label: 'Échéance la plus proche',
      value: 'deadline',
    },
    {
      label: 'Plus récentes',
      value: 'recent',
    },
    {
      label: 'Plus anciennes',
      value: 'oldest',
    },
  ],
};