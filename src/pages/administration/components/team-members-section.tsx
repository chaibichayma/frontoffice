
import { Plus, UsersRound, X, Info } from 'lucide-react';

import { WhiteCard } from '@/components/common/whitecard';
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
  const maxAdministrators = 3;
  const currentCount = members.length;

  return (
    <WhiteCard
      title="Administrateurs"
      icon={
        <UsersRound
          size={25}
          className="shrink-0 text-[#293B70] dark:text-white"
        />
      }
      padding="lg"
      contentClassName="!pt-0"
    >
      <div className="space-y-5">
        {/* ADMINISTRATORS COUNT */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1">
            {Array.from({ length: maxAdministrators }).map((_, index) => (
              <span
                key={index}
                className={`h-2.5 w-5 rounded-sm ${
                  index < currentCount
                    ? 'bg-[#293B70] dark:bg-blue-400'
                    : 'bg-[#D9DEEA] dark:bg-gray-700'
                }`}
              />
            ))}
          </div>

          <span className="text-base font-bold text-[#293B70] dark:text-white sm:text-lg">
            {currentCount} sur {maxAdministrators} administrateurs
          </span>
        </div>

        {/* MEMBERS CARDS */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {members.map((member: TeamMember) => (
            <div
              key={member.id}
              className="flex min-h-[246px] flex-col rounded-2xl border border-[#D9DEE8] bg-white p-5 dark:border-gray-700 dark:bg-gray-900"
            >
              {/* MEMBER INFORMATION */}
              <div className="flex items-start gap-3.5">
                <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#EDF2FA] dark:bg-gray-800">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="size-full object-cover"
                    />
                  ) : (
                    <UsersRound
                      size={26}
                      className="text-[#9AAFD0] dark:text-gray-400"
                    />
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="text-lg font-bold leading-7 text-[#202B45] dark:text-white">
                    {member.name}
                    {member.isCurrentUser && (
                      <span className="font-medium text-[#64748B] dark:text-gray-400">
                        {' '}(vous)
                      </span>
                    )}
                  </h3>

                  <p className="text-base leading-6 text-[#64748B] dark:text-gray-400 sm:text-lg">
                    {member.role}
                  </p>
                </div>
              </div>

              {/* REMOVE ROLE BUTTON */}
              {member.canRemoveRole && (
                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => onRemoveRole?.(member)}
                    className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-lg border border-[#CBD1DB] bg-white px-4 py-2.5 text-base font-semibold text-[#52617D] transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800 sm:w-auto"
                  >
                    <X size={19} />
                    Retirer le rôle
                  </button>
                </div>
              )}
            </div>
          ))}

          {/* INVITATION PLACE */}
          {currentCount < maxAdministrators && (
            <div className="flex min-h-[246px] flex-col rounded-2xl border border-dashed border-[#C9CED9] bg-[#FAFBFD] p-5 dark:border-gray-600 dark:bg-gray-900/60">
              <h3 className="text-lg font-bold text-[#52617D] dark:text-gray-200">
                Place libre
              </h3>

              <p className="mt-3 text-base leading-7 text-[#64748B] dark:text-gray-400 sm:text-lg">
                Invitez un membre, un expert ou un collègue par email ; il
                accepte l'invitation.
              </p>

              <button
                type="button"
                onClick={onInviteAdmin}
                className="mt-auto inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-lg bg-[#293B70] px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-[#1F2E59] dark:bg-blue-700 dark:hover:bg-blue-600"
              >
                <Plus size={20} />
                Inviter un administrateur
              </button>
            </div>
          )}
        </div>

        {/* INFORMATION */}
        <div className="flex items-start gap-3 pt-0.5 text-[#52617D] dark:text-gray-300">
          <Info
            size={19}
            className="mt-0.5 shrink-0 text-[#293B70] dark:text-blue-400"
          />

          <p className="text-sm leading-6 sm:text-base">
            Seuls les administrateurs publient au nom de la structure, gèrent
            sa fiche, valident les affiliations et partagent sa messagerie.
          </p>
        </div>
      </div>
    </WhiteCard>
  );
}
