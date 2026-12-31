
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
      className="flex size-10 shrink-0 items-center justify-center rounded-full sm:size-12"
      style={{ backgroundColor: request.avatarBackground }}
    >
      <UserRound
        size={23}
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
          size={23}
          className="shrink-0 text-[#293B70] dark:text-white"
        />
      }
      description={`${requests.length} personnes souhaitent rejoindre la structure. Elles seront notifiées de votre réponse.`}
      padding="lg"
      headerClassName="!pb-3"
      contentClassName="!pt-0"
    >
      <div className="flex min-w-0 flex-col">
        {requests.length === 0 ? (
          <p className="py-3 text-sm font-medium text-[#64748B] dark:text-gray-400">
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
                  <p className="text-sm italic font-normal leading-relaxed text-[#64748B] dark:text-gray-400">
                    « {request.message} »
                  </p>
                ) : undefined
              }
              className="
                flex-col items-stretch gap-2
                border-b border-[#E1E6F0] py-3
                last:border-b-0
                dark:border-gray-700
                sm:flex-row sm:items-center sm:gap-3
              "
              contentClassName="min-w-0 flex-1"
              action={
                <div className="flex w-full shrink-0 flex-row gap-2 sm:w-auto">
                  <AppButton
                    variant="outline"
                    label="Refuser"
                    size="md"
                    icon={<X size={17} />}
                    onClick={() => onRefuse?.(request)}
                    fullWidth
                  />

                  <AppButton
                    variant="primary"
                    label="Accepter"
                    size="md"
                    icon={<Check size={17} />}
                    onClick={() => onAccept?.(request)}
                    fullWidth
                  />
                </div>
              }
            />
          ))
        )}
      </div>
    </WhiteCard>
  );
}
