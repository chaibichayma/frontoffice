import { Handshake, Inbox, Hourglass, Pencil, CheckCircle2 } from 'lucide-react';

import { WhiteCard } from '../../../components/common/whitecard';
import {
  HistorySection,
  HistoryItem,
} from '../../../components/common/historysection';
import { StatusBadge } from '../../../components/common/statusbadge';

import { myEventRequestsData } from '../data/my-event-requests.data';

import type {
  EventRequest,
  EventRequestStatus,
} from '../types/my-event-requests.types';

interface MyEventRequestsSectionProps {
  requests?: EventRequest[];
}

const statusConfig: Record<
  EventRequestStatus,
  {
    variant: 'warning' | 'neutral' | 'success';
    icon: React.ReactNode;
  }
> = {
  pending: {
    variant: 'warning',
    icon: <Hourglass size={15} />,
  },
  closed: {
    variant: 'neutral',
    icon: <Pencil size={15} />,
  },
  accepted: {
    variant: 'success',
    icon: <CheckCircle2 size={15} />,
  },
};

export function MyEventRequestsSection({
  requests = myEventRequestsData.requests,
}: MyEventRequestsSectionProps) {
  return (
    <WhiteCard
      title={myEventRequestsData.title}
      icon={<Inbox size={23} />}
      padding="lg"
    >
      <HistorySection
  divider
  gap="none"
>
        {requests.map((request) => {
          const config = statusConfig[request.status];

          return (
            <HistoryItem
              key={request.id}
              title={request.title}
              description={request.date}
              avatar={
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8ECEC] text-[#762020] dark:bg-red-950/40 dark:text-red-300">
                  <Handshake size={21} />
                </div>
              }
              badge={
                <StatusBadge
                  variant={config.variant}
                  icon={config.icon}
                  size="md"
                >
                  {request.statusLabel}
                </StatusBadge>
              }
            />
          );
        })}
      </HistorySection>
    </WhiteCard>
  );
}