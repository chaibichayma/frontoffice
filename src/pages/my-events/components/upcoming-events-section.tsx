
import { CalendarDays, CheckCircle2, Info } from 'lucide-react';

import type { UpcomingEvent } from '../types/upcoming-events.types';
import { upcomingEvents } from '../data/upcoming-events.data';

import { SectionTitle } from '../../../components/common/sectiontitle';
import { WhiteCard } from '../../../components/common/whitecard';
import { DateBadge } from '../../../components/common/datebadge';
import { InlineMeta } from '../../../components/common/inline-meta';
import { StatusBadge } from '../../../components/common/statusbadge';
import { NumberTitle } from '../../../components/common/number-title';
import { InfoBanner } from '../../../components/common/infobanner';
import { AppButton } from '../../../components/common/appbutton';

interface UpcomingEventsSectionProps {
  events?: UpcomingEvent[];
  onOpenEvent?: (event: UpcomingEvent) => void;
}

export function UpcomingEventsSection({
  events = upcomingEvents,
  onOpenEvent,
}: UpcomingEventsSectionProps) {
  return (
    <div className="w-full min-w-0 space-y-5">

      <SectionTitle
        icon={<CalendarDays size={25} />}
        title="À venir"
      />

      {events.length === 0 ? (
        <WhiteCard padding="lg">
          <p className="text-lg sm:text-xl font-semibold text-[#64748B] dark:text-gray-400">
            Aucun événement à venir.
          </p>
        </WhiteCard>
      ) : (
        <div className="flex flex-col gap-4">

          {events.map((event) => (
            <WhiteCard
              key={event.id}
              padding="lg"
              contentClassName="!pt-0"
            >
              <div className="mt-5 grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-[78px_minmax(0,1fr)] lg:grid-cols-[78px_minmax(0,1fr)_226px] lg:gap-5">

                {/* DATE */}
                <div className="flex items-start">
                  <DateBadge
                    day={event.day}
                    month={event.month}
                    variant="primary"
                    size="md"
                    className="!size-[72px] sm:!size-[78px]"
                  />
                </div>

                {/* EVENT DETAILS */}
                <div className="min-w-0">

                  {/* TITLE + DATE */}
                  <div className="space-y-1">
                    <h3 className="break-words text-xl sm:text-2xl font-bold leading-tight text-[#293B70] dark:text-white">
                      {event.title}
                    </h3>

                    <InlineMeta
                      items={[event.date, event.location]}
                      className="text-base sm:text-lg font-medium"
                    />
                  </div>

                  {/* STATUS */}
                  <div className="mt-3">
                    <StatusBadge
                      variant={event.statusVariant}
                      size="sm"
                      icon={<CheckCircle2 size={16} />}
                      className="!min-h-8 !px-3 !text-sm sm:!text-base"
                    >
                      {event.status}
                    </StatusBadge>
                  </div>

                  {/* STATISTICS - LOWER POSITION */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">

                    <NumberTitle
                      number={event.confirmedAppointments}
                      title="rendez-vous confirmés"
                      numberClassName="!text-2xl sm:!text-3xl"
                      titleClassName="!text-base sm:!text-lg !font-medium"
                    />

                    <NumberTitle
                      number={event.pendingAppointments}
                      title="en attente de réponse"
                      numberClassName="!text-2xl sm:!text-3xl"
                      titleClassName="!text-base sm:!text-lg !font-medium"
                    />

                  </div>

                  {/* AVAILABLE SLOTS */}
                  <div className="mt-3">
                    <NumberTitle
                      number={event.availableSlots}
                      title="créneaux encore libres"
                      numberClassName="!text-2xl sm:!text-3xl"
                      titleClassName="!text-base sm:!text-lg !font-medium"
                    />
                  </div>

                  {/* RESERVATION DEADLINE */}
                  <div className="mt-2">
                    <InfoBanner
                      icon={<Info size={18} />}
                      message={event.reservationDeadline}
                      className="!w-fit !gap-2"
                      textClassName="!text-base sm:!text-lg !font-medium"
                    />
                  </div>

                </div>

                {/* ACTION BUTTON */}
                <div className="flex items-center lg:justify-end">
                  <AppButton
                    variant="secondary"
                    size="lg"
                    onClick={() => onOpenEvent?.(event)}
                    fullWidth
                    className="!min-h-[56px] !px-5 !text-lg lg:!w-auto"
                  >
                    {event.actionLabel}
                  </AppButton>
                </div>

              </div>
            </WhiteCard>
          ))}

        </div>
      )}
    </div>
  );
}
