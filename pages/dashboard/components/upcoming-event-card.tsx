
import { Handshake, ChevronRight, CheckCircle2 } from 'lucide-react';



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
      title={data.title}
      description={data.description}
      icon={
        <Handshake
          size={23}
          className="text-[#781D1D] dark:text-red-400"
        />
      }
      action={
        <AppButton
          variant="link"
          size="md"
          label="Tous mes événements"
          icon={<ChevronRight size={19} />}
          iconPosition="right"
          to={data.allEventsUrl}
        />
      }
      padding="md"
      className={className}
      headerClassName="pb-4"
    >
      <div className="space-y-5">

        {/* UPCOMING EVENT */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">

          {/* DATE */}
          <DateBadge
            day={data.day}
            month={data.month}
            variant="primary"
            size="md"
          />

          {/* EVENT INFORMATION */}
          <div className="flex min-w-0 flex-1 flex-col items-start gap-2">

            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#171F45] dark:text-white">
              {data.eventName}
            </h3>

            <p className="text-sm sm:text-base text-[#64748B] dark:text-gray-400">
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
    </WhiteCard>
  );
}
