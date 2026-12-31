
import { Bell, Info } from 'lucide-react';

import type { RemindersData } from '../types/reminders.types';
import { remindersData } from '../data/reminders.data';

import { WhiteCard } from '../../../../../components/common/whitecard';
import {
  HistoryItem,
  HistorySection,
} from '../../../../../components/common/historysection';
import { InfoBanner } from '../../../../../components/common/infobanner';

interface RemindersSectionProps {
  data?: RemindersData;
}

export function RemindersSection({
  data = remindersData,
}: RemindersSectionProps) {
  return (
    <WhiteCard
      padding="lg"
      className="min-w-0"
      title={data.title}
      icon={
        <Bell
          size={25}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      headerClassName="!pb-3"
      contentClassName="!pt-0"
    >
      {/* REMINDERS LIST */}
      <HistorySection
        divider
        gap="lg"
        className="!rounded-none !bg-transparent dark:!bg-transparent"
        headerClassName="hidden"
        contentClassName="!gap-0"
      >
        {data.items.map((item) => {
          const Icon = item.icon;

          return (
            <HistoryItem
              key={item.id}
              title={item.title}
              description={item.description}
              avatar={
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#EDF0F6] text-[#29346F] dark:bg-gray-700 dark:text-blue-400 sm:size-11">
                  <Icon size={21} strokeWidth={1.8} />
                </span>
              }
              className="!items-center !gap-3 !py-2.5 sm:!gap-4"
              contentClassName="!min-w-0"
            />
          );
        })}
      </HistorySection>

      {/* DESCRIPTION */}
      <p className="mt-3 text-sm font-medium leading-relaxed text-[#64748B] dark:text-gray-400 sm:text-base">
        {data.description}
      </p>

      {/* INFORMATION */}
      <InfoBanner
        icon={<Info size={18} />}
        message={data.infoMessage}
        className="mt-2"
      />
    </WhiteCard>
  );
}
