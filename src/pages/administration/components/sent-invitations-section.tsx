
import { Mail, Send, Plus, Hourglass } from 'lucide-react';

import { ColoredText } from '../../../components/common/coloredtext';
import { HistoryItem } from '../../../components/common/historysection';
import { StatusBadge } from '../../../components/common/statusbadge';
import { AppButton } from '../../../components/common/appbutton';
import { DetailsCard } from '../../../components/common/detailscard';

import { sentInvitations } from '../data/sent-invitations.data';

import type {
  SentInvitation,
  SentInvitationsSectionProps,
} from '../types/sent-invitations.types';

export function SentInvitationsSection({
  invitations = sentInvitations,
  onCancelInvitation,
  onInviteColleague,
}: SentInvitationsSectionProps) {
  const getStatusVariant = (status: SentInvitation['status']) => {
    switch (status) {
      case 'accepted':
        return 'success';
      case 'expired':
        return 'neutral';
      default:
        return 'warning';
    }
  };

  return (
    <DetailsCard
      title="Invitations envoyées"
      icon={
        <Send
          size={25}
          className="shrink-0 text-[#293B70] dark:text-white"
        />
      }
      showHeader
      padding="none"
      className="w-full"
      headerClassName="!px-5 sm:!px-7 !pt-5 sm:!pt-6 !pb-3"
      contentClassName="!px-5 sm:!px-7 !pt-0"
      footerClassName="!px-5 sm:!px-7 !py-4"
      footer={
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <ColoredText
            variant="muted"
            size="md"
            textClassName="font-medium"
          >
            Les invitations acceptées rejoignent la liste des membres.
          </ColoredText>

          <AppButton
            variant="outline"
            size="md"
            icon={<Plus size={20} />}
            onClick={onInviteColleague}
            className="w-full sm:w-auto"
          >
            Inviter un collègue
          </AppButton>
        </div>
      }
    >
      <div className="flex min-w-0 flex-col">
        {invitations.length === 0 ? (
          <p className="py-4 text-base sm:text-lg font-medium text-[#64748B] dark:text-gray-400">
            Aucune invitation envoyée pour le moment.
          </p>
        ) : (
          invitations.map((invitation) => (
            <HistoryItem
              key={invitation.id}
              title={invitation.email}
              description={`${invitation.role} · envoyée le ${invitation.sentAt} · expire le ${invitation.expiresAt}`}
              avatar={
                <div className="flex size-11 items-center justify-center rounded-full bg-[#E9EDF5] text-[#293B70] dark:bg-gray-700 dark:text-gray-200">
                  <Mail size={21} />
                </div>
              }
              trailing={
                <StatusBadge
                  variant={getStatusVariant(invitation.status)}
                  size="md"
                  icon={
                    invitation.status === 'pending' ? (
                      <Hourglass size={15} />
                    ) : undefined
                  }
                >
                  {invitation.statusLabel}
                </StatusBadge>
              }
              action={
                invitation.status === 'pending' ? (
                  <AppButton
                    variant="link"
                    size="md"
                    onClick={() => onCancelInvitation?.(invitation)}
                    className="text-[#356A9A] dark:text-blue-400"
                  >
                    Annuler
                  </AppButton>
                ) : undefined
              }
              className="flex-wrap sm:flex-nowrap !py-4"
              contentClassName="min-w-0"
              divider
            />
          ))
        )}
      </div>
    </DetailsCard>
  );
}
