import { useMemo, useState } from 'react';
import { UsersRound, UserRound, KeyRound } from 'lucide-react';

import { WhiteCard } from '@/components/common/whitecard';
import { AppSearch } from '@/components/common/appsearch';
import {
  HistorySection,
  HistoryItem,
} from '@/components/common/historysection';
import { StatusBadge } from '@/components/common/statusbadge';
import { AppButton } from '@/components/common/appbutton';

import { members as defaultMembers } from '../data/members.data';

import type {
  Member,
  MembersSectionProps,
} from '../types/members.types';

function MemberAvatar({ member }: { member: Member }) {
  return (
    <div
      className="flex size-12 sm:size-14 shrink-0 items-center justify-center rounded-full"
      style={{ backgroundColor: member.avatarBackground }}
    >
      <UserRound
        size={29}
        strokeWidth={1.8}
        style={{ color: member.avatarColor }}
      />
    </div>
  );
}

export function MembersSection({
  members = defaultMembers,
  onInviteAsAdmin,
  onRemoveMember,
}: MembersSectionProps) {
  const [search, setSearch] = useState('');

  const filteredMembers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) return members;

    return members.filter((member) =>
      `${member.name} ${member.position}`
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [members, search]);

  return (
    <WhiteCard
      title={
        <span className="inline-flex items-center gap-3">
          <UsersRound
            size={25}
            className="shrink-0 text-[#293B70] dark:text-white"
          />
          Membres ({members.length})
        </span>
      }
      description="Toutes les personnes affiliées, administrateurs compris."
      padding="lg"
      headerClassName="!pb-4"
      contentClassName="!pt-0"
    >
      {/* SEARCH */}
      <div className="mb-4">
        <AppSearch
          value={search}
          onChange={setSearch}
          placeholder="Filtrer par nom ou poste"
        />
      </div>

      {/* MEMBERS LIST */}
      <HistorySection
        title=""
        gap="none"
        divider
        headerClassName="!hidden"
      >
        {filteredMembers.length === 0 ? (
          <p className="py-5 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
            Aucun membre ne correspond à votre recherche.
          </p>
        ) : (
          filteredMembers.map((member) => (
            <HistoryItem
              key={member.id}
              avatar={<MemberAvatar member={member} />}
              title={
                <div className="flex flex-wrap items-center gap-2">
                  <span>{member.name}</span>

                  {member.isAdmin && (
                    <StatusBadge
                      variant="info"
                      size="sm"
                      icon={<KeyRound size={14} />}
                    >
                      Admin
                    </StatusBadge>
                  )}
                </div>
              }
              description={`${member.position} · ${member.joinedAt}`}
              trailing={
                member.isCurrentUser ? (
                  <span className="text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
                    Vous
                  </span>
                ) : undefined
              }
              action={
                !member.isCurrentUser ? (
                  <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
                    {!member.isAdmin && (
                      <AppButton
                        variant="outline"
                        size="md"
                        icon={<KeyRound size={19} />}
                        onClick={() => onInviteAsAdmin?.(member)}
                        className="w-full sm:w-auto"
                      >
                        Inviter comme admin
                      </AppButton>
                    )}

                    <AppButton
                      variant="link"
                      size="md"
                      onClick={() => onRemoveMember?.(member)}
                      className="w-full sm:w-auto text-[#356A9A] dark:text-blue-400"
                    >
                      Retirer
                    </AppButton>
                  </div>
                ) : undefined
              }
              className="flex-col items-stretch gap-3 py-4 sm:flex-row sm:items-center sm:gap-4"
              contentClassName="min-w-0"
            />
          ))
        )}
      </HistorySection>
    </WhiteCard>
  );
}