import {
  UsersRound,
  Building2,
  ShieldCheck,
  MessageSquare,
  Sun,
} from 'lucide-react';

import type { CategoryTabItem } from '../../../components/common/categorytabs';
import type { AdministrationTab } from '../types/administration.types';

export const administrationTabs: CategoryTabItem[] = [
  {
    value: 'team',
    label: 'Équipe',
    icon: UsersRound,
  },
  {
    value: 'public-profile',
    label: 'Fiche publique',
    icon: Building2,
  },
  {
    value: 'verification',
    label: 'Vérification',
    icon: ShieldCheck,
  },
  {
    value: 'messaging',
    label: 'Messagerie',
    icon: MessageSquare,
  },
  {
    value: 'settings',
    label: 'Paramètres',
    icon: Sun,
  },
];

export const administrationTabDescriptions: Record<
  AdministrationTab['value'],
  string
> = {
  team: 'Gérez les membres et les accès de votre structure.',
  'public-profile': 'Consultez et modifiez les informations publiques de votre structure.',
  verification: 'Suivez les vérifications et les documents de votre structure.',
  messaging: 'Consultez et gérez vos échanges avec les autres membres.',
  settings: 'Configurez les préférences de votre structure.',
};