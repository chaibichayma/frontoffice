import { Volume2 } from 'lucide-react';

import type { OrganizerMessagesData } from '../types/organizer-messages.types';
import { organizerMessagesData } from '../data/organizer-messages.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { HistoryItem } from '../../../../components/common/historysection';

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
      headerClassName="!pb-2"
      contentClassName="!pt-0"
      title={data.title}
      icon={
        <Volume2
          size={25}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      description={data.description}
    >
      <div className="divide-y divide-[#E1E6F0] dark:divide-gray-700">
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
          />
        ))}
      </div>
    </WhiteCard>
  );
}