import { LockKeyhole } from 'lucide-react';

import type { MarketplaceBannerData } from '../types/marketplace-banner.types';

export const marketplaceBannerData: MarketplaceBannerData = {
  title: 'Les fiches se lisent librement.',

  description:
    "Contacter l'exposant et télécharger ses documents demandent un compte gratuit.",

  buttonLabel: 'Créer un compte',

  buttonTo: '/register',

  icon: <LockKeyhole size={23} strokeWidth={2.2} />,
};