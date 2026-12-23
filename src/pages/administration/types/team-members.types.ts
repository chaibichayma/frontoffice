
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  isCurrentUser?: boolean;
  canRemoveRole?: boolean;
}

export interface TeamMembersSectionProps {
  members?: TeamMember[];
  onRemoveRole?: (member: TeamMember) => void;
  onInviteAdmin?: () => void;
}
