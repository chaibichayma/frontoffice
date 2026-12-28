
import { ChevronRight, Info } from 'lucide-react';

import type { EventReminderData } from '../types/event-reminder.types';
import { eventReminderData } from '../data/event-reminder.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { MemberCard } from '../../../../components/common/membercard';
import { AppButton } from '../../../../components/common/appbutton';

interface EventReminderSectionProps {
  data?: EventReminderData;
  onOpenPublicPage?: () => void;
}

export function EventReminderSection({
  data = eventReminderData,
  onOpenPublicPage,
}: EventReminderSectionProps) {
  return (
    <WhiteCard
      padding="md"
      className="border-[#E1E6F0] dark:border-gray-700"
      contentClassName="!pt-0"
      title={
        <div className="flex items-center gap-3">
          <Info
            size={25}
            className="shrink-0 text-[#29346F] dark:text-blue-400"
          />
          <span>{data.title}</span>
        </div>
      }
      action={
        <AppButton
          variant="link"
          size="lg"
          icon={<ChevronRight size={21} />}
          iconPosition="right"
          onClick={onOpenPublicPage}
          className="!text-lg sm:!text-xl"
        >
          {data.publicPageLabel}
        </AppButton>
      }
    >
      {/* EVENT INFORMATION */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">

        {data.items.map((item) => (
          <MemberCard
            key={item.id}
            title={
              <div className="flex items-center gap-3">
                <span className="shrink-0 text-[#29346F] dark:text-blue-400 [&>svg]:size-5">
                  {item.icon}
                </span>

                <span>{item.title}</span>
              </div>
            }
            description={item.description}
            className="!min-h-0 !justify-start !rounded-xl !p-4 sm:!p-5"
            titleClassName="!text-lg sm:!text-xl"
          />
        ))}

      </div>
    </WhiteCard>
  );
}
