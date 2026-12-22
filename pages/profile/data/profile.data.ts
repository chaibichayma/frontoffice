import {
  UserRound,
  Target,
  Link,
  Lock,
  Sun,
} from 'lucide-react';

import type { ProfileVisibilityInfo } from '../types/profile.types';

export const profileVisibilityData: ProfileVisibilityInfo[] = [
  {
    id: 1,
    icon: 'users',
    message:
      "Les membres connectés seulement : votre page n’a pas d’aperçu public.",
  },
  {
    id: 2,
    icon: 'lock',
    message: 'Privé : vous et l’équipe BCD',
  },
  {
    id: 3,
    icon: 'info',
    message:
      'Vous pouvez rendre une information plus discrète, jamais plus visible.',
  },
];

export const profileCategoryTabs = [
  {
    value: 'identity',
    label: 'Identité',
    icon: UserRound,
  },
  {
    value: 'search',
    label: 'Ce que je cherche',
    icon: Target,
  },
  {
    value: 'social',
    label: 'Réseaux sociaux',
    icon: Link,
  },
  {
    value: 'private',
    label: 'Informations privées',
    icon: Lock,
  },
  {
    value: 'languages',
    label: 'Langues',
    icon: Sun,
  },
];