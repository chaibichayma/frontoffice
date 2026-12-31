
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
  title={data.title}
  icon={
    <Info
      size={25}
      className="text-[#29346F] dark:text-blue-400"
    />
  }
      action={
        <AppButton
          variant="link"
          label={data.publicPageLabel}
          size="lg"
          icon={<ChevronRight size={21} />}
          iconPosition="right"
          onClick={onOpenPublicPage}
        />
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
          />
        ))}

      </div>
    </WhiteCard>
  );
}
