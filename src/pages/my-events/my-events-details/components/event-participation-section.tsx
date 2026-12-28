
import {
  Ticket,
  Hourglass,
  CalendarDays,
  Globe,
  MonitorSmartphone,
  Landmark,
} from 'lucide-react';

import { WhiteCard } from '../../../../components/common/whitecard';
import {
  HistorySection,
  HistoryItem,
} from '../../../../components/common/historysection';
import { ProgressField } from '../../../../components/common/progressfield';
import { AppButton } from '../../../../components/common/appbutton';
import { NumberTitle } from '../../../../components/common/number-title';

import type { EventParticipationData } from '../types/event-detail.types';
import { eventParticipation } from '../data/event-detail.data';

interface EventParticipationSectionProps {
  data?: EventParticipationData;
  onViewParticipants?: () => void;
}

const iconContainerClass =
  'flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF1FA] text-[#29346F] dark:bg-gray-700 dark:text-blue-300';

const labelClass =
  'block text-base font-medium text-[#64748B] dark:text-gray-400 sm:text-lg';

const valueClass =
  'block break-words text-lg font-bold leading-snug text-[#171F45] dark:text-white sm:text-xl';

export function EventParticipationSection({
  data = eventParticipation,
  onViewParticipants,
}: EventParticipationSectionProps) {
  const remainingPlaces = Math.max(
    0,
    data.capacity - data.registered,
  );

  return (
    <WhiteCard
      padding="lg"
      showHeader={false}
      contentClassName="!p-0"
    >
      <div className="min-w-0 space-y-5 px-1 py-3 sm:px-2 sm:py-4">

        {/* HEADER */}
        <div className="flex items-center gap-3">
          <Ticket
            size={25}
            strokeWidth={2}
            className="shrink-0 text-[#356A9A] dark:text-blue-400"
          />

          <h2 className="text-2xl font-bold text-[#293B70] dark:text-white sm:text-3xl">
            Participer
          </h2>
        </div>

        {/* REGISTRATION PROGRESS */}
        <div className="space-y-3">

          <ProgressField
            value={data.registered}
            max={data.capacity}
            showPercentage={false}
            color="danger"
            size="md"
            className="!block"
            barClassName="!h-3"
          />

          <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-2">

            <NumberTitle
              number={data.registered}
              title="inscrits"
              className="!gap-x-1"
              numberClassName="!text-xl sm:!text-2xl"
              titleClassName="!text-base !font-medium sm:!text-lg"
            />

            <NumberTitle
              number={remainingPlaces}
              title="places restantes"
              className="!gap-x-1"
              numberClassName="!text-xl sm:!text-2xl"
              titleClassName="!text-base !font-medium sm:!text-lg"
            />

          </div>
        </div>

        {/* PARTICIPATION DETAILS */}
        <HistorySection
          divider
          gap="none"
          className="!rounded-none !bg-transparent"
          contentClassName="!gap-0"
        >

          {/* DEADLINE */}
          <HistoryItem
            avatar={
              <div className={iconContainerClass}>
                <Hourglass size={21} />
              </div>
            }
            title={
              <div className="space-y-0.5">
                <span className={labelClass}>
                  Date limite indicative
                </span>
                <span className={valueClass}>
                  {data.deadline}
                </span>
              </div>
            }
            className="!items-center !gap-3 !py-3 sm:!py-4"
          />

          {/* EVENT DAYS */}
          {data.days.map((day, index) => (
            <HistoryItem
              key={`day-${index}`}
              avatar={
                <div className={iconContainerClass}>
                  <CalendarDays size={21} />
                </div>
              }
              title={
                <div className="space-y-0.5">
                  <span className={labelClass}>
                    {day.label}
                  </span>
                  <span className={valueClass}>
                    {day.value}
                  </span>
                </div>
              }
              className="!items-center !gap-3 !py-3 sm:!py-4"
            />
          ))}

          {/* TIMEZONE */}
          <HistoryItem
            avatar={
              <div className={iconContainerClass}>
                <Globe size={21} />
              </div>
            }
            title={
              <div className="space-y-0.5">
                <span className={labelClass}>
                  Fuseau horaire
                </span>
                <span className={valueClass}>
                  {data.timezone}
                </span>
              </div>
            }
            className="!items-center !gap-3 !py-3 sm:!py-4"
          />

          {/* FORMAT */}
          <HistoryItem
            avatar={
              <div className={iconContainerClass}>
                <MonitorSmartphone size={21} />
              </div>
            }
            title={
              <div className="space-y-0.5">
                <span className={labelClass}>
                  Format
                </span>
                <span className={valueClass}>
                  {data.format}
                </span>
              </div>
            }
            className="!items-center !gap-3 !py-3 sm:!py-4"
          />

          {/* FEE */}
          <HistoryItem
            avatar={
              <div className={iconContainerClass}>
                <Ticket size={21} />
              </div>
            }
            title={
              <div className="space-y-0.5">
                <span className={labelClass}>
                  Frais
                </span>
                <span className={valueClass}>
                  {data.fee}
                </span>
              </div>
            }
            className="!items-center !gap-3 !py-3 sm:!py-4"
          />

        </HistorySection>

        {/* REQUEST STATUS */}
        <div className="rounded-xl bg-[#FFF5DF] p-4 sm:p-5 dark:bg-amber-900/30">
          <div className="flex items-start gap-3">

            <Hourglass
              size={21}
              className="mt-1 shrink-0 text-[#806116] dark:text-amber-300"
            />

            <p className="min-w-0 break-words text-base leading-relaxed text-[#806116] dark:text-amber-200 sm:text-lg">
              <strong className="font-bold">
                Demande envoyée le {data.requestDate}.
              </strong>{' '}
              {data.requestMessage}
            </p>

          </div>
        </div>

        {/* ACTION BUTTON */}
        <AppButton
          variant="outline"
          size="lg"
          fullWidth
          icon={<Landmark size={20} />}
          onClick={onViewParticipants}
          className="!min-h-[56px] !whitespace-normal !px-3 !text-base sm:!text-lg"
        >
          {data.buttonLabel}
        </AppButton>

      </div>
    </WhiteCard>
  );
}
