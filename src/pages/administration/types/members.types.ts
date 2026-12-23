export interface Member {
  id: string;
  name: string;
  position: string;
  joinedAt: string;
  isAdmin: boolean;
  isCurrentUser?: boolean;
  avatarBackground: string;
  avatarColor: string;
}

export interface MembersSectionProps {
  members?: Member[];
  onInviteAsAdmin?: (member: Member) => void;
  onRemoveMember?: (member: Member) => void;
}