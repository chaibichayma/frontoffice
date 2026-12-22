import type { FavoriteOpportunity } from '../types/favorite-opportunity.types';

export const favoriteOpportunities: FavoriteOpportunity[] = [
  {
    id: '1',
    title: 'Fourniture d’équipements frigorifiques pour un entrepôt portuaire',
    organization: 'Office méditerranéen des PME',
    deadline: 'clôture le 2 nov.',
    status: 'Clôture dans 4 jours',
    statusVariant: 'warning',
    statusType: 'closing',
  },
  {
    id: '2',
    title: 'Distributeurs pour dispositifs de diagnostic portables',
    organization: 'Nile MedTech',
    deadline: 'clôture le 30 nov.',
    status: 'Ouverte',
    statusVariant: 'success',
    statusType: 'open',
  },
];