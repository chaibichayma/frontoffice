
import { CalendarDays, CheckCircle2, Pencil } from 'lucide-react';

import type { PublishedEventsProps } from '../types/published-events.types';
import type { PublishedEvent } from '../types/published-events.types';

import { publishedEventsData } from '../data/published-events.data';

import { WhiteCard } from '@/components/common/whitecard';
import { HistorySection, HistoryItem } from '@/components/common/historysection';
import { StatusBadge } from '@/components/common/statusbadge';

import { cn } from '@/lib/utils';

export function PublishedEventsSection({
  events = publishedEventsData,
  className,
  onEventClick,
}: PublishedEventsProps) {
  const renderEvent = (event: PublishedEvent) => (
    <HistoryItem
      key={event.id}
      title={event.title}
      description={`${event.date} · ${event.location}`}
      avatar={
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F9EEEE] text-[#7B2929] dark:bg-red-950/40 dark:text-red-300 sm:size-11">
          <CalendarDays size={20} strokeWidth={1.8} />
        </div>
      }
      badge={
        <StatusBadge
          variant={event.statusVariant}
          size="sm"
          icon={
            event.statusVariant === 'success' ? (
              <CheckCircle2 size={14} />
            ) : (
              <Pencil size={13} />
            )
          }
        >
          {event.status}
        </StatusBadge>
      }
      onClick={onEventClick ? () => onEventClick(event) : undefined}
      className={cn(
        '!items-center !gap-3 !py-3 sm:!gap-4 sm:!py-4',
        onEventClick && 'cursor-pointer',
      )}
      contentClassName="!min-w-0"
    />
  );

  return (
    <WhiteCard
      title="Mes événements publiés"
      description="Un événement masqué par BCD se corrige, puis vous demandez sa remise en ligne."
      icon={
        <CalendarDays
          size={24}
          className="text-[#7B2929] dark:text-red-300"
        />
      }
      className={className}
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
        {events.map(renderEvent)}
      </HistorySection>
    </WhiteCard>
  );
}
