
import {
  Handshake,
  Inbox,
  Hourglass,
  Pencil,
  CheckCircle2,
} from 'lucide-react';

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
    icon: <Hourglass size={14} />,
  },
  closed: {
    variant: 'neutral',
    icon: <Pencil size={14} />,
  },
  accepted: {
    variant: 'success',
    icon: <CheckCircle2 size={14} />,
  },
};

export function MyEventRequestsSection({
  requests = myEventRequestsData.requests,
}: MyEventRequestsSectionProps) {
  return (
    <WhiteCard
      title={myEventRequestsData.title}
      icon={<Inbox size={23} />}
      padding="md"
      headerClassName="!pb-3"
      contentClassName="!pt-0"
    >
      <HistorySection
        divider
        gap="none"
        className="!rounded-none !bg-transparent dark:!bg-transparent"
        headerClassName="hidden"
        contentClassName="!gap-0 !divide-y !divide-[#E1E6F0] dark:!divide-gray-700"
      >
        {requests.map((request) => {
          const config = statusConfig[request.status];

          return (
            <HistoryItem
              key={request.id}
              title={request.title}
              description={request.date}
              avatar={
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F8ECEC] text-[#762020] dark:bg-red-950/40 dark:text-red-300 sm:size-11">
                  <Handshake size={20} strokeWidth={1.8} />
                </div>
              }
              badge={
                <StatusBadge
                  variant={config.variant}
                  icon={config.icon}
                  size="sm"
                >
                  {request.statusLabel}
                </StatusBadge>
              }
              className="!items-center !gap-3 !py-3 sm:!gap-4 sm:!py-3.5"
              contentClassName="!min-w-0"
            />
          );
        })}
      </HistorySection>
    </WhiteCard>
  );
}
