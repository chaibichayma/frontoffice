import {
  AlertTriangle,
  MessageSquare,
  CalendarDays,
  Box,
  KeyRound,
} from 'lucide-react';

import type { DeleteAccountData } from '../types/delete-account.types';

export const deleteAccountData: DeleteAccountData = {
  title: 'Supprimer mon compte',

  description:
    'Votre compte, votre page membre et vos favoris seront supprimés définitivement.',

  items: [
    {
      id: 1,
      icon: <MessageSquare size={20} />,
      message:
        'Vos messages restent chez vos interlocuteurs, sous « Compte supprimé ». ',
    },
    {
      id: 2,
      icon: <CalendarDays size={20} />,
      message:
        'Vos rendez-vous à venir sont annulés ; vos interlocuteurs sont prévenus.',
    },
    {
      id: 3,
      icon: <Box size={20} />,
      message:
        'Vos publications personnelles sont retirées ; celles faites au nom de Sahel Agri Coop lui restent.',
    },
  ],

  warningTitle: 'Vous administrez Sahel Agri Coop.',

  warningDescription:
    'La structure ne doit jamais rester sans administrateur. Aretha Franklyn l’est aussi : votre départ ne bloque rien.',

  footerMessage: 'Action définitive.',

  deleteButtonLabel: 'Supprimer mon compte',
};