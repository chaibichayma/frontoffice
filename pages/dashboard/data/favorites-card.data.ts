
import type { FavoriteItem } from './favorites-card.types';

export const favoritesData: FavoriteItem[] = [
  {
    id: 1,
    type: 'organization',
    name: 'Consorzio Agrumi Etna',
    description: 'Italie',
    avatarColor: 'bg-[#2D6796] text-white',
    initials: '✺',
  },
  {
    id: 2,
    type: 'expert',
    name: 'Ella Fitzgerald',
    description: 'Espagne · Experte en financement de projets',
    initials: 'EF',
    avatarColor: 'bg-[#EEF1F6] text-[#AAB3C2]',
  },
  {
    id: 3,
    type: 'partner',
    name: 'Atlas Logistique',
    description: 'Maroc',
    avatarColor: 'bg-[#29346F] text-white',
    initials: '↗',
  },
  {
    id: 4,
    type: 'opportunity',
    name: 'Distributeurs pour dispositifs de diagnostic',
    description: 'Opportunité',
    avatarColor: 'bg-[#FFF5DF] text-[#806116]',
    badge: 'Clôture proche : dans 4 jours',
    badgeVariant: 'warning',
  },
];
