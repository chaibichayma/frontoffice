
import { Volume2 } from 'lucide-react';

import type { OrganizerMessagesData } from '../types/organizer-messages.types';
import { organizerMessagesData } from '../data/organizer-messages.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { HistoryItem, HistorySection } from '../../../../components/common/historysection';

interface OrganizerMessagesSectionProps {
  data?: OrganizerMessagesData;
  onMessageClick?: (messageId: number) => void;
}

export function OrganizerMessagesSection({
  data = organizerMessagesData,
  onMessageClick,
}: OrganizerMessagesSectionProps) {
  return (
    <WhiteCard
      padding="md"
      className="border-[#E1E6F0] dark:border-gray-700"
      title={
        <div className="flex items-start gap-3">
          <Volume2
            size={25}
            className="mt-1 shrink-0 text-[#29346F] dark:text-blue-400"
          />
          <span>{data.title}</span>
        </div>
      }
      description={data.description}
      contentClassName="!pt-2"
    >
      {/* ORGANIZER MESSAGES */}
      <HistorySection
        divider
        gap="none"
        headerClassName="hidden"
        className="!rounded-none !bg-transparent"
        contentClassName="!gap-0"
      >
        {data.messages.map((message) => (
          <HistoryItem
            key={message.id}
            title={message.title}
            description={
              <>
                <span>{message.author}</span>
                <span className="mx-2">·</span>
                <span>{message.date}</span>

                {message.content && (
                  <>
                    <span className="mx-2">—</span>
                    <span>{message.content}</span>
                  </>
                )}
              </>
            }
            avatar={
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F8EDED] dark:bg-[#593333]">
                <Volume2
                  size={19}
                  className="text-[#781D1D] dark:text-[#E5A5A5]"
                />
              </div>
            }
            onClick={
              onMessageClick
                ? () => onMessageClick(message.id)
                : undefined
            }
            className="!items-center !gap-3 sm:!gap-4 !py-4"
            contentClassName="!min-w-0"
          />
        ))}
      </HistorySection>
    </WhiteCard>
  );
}
