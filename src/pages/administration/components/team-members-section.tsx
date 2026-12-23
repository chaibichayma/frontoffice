
import { Plus, UsersRound, X } from 'lucide-react';

import { WhiteCard } from '@/components/common/whitecard';
import { MemberCard } from '@/components/common/membercard';
import { InfoBanner } from '@/components/common/infobanner';

import { teamMembers } from '../data/team-members.data';

import type {
  TeamMember,
  TeamMembersSectionProps,
} from '../types/team-members.types';

export function TeamMembersSection({
  members = teamMembers,
  onRemoveRole,
  onInviteAdmin,
}: TeamMembersSectionProps) {
  return (
    <WhiteCard
      title="Administrateurs"
      icon={
        <UsersRound
          size={25}
          className="shrink-0 text-[#293B70] dark:text-white"
        />
      }
      description="Les personnes qui disposent d'un accès à l'administration de la structure."
      padding="lg"
      contentClassName="!pt-0"
    >
      {/* MEMBERS */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {members.map((member: TeamMember) => (
          <MemberCard
            key={member.id}
            image={member.image}
            imageAlt={member.name}
            title={
              <>
                {member.name}
                {member.isCurrentUser && (
                  <span className="font-medium text-[#64748B] dark:text-gray-400">
                    {' '}(vous)
                  </span>
                )}
              </>
            }
            subtitle={member.role}
            actionLabel={
              member.canRemoveRole ? 'Retirer le rôle' : undefined
            }
            actionIcon={
              member.canRemoveRole ? <X size={20} /> : undefined
            }
            actionVariant="outline"
            onAction={() => onRemoveRole?.(member)}
          />
        ))}

        {/* EMPTY PLACE / INVITATION */}
        <MemberCard
          placeholder
          title="Place libre"
          description="Invitez un membre, un expert ou un collègue par email ; il accepte l'invitation."
          actionLabel="Inviter un administrateur"
          actionIcon={<Plus size={20} />}
          actionVariant="primary"
          onAction={onInviteAdmin}
          titleClassName="text-[#52617D] dark:text-gray-200"
        />
      </div>

      {/* INFORMATION */}
      <div className="mt-5">
        <InfoBanner
          message="Les administrateurs disposent des droits de gestion de la structure."
          className="text-base sm:text-lg"
        />
      </div>
    </WhiteCard>
  );
}
