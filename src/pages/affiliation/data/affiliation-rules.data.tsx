
import { Info, Link2, RefreshCw, UsersRound } from 'lucide-react';

import type { AffiliationRulesData } from '../types/affiliation-rules.types';

export const affiliationRulesData: AffiliationRulesData = {
  title: 'Les règles du rattachement',

  rules: [
    {
      title: 'Une seule structure à la fois.',
      description:
        'Une affiliation active exclut toute autre demande.',
      icon: <Link2 size={21} />,
    },
    {
      title: 'Pas de transfert direct.',
      description:
        'Pour changer de structure, retirez-vous d’abord, puis faites une nouvelle demande.',
      icon: <RefreshCw size={21} />,
    },
    {
      title: 'Membres et experts : même règle.',
      description:
        'On rejoint une structure en le demandant (un administrateur accepte) ou sur invitation (vous acceptez).',
      icon: <UsersRound size={21} />,
    },
  ],
};

export const affiliationRulesHeaderIcon = <Info size={25} />;
