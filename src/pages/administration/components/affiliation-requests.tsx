
import { Check, Inbox, UserRound, X } from 'lucide-react';

import type {
  AffiliationRequest,
  AffiliationRequestsProps,
} from '../types/affiliation-request.types';

import { affiliationRequests } from '../data/affiliation-requests.data';

import { WhiteCard } from '@/components/common/whitecard';
import { HistoryItem } from '@/components/common/historysection';
import { AppButton } from '@/components/common/appbutton';

function RequestAvatar({ request }: { request: AffiliationRequest }) {
  return (
    <div
      className="flex size-12 sm:size-14 shrink-0 items-center justify-center rounded-full"
      style={{ backgroundColor: request.avatarBackground }}
    >
      <UserRound
        size={27}
        strokeWidth={1.8}
        style={{ color: request.avatarColor }}
      />
    </div>
  );
}

export function AffiliationRequests({
  requests = affiliationRequests,
  onAccept,
  onRefuse,
}: AffiliationRequestsProps) {
  return (
    <WhiteCard
      title="Demandes d’affiliation"
      icon={
        <Inbox
          size={25}
          className="shrink-0 text-[#293B70] dark:text-white"
        />
      }
      description={`${requests.length} personnes souhaitent rejoindre la structure. Elles seront notifiées de votre réponse.`}
      padding="lg"
      headerClassName="!pb-4"
      contentClassName="!pt-0"
    >
      <div className="flex min-w-0 flex-col">
        {requests.length === 0 ? (
          <p className="py-5 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
            Aucune demande d’affiliation pour le moment.
          </p>
        ) : (
          requests.map((request) => (
            <HistoryItem
              key={request.id}
              avatar={<RequestAvatar request={request} />}
              title={request.name}
              description={
                <span>
                  Poste déclaré : {request.position}
                  {request.location && ` · ${request.location}`}
                  {' · '}
                  {request.submittedAt}
                </span>
              }
              badge={
                request.message ? (
                  <p className="text-base sm:text-lg italic font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
                    « {request.message} »
                  </p>
                ) : undefined
              }
              className="flex-col items-stretch gap-3 py-4 sm:flex-row sm:items-center sm:gap-4"
              contentClassName="flex-1"
              action={
                <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row">
                  <AppButton
                    variant="outline"
                    size="md"
                    icon={<X size={20} />}
                    onClick={() => onRefuse?.(request)}
                    className="w-full sm:w-auto"
                  >
                    Refuser
                  </AppButton>

                  <AppButton
                    variant="primary"
                    size="md"
                    icon={<Check size={20} />}
                    onClick={() => onAccept?.(request)}
                    className="w-full sm:w-auto"
                  >
                    Accepter
                  </AppButton>
                </div>
              }
              divider
            />
          ))
        )}
      </div>
    </WhiteCard>
  );
}
