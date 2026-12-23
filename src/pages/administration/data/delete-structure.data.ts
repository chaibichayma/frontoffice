
import {
  UsersRound,
  Package,
  MessageSquare,
} from 'lucide-react';

import type { DeleteStructureData } from '../types/delete-structure.types';

export const deleteStructureData: DeleteStructureData = {
  title: 'Supprimer la structure',

  description:
    'N’importe quel administrateur peut supprimer la structure. Elle disparaît aussitôt du site ; les autres administrateurs sont prévenus et peuvent annuler pendant 30 jours. Ensuite, la suppression est définitive.',

  administratorNotice:
    'Aretha Franklyn sera prévenue.',

  consequences: [
    {
      id: 'members',
      message:
        'Les membres ne sont plus affiliés ; leurs comptes restent actifs.',
    },
    {
      id: 'products',
      message:
        'Les produits, opportunités et événements de la structure sont retirés.',
    },
    {
      id: 'messaging',
      message:
        'La messagerie de la structure est fermée.',
    },
  ],

  footerMessage: 'Aretha Franklyn sera prévenue.',

  buttonLabel: 'Supprimer la structure',
};
