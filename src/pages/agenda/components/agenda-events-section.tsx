
import { CalendarDays, Clock3, MapPin, Building2 } from 'lucide-react';

import { cn } from '@/lib/utils';

import { SectionTitle } from '../../../components/common/sectiontitle';
import { StatusBadge } from '../../../components/common/statusbadge';

import type {
  AgendaEvent,
  AgendaEventsSectionProps,
} from '../types/agenda-events.types';
import { DeadlineCard } from '../../../components/common/deadline-card';

function AgendaEventItem({ event }: { event: AgendaEvent }) {
  const metaItems = [
    <span key="date" className="inline-flex items-center gap-2">
      <CalendarDays size={19} className="shrink-0 text-[#667085]" />
      <span>{event.dateLabel}</span>
    </span>,

    <span key="location" className="inline-flex items-center gap-2">
      <MapPin size={19} className="shrink-0 text-[#667085]" />
      <span>{event.location}</span>
      <span aria-label="Drapeau du pays">{event.flag}</span>
    </span>,

    <span key="organizer" className="inline-flex items-center gap-2">
      <Building2 size={19} className="shrink-0 text-[#667085]" />
      <span>{event.organizer}</span>
    </span>,
  ];

  const extraBadges = event.sectors.map((sector) => (
    <StatusBadge
      key={sector}
      variant="neutral"
      size="sm"
      className="!min-h-8 !rounded-md !px-3"
    >
      {sector}
    </StatusBadge>
  ));

  return (
    <DeadlineCard
      countdown={event.day}
      closingDate={event.month}
      closingLabel={event.weekday}
      category={event.category}
      categoryVariant={event.categoryVariant}
      categoryIcon={event.categoryIcon}
      extraBadges={extraBadges}
      image={event.image}
      imageAlt={event.imageAlt}
      title={event.title}
      metaItems={metaItems}
      to={event.to}
      className="min-h-[180px]"
      dateClassName="w-[90px] sm:w-[105px] lg:w-[110px]"
    />
  );
}

export function AgendaEventsSection({
  data,
  className,
}: AgendaEventsSectionProps) {
  return (
    <section className={cn('flex min-w-0 flex-col gap-10', className)}>
      {/* ÉVÉNEMENTS À VENIR */}
      <div className="flex min-w-0 flex-col gap-5">
        {data.upcomingGroups.map((group) => (
          <div key={group.id} className="flex min-w-0 flex-col gap-4">
            {/* MONTH HEADER */}
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <h2 className="text-xl font-extrabold text-[#171F45] dark:text-white sm:text-2xl">
                {group.title}
              </h2>

              <span className="text-base font-medium text-[#64748B] dark:text-gray-400 sm:text-lg">
                {group.events.length} événements
              </span>

              <div className="hidden h-px min-w-8 flex-1 bg-[#DCE3ED] dark:bg-gray-700 sm:block" />
            </div>

            {/* EVENT CARDS */}
            <div className="flex min-w-0 flex-col gap-3">
              {group.events.map((event) => (
                <AgendaEventItem key={event.id} event={event} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* PAST EVENTS */}
      {data.pastEvents.length > 0 && (
        <div className="flex min-w-0 flex-col gap-5">
          <div className="border-t border-[#DCE3ED] pt-7 dark:border-gray-700">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <SectionTitle
                icon={<Clock3 size={25} />}
                title={data.pastEventsTitle}
                className="[&_h2]:text-2xl sm:[&_h2]:text-3xl"
              />

              <p className="text-sm font-medium text-[#64748B] dark:text-gray-400 sm:text-base">
                {data.pastEventsDescription}
              </p>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            {data.pastEvents.map((event) => (
              <AgendaEventItem key={event.id} event={event} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
