
import {
  Flag,
  Plus,
  CheckCircle2,
  Clock3,
  Pencil,
} from 'lucide-react';

import type { ReactNode } from 'react';

import type {
  OrganizedEvent,
  OrganizedEventStatus,
  OrganizedEventsSectionProps,
} from '../types/organized-events.types';

import { organizedEventsData } from '../data/organized-events.data';

import { PageHeader } from '../../../components/common/pageheader';
import { AppButton } from '../../../components/common/appbutton';
import { WhiteCard } from '../../../components/common/whitecard';
import { HistoryItem } from '../../../components/common/historysection';
import { StatusBadge } from '../../../components/common/statusbadge';

const statusConfig: Record<
  OrganizedEventStatus,
  {
    label: string;
    variant: 'success' | 'warning' | 'neutral';
    icon?: ReactNode;
  }
> = {
  published: {
    label: 'Publié',
    variant: 'success',
    icon: <CheckCircle2 size={16} />,
  },
  pending: {
    label: "En cours d'instruction par BCD",
    variant: 'warning',
    icon: <Clock3 size={16} />,
  },
  closed: {
    label: 'Clos',
    variant: 'neutral',
    icon: <Pencil size={15} />,
  },
};

export function OrganizedEventsSection({
  data = organizedEventsData,
  onCreate,
  onFollow,
  onReport,
}: OrganizedEventsSectionProps) {
  const renderStatus = (status: OrganizedEventStatus) => {
    const config = statusConfig[status];

    return (
      <StatusBadge
        variant={config.variant}
        size="md"
        icon={config.icon}
      >
        {config.label}
      </StatusBadge>
    );
  };

  const renderEventAction = (event: OrganizedEvent) => {
    if (!event.actionLabel) return undefined;

    if (event.status === 'published') {
      return (
        <AppButton
          variant="primary"
          size="md"
          onClick={() => onFollow?.(event)}
        >
          {event.actionLabel}
        </AppButton>
      );
    }

    if (event.status === 'closed') {
      return (
        <AppButton
          variant="outline"
          size="md"
          onClick={() => onReport?.(event)}
        >
          {event.actionLabel}
        </AppButton>
      );
    }

    return undefined;
  };

  return (
    <div className="w-full min-w-0 space-y-6">

      {/* PAGE HEADER */}
      <PageHeader
        title={data.title}
        description={data.description}
        actions={
          <AppButton
            variant="outline"
            size="lg"
            icon={<Plus size={21} />}
            onClick={onCreate}
          >
            Demander un nouvel événement
          </AppButton>
        }
      />

      {/* EVENTS CARD */}
      <WhiteCard
  padding="lg"
  title={data.eventsTitle}
  icon={
    <Flag
      size={25}
      className="text-[#781D1D] dark:text-red-400"
    />
  }
  headerClassName="!pb-2"
  contentClassName="!pt-0"
>
        <div className="flex min-w-0 flex-col divide-y divide-[#E1E6F0] dark:divide-gray-700">
          {data.events.map((event: OrganizedEvent) => (
            <HistoryItem
              key={event.id}
              title={event.title}
              avatar={
                <div
                  className={`
                    flex size-[54px] shrink-0 items-center justify-center
                    rounded-xl text-xl font-bold
                    ${
                      event.status === 'published'
                        ? 'bg-[#781D1D] text-white dark:bg-red-900'
                        : 'bg-[#EEF1F6] text-[#52617D] dark:bg-gray-700 dark:text-gray-200'
                    }
                  `}
                >
                  {event.day ?? '—'}
                </div>
              }
              description={
                <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
                  {event.date && <span>{event.date}</span>}

                  {event.details && (
                    <>
                      <span>·</span>
                      <span>{event.details}</span>
                    </>
                  )}

                  {event.highlight && (
                    <>
                      <span>·</span>
                      <span className="font-bold text-[#806116] dark:text-amber-400">
                        {event.highlight}
                      </span>
                    </>
                  )}
                </div>
              }
              trailing={
                <div className="flex flex-wrap items-center justify-end gap-2">
                  {renderStatus(event.status)}
                </div>
              }
              action={renderEventAction(event)}
              className="flex-col items-stretch gap-3 py-4 sm:flex-row sm:items-center"
              contentClassName="min-w-0"
            />
          ))}
        </div>
      </WhiteCard>
    </div>
  );
}
