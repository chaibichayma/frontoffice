import {
  Building2,
  UserRound,
  Package,
  BriefcaseBusiness,
  CalendarDays,
} from 'lucide-react';

import type { FavoriteStructure, FavoriteTab } from '../types/favorites.types';

export const favoriteTabs: FavoriteTab[] = [
  {
    value: 'structures',
    label: 'Structures',
    count: 3,
    icon: Building2,
  },
  {
    value: 'experts',
    label: 'Experts',
    count: 2,
    icon: UserRound,
  },
  {
    value: 'products',
    label: 'Produits et services',
    count: 2,
    icon: Package,
  },
  {
    value: 'opportunities',
    label: 'Opportunités',
    count: 2,
    icon: BriefcaseBusiness,
  },
  {
    value: 'events',
    label: 'Événements',
    count: 1,
    icon: CalendarDays,
  },
];


export const favoriteStructures: FavoriteStructure[] = [
  {
    id: '1',
    name: 'Consorzio Agrumi Etna',
    country: 'Italie',
    category: 'Agriculture',
    flag: '🇮🇹',
    avatarColor: 'bg-[#286A9C]',
  },
  {
    id: '2',
    name: 'Atlas Logistique',
    country: 'Maroc',
    category: 'Logistique',
    flag: '🇲🇦',
    verified: true,
    avatarColor: 'bg-[#29346F]',
  },
  {
    id: '3',
    name: 'Épices du Bardo',
    country: 'Tunisie',
    category: 'Agroalimentaire',
    flag: '🇹🇳',
    avatarColor: 'bg-[#778195]',
  },
];