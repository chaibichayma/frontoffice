export interface SentInvitation {
  id: string;
  email: string;
  role: string;
  sentAt: string;
  expiresAt: string;
  status: 'pending' | 'accepted' | 'expired';
  statusLabel: string;
}

export interface SentInvitationsSectionProps {
  invitations?: SentInvitation[];
  onCancelInvitation?: (invitation: SentInvitation) => void;
  onInviteColleague?: () => void;
}