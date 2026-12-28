import {
  UserRound,
  Lock,
  MessageSquare,
  CalendarDays,
  KeyRound,
  Sun,
} from 'lucide-react';

import type { PersonalDataInfoData } from '../types/personal-data-info.types';

export const personalDataInfoData: PersonalDataInfoData = {
  title: 'Ce que BCD conserve, et pourquoi',

  items: [
    {
      id: 1,
      title: 'Identité et coordonnées',
      description:
        'Pour vous présenter aux membres et vous contacter. Conservées tant que le compte existe.',
      icon: <UserRound size={19} />,
    },
    {
      id: 2,
      title: 'Civilité et tranche d’âge',
      description:
        'Pour les statistiques de BCD seulement. Jamais affichées.',
      icon: <Lock size={19} />,
    },
    {
      id: 3,
      title: 'Messages',
      description:
        'Pour vos échanges. À la suppression du compte, ils restent chez vos interlocuteurs sous « Compte supprimé ».',
      icon: <MessageSquare size={19} />,
    },
    {
      id: 4,
      title: 'Événements et rendez-vous',
      description:
        'Pour vos participations B2B. Anonymisés 3 ans après l’événement.',
      icon: <CalendarDays size={19} />,
    },
    {
      id: 5,
      title: 'Connexions',
      description:
        'Pour la sécurité du compte. Conservées 12 mois.',
      icon: <KeyRound size={19} />,
    },
    {
      id: 6,
      title: 'Préférences et consentements',
      description:
        'Pour respecter vos choix. Conservés tant que le compte existe.',
      icon: <Sun size={19} />,
    },
  ],

  privacyPolicyLabel: 'Lire la politique de confidentialité complète',
};