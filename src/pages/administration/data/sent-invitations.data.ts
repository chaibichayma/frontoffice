import type { SentInvitation } from '../types/sent-invitations.types';

export const sentInvitations: SentInvitation[] = [
  {
    id: '1',
    email: 'm.waterz@portgenes.example',
    role: 'Membre',
    sentAt: '15 novembre',
    expiresAt: '29 novembre',
    status: 'pending',
    statusLabel: 'En attente',
  },
];