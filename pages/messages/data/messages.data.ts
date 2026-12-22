
import { UserRound, Building2 } from 'lucide-react';

import type {
  MessageTab,
  Conversation,
  ChatMessage,
  SenderOption,
} from '../types/messages.types';

export const messageTabs: MessageTab[] = [
  {
    value: 'personal',
    label: 'Mes messages',
    count: 2,
    icon: UserRound,
  },
  {
    value: 'organization',
    label: 'Sahel Agri Coop',
    count: 1,
    icon: Building2,
  },
];

export const conversations: Conversation[] = [
  {
    id: 'nina',
    name: 'Nina Simon',
    category: 'personal',
    subtitle: 'Conseillère en commerce international',
    lastMessage: 'Parfait, je vous envoie la...',
    time: '09:42',
    unreadCount: 1,
    online: true,
    initials: 'NS',
  } as Conversation,
  {
    id: 'delta',
    name: 'Delta Foods',
    category: 'organization',
    subtitle: 'Organisation',
    lastMessage: 'Vous : Merci, nous serons...',
    time: 'Hier',
    unreadCount: 1,
    isOrganization: true,
  },
  {
    id: 'miles',
    name: 'Miles Davies',
    category: 'personal',
    lastMessage: 'Le modèle de contrat de d...',
    time: 'Lun.',
  },
  {
    id: 'consorzio',
    name: 'Consorzio Agrumi Etna',
    category: 'organization',
    lastMessage: 'Vous : Nous pouvons en...',
    time: '22 oct.',
    isOrganization: true,
  },
  {
    id: 'ella',
    name: 'Ella Fitzgerald',
    category: 'personal',
    lastMessage: 'Rendez-vous confirmé ...',
    time: '20 oct.',
  },
];

export const chatMessages: ChatMessage[] = [
  {
    id: 'message-1',
    conversationId: 'nina',
    sender: 'them',
    content:
      'Bonjour Janice, j’ai lu la fiche de Sahel Agri Coop. Vous cherchez des distributeurs en Italie du Nord ?',
    time: '16:05',
    dateLabel: 'Mardi 28 octobre',
  },
  {
    id: 'message-2',
    conversationId: 'nina',
    sender: 'me',
    content:
      'Bonjour Nina, oui, surtout pour l’huile biologique en bidon de 5 L, à destination de la restauration.',
    time: '16:12',
    dateLabel: 'Mardi 28 octobre',
  },
];

export const senderOptions: SenderOption[] = [
  {
    value: 'personal',
    label: 'en mon nom, Janice Joplin',
  },
  {
    value: 'organization',
    label: 'au nom de Sahel Agri Coop',
  },
];
