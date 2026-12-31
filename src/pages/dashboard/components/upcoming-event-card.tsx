
import {
  Handshake,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';

import type { UpcomingEventData } from '../types/dashboard.types';
import { upcomingEventData } from '../data/dashboard.data';

import { DateBadge } from '../../../components/common/datebadge';
import { WhiteCard } from '../../../components/common/whitecard';
import { AppButton } from '../../../components/common/appbutton';
import { StatusBadge } from '../../../components/common/statusbadge';
import { NumberTitle } from '../../../components/common/number-title';
import { PersonAppointmentRow } from '../../../components/common/person-appointment-row';

interface UpcomingEventCardProps {
  data?: UpcomingEventData;
  className?: string;
}

export function UpcomingEventCard({
  data = upcomingEventData,
  className,
}: UpcomingEventCardProps) {
  return (
    <WhiteCard
      padding="md"
      className={className}
      showHeader={false}
    >
      <div className="w-full min-w-0">

        {/* CARD HEADER */}
        <div className="flex w-full min-w-0 items-center justify-between gap-3">

          {/* ICON + TITLE */}
          <div className="flex min-w-0 items-center gap-3">
            <Handshake
              size={23}
              className="shrink-0 text-[#781D1D] dark:text-red-400"
            />

            <h2 className="min-w-0 text-base font-bold text-[#171F45] dark:text-white sm:text-lg">
              {data.title}
            </h2>
          </div>

          {/* ACTION BUTTON */}
          <div className="shrink-0">
            <AppButton
              variant="link"
              size="md"
              label="Tous mes événements"
              icon={<ChevronRight size={19} />}
              iconPosition="right"
              to={data.allEventsUrl}
            />
          </div>
        </div>

        {/* DESCRIPTION */}
        <p className="mt-0.5 text-sm leading-relaxed text-[#64748B] dark:text-gray-400 sm:text-base">
          {data.description}
        </p>

        {/* CARD CONTENT */}
        <div className="mt-5 space-y-5">

          {/* UPCOMING EVENT */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">

            {/* DATE */}
            <DateBadge
              day={data.day}
              month={data.month}
              variant="primary"
              size="lg"
            />

            {/* EVENT INFORMATION */}
            <div className="flex min-w-0 flex-1 flex-col items-start gap-2">

              <h3 className="text-base font-bold text-[#171F45] dark:text-white sm:text-lg lg:text-xl">
                {data.eventName}
              </h3>

              <p className="text-sm text-[#64748B] dark:text-gray-400 sm:text-base">
                {data.eventDate} · {data.eventLocation}
              </p>

              <StatusBadge
                variant="success"
                icon={<CheckCircle2 size={15} />}
              >
                {data.statusLabel}
              </StatusBadge>

              <AppButton
                variant="maroon"
                size="md"
                label="Mon espace événement"
                to={data.eventSpaceUrl}
                className="mt-1"
              />
            </div>
          </div>

          {/* EVENT STATISTICS */}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            {data.statistics.map((statistic) => (
              <NumberTitle
                key={statistic.id}
                number={statistic.number}
                title={statistic.title}
              />
            ))}
          </div>

          {/* NEXT APPOINTMENT */}
          {data.appointment && (
            <PersonAppointmentRow
              name={data.appointment.name}
              description={data.appointment.description}
              actionLabel="Détail"
              actionTo={data.appointment.to}
            />
          )}

        </div>
      </div>
    </WhiteCard>
  );
}
