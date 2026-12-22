
import { Hourglass, Info } from 'lucide-react';

import type { OngoingEvent } from '../types/ongoing-events.types';
import { ongoingEvents } from '../data/ongoing-events.data';

import { SectionTitle } from '../../../components/common/sectiontitle';
import { WhiteCard } from '../../../components/common/whitecard';
import { DateBadge } from '../../../components/common/datebadge';
import { InlineMeta } from '../../../components/common/inline-meta';
import { AppButton } from '../../../components/common/appbutton';
import { StatusBadge } from '../../../components/common/statusbadge';
import { InfoBanner } from '../../../components/common/infobanner';

interface OngoingEventsSectionProps {
  events?: OngoingEvent[];
  onOpenEvent?: (event: OngoingEvent) => void;
}

export function OngoingEventsSection({
  events = ongoingEvents,
  onOpenEvent,
}: OngoingEventsSectionProps) {
  return (
    <div className="w-full min-w-0 space-y-5">

      {/* SECTION TITLE */}
      <SectionTitle
        icon={<Hourglass size={24} />}
        title="En cours d’inscription"
      />

      {/* EVENTS LIST */}
      {events.length === 0 ? (
        <WhiteCard padding="lg">
          <p className="text-lg sm:text-xl font-semibold text-[#64748B] dark:text-gray-400">
            Aucun événement en cours d'inscription.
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
                    variant="primary"
                    size="md"
                    className="!size-[72px] sm:!size-[78px]"
                  />
                </div>

                {/* EVENT INFORMATION */}
                <div className="min-w-0 space-y-2">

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
                  <div className="pt-1">
                    <StatusBadge
                      variant={event.statusVariant}
                      size="sm"
                      icon={<Hourglass size={16} />}
                    >
                      {event.status}
                    </StatusBadge>
                  </div>

                  {/* INFORMATION */}
                  <InfoBanner
                    icon={<Info size={18} />}
                    message={event.information}
                    className="items-start !gap-2"
                    iconClassName="mt-1"
                    textClassName="text-base sm:text-lg font-medium"
                  />

                </div>

                {/* ACTION */}
                <div className="flex w-full items-center lg:justify-end">
                  <AppButton
                    variant="outline"
                    size="lg"
                    fullWidth
                    className="!min-h-[56px] lg:!w-auto"
                    onClick={() => onOpenEvent?.(event)}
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
