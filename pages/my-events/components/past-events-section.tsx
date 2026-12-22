
import { Clock3, Info } from 'lucide-react';

import type { PastEvent } from '../types/past-events.types';
import { pastEvents } from '../data/past-events.data';

import { SectionTitle } from '../../../components/common/sectiontitle';
import { WhiteCard } from '../../../components/common/whitecard';
import { DateBadge } from '../../../components/common/datebadge';
import { InlineMeta } from '../../../components/common/inline-meta';
import { StatusBadge } from '../../../components/common/statusbadge';
import { NumberTitle } from '../../../components/common/number-title';
import { AppButton } from '../../../components/common/appbutton';

interface PastEventsSectionProps {
  events?: PastEvent[];
  onReviewEvent?: (event: PastEvent) => void;
}

export function PastEventsSection({
  events = pastEvents,
  onReviewEvent,
}: PastEventsSectionProps) {
  return (
    <div className="w-full min-w-0 space-y-5">

      {/* SECTION TITLE */}
      <SectionTitle
        icon={<Clock3 size={24} />}
        title="Passés"
      />

      {/* EMPTY STATE */}
      {events.length === 0 ? (
        <WhiteCard padding="lg">
          <p className="text-lg sm:text-xl font-semibold text-[#64748B] dark:text-gray-400">
            Aucun événement passé.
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
              <div className="mt-5 grid min-w-0 grid-cols-1 items-center gap-5 sm:grid-cols-[84px_minmax(0,1fr)] lg:grid-cols-[84px_minmax(0,1fr)_220px] lg:gap-5">

                {/* DATE */}
                <div className="flex items-start">
                  <DateBadge
                    day={event.day}
                    month={event.month}
                    variant="light"
                    size="md"
                    className="!size-[72px] sm:!size-[78px] !bg-[#7B8494] !text-white"
                  />
                </div>

                {/* EVENT INFORMATION */}
                <div className="min-w-0 space-y-3">

                  {/* TITLE */}
                  <h3 className="break-words text-xl sm:text-2xl font-bold leading-tight text-[#293B70] dark:text-white">
                    {event.title}
                  </h3>

                  {/* DATE AND LOCATION */}
                  <InlineMeta
                    items={[event.date, event.location]}
                    className="text-base sm:text-lg font-medium"
                  />

                  {/* STATUS */}
                  <div>
                    <StatusBadge
                      variant="info"
                      size="sm"
                      icon={<Info size={16} />}
                    >
                      {event.status}
                    </StatusBadge>
                  </div>

                  {/* EVENT STATISTICS */}
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-1">
                    <NumberTitle
                      number={event.confirmedAppointments}
                      title="rendez-vous réalisés"
                      numberClassName="!text-2xl sm:!text-3xl"
                      titleClassName="!text-base sm:!text-lg"
                    />

                    <NumberTitle
                      number={event.favoriteStructures}
                      title="structures en favoris"
                      numberClassName="!text-2xl sm:!text-3xl"
                      titleClassName="!text-base sm:!text-lg"
                    />
                  </div>

                </div>

                {/* ACTION */}
                <div className="flex w-full items-center lg:justify-end">
                  <AppButton
                    variant="outline"
                    size="lg"
                    fullWidth
                    className="!min-h-[56px] lg:!w-auto"
                    onClick={() => onReviewEvent?.(event)}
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
