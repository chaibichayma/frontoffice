import {
  Eye,
  Globe,
  UsersRound,
  Lock,
  Info,
} from 'lucide-react';

import type { PublicProfileInfo } from '../types/public-profile.types';
import { SelectOption } from '../../../components/common/selectfield';

export const publicProfileInfo: PublicProfileInfo[] = [
  {
    id: 'visibility-title',
    message: 'Qui voit chaque information ?',
    icon: Eye,
  },
  {
    id: 'public',
    message: 'Public : tout le monde',
    icon: Globe,
  },
  {
    id: 'members',
    message: 'Membres connectés',
    icon: UsersRound,
  },
  {
    id: 'private',
    message: 'Privé : vous et l’équipe BCD',
    icon: Lock,
  },
  {
    id: 'notice',
    message:
      'Chaque information a un niveau fixé par BCD. Vous pouvez la rendre plus discrète, pas plus publique.',
    icon: Info,
  },
];


export const organizationTypeOptions: SelectOption[] = [
  { value: 'organization', label: 'Organisation' },
  { value: 'company', label: 'Entreprise' },
  { value: 'association', label: 'Association' },
  { value: 'cooperative', label: 'Coopérative' },
];

export const organizationSubtypeOptions: SelectOption[] = [
  { value: 'cooperative', label: 'Coopérative' },
  { value: 'company', label: 'Société' },
  { value: 'association', label: 'Association' },
  { value: 'other', label: 'Autre' },
];

export const organizationSizeOptions: SelectOption[] = [
  { value: '1-9', label: '1 à 9 salariés' },
  { value: '10-49', label: '10 à 49 salariés' },
  { value: '50-249', label: '50 à 249 salariés' },
  { value: '250+', label: '250 salariés et plus' },
];

export const countryOptions: SelectOption[] = [
  { value: 'Tunisie', label: 'Tunisie' },
  { value: 'France', label: 'France' },
  { value: 'Maroc', label: 'Maroc' },
  { value: 'Algérie', label: 'Algérie' },
  { value: 'Autre', label: 'Autre' },
];

export const visibilityOptions = [
  { value: 'public', label: 'Public' },
  { value: 'members', label: 'Membres connectés' },
  { value: 'private', label: 'Privé' },
] as const;