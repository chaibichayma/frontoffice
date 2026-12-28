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
      showHeader={false}
      className="min-w-0"
      contentClassName="!pt-0"
    >
      {/* HEADER */}
      <div className="mb-6">
        <h2 className="mt-5 flex items-center gap-3 text-xl font-bold text-[#171F45] dark:text-white sm:text-2xl lg:text-3xl">
          <Bell
            size={25}
            className="shrink-0 text-[#29346F] dark:text-blue-400"
          />
          {data.title}
        </h2>
      </div>

      {/* REMINDERS LIST */}
      <HistorySection
        divider
        gap="sm"
        className="!rounded-none !bg-transparent"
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
              className="!items-center !gap-4 !py-4 sm:!gap-5"
              contentClassName="!min-w-0"
            />
          );
        })}
      </HistorySection>

      {/* DESCRIPTION */}
      <p className="mt-4 text-base font-medium leading-relaxed text-[#64748B] dark:text-gray-400 sm:text-lg">
        {data.description}
      </p>

      {/* INFORMATION */}
      <InfoBanner
        icon={<Info size={20} />}
        message={data.infoMessage}
        className="mt-5 !items-start !bg-transparent !p-0"
        iconClassName="!mt-1 !text-[#29346F] dark:!text-blue-400"
        textClassName="!text-base !leading-relaxed !text-[#475569] dark:!text-gray-300 sm:!text-lg"
      />
    </WhiteCard>
  );
}