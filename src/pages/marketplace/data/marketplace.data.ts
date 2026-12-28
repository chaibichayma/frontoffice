import type { MarketplacePageData } from '../types/marketplace.types';

export const marketplacePageData: MarketplacePageData = {
  title: 'Marché B2B',

  description:
    'Ce que les structures et les experts du réseau proposent : produits et services.',

  totalOffers: 1876,

  sortOptions: [
    {
      label: 'Plus récents',
      value: 'recent',
    },
    {
      label: 'Plus anciens',
      value: 'oldest',
    },
    {
      label: 'Nom : A à Z',
      value: 'name-asc',
    },
    {
      label: 'Nom : Z à A',
      value: 'name-desc',
    },
  ],
};