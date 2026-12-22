
import { useNavigate } from 'react-router-dom';
import {
  MessageSquare,
  ChevronRight,
  UserRound,
  Waves,
} from 'lucide-react';

import { cn } from '@/lib/utils';

import type {
  DashboardMessage,
  MessagesCardData,
} from '../types/dashboard.types';

import { messagesCardData } from '../data/dashboard.data';

import { WhiteCard } from '../../../components/common/whitecard';
import { AppButton } from '../../../components/common/appbutton';
import {
  HistoryItem,
  HistorySection,
} from '../../../components/common/historysection';

interface MessagesCardProps {
  data?: MessagesCardData;
  className?: string;
}

function MessageAvatar({ message }: { message: DashboardMessage }) {
  const isCompany = message.avatarType === 'company';

  return (
    <div className="relative shrink-0">
      <div
        className={cn(
          'flex size-11 sm:size-[52px] items-center justify-center',
          'overflow-hidden rounded-full',
          isCompany
            ? 'rounded-xl bg-[#286A9B] text-white dark:bg-blue-800'
            : 'bg-[#EEF1F6] text-[#AAB3C2] dark:bg-gray-700 dark:text-gray-300',
        )}
      >
        {message.avatar ? (
          <img
            src={message.avatar}
            alt={message.name}
            className="size-full object-cover"
          />
        ) : isCompany ? (
          <Waves size={27} strokeWidth={2} />
        ) : (
          <UserRound
            size={29}
            fill="currentColor"
            strokeWidth={1.5}
          />
        )}
      </div>

      {message.unread && (
        <span
          className={cn(
            'absolute -right-0.5 -top-0.5',
            'size-3.5 rounded-full',
            'border-2 border-white dark:border-[#1F2937]',
            'bg-[#258675]',
          )}
        />
      )}
    </div>
  );
}

export function MessagesCard({
  data = messagesCardData,
  className,
}: MessagesCardProps) {
  const navigate = useNavigate();

  return (
    <WhiteCard
      showHeader={false}
      padding="none"
      className={className}
    >
      <div className="p-4 sm:p-5">

        {/* CARD HEADER */}
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex min-w-0 items-center gap-3 text-lg sm:text-xl font-bold text-[#171F45] dark:text-white">
            <MessageSquare
              size={23}
              className="shrink-0 text-[#29346F] dark:text-blue-400"
            />
            {data.title}
          </h2>
        </div>

        {/* ALL MESSAGES LINK */}
        <div className="flex justify-end -mt-1">
          <AppButton
            variant="link"
            size="md"
            label="Toute la messagerie"
            icon={<ChevronRight size={18} />}
            iconPosition="right"
            to={data.allMessagesUrl}
            className="!text-base"
          />
        </div>

        {/* UNREAD COUNT */}
        <p className="mt-2 mb-4 text-lg sm:text-xl font-semibold text-[#64748B] dark:text-gray-400">
          {data.unreadCount} {data.description}
        </p>

        {/* MESSAGES LIST */}
        <HistorySection
          title=""
          divider
          gap="none"
          headerClassName="hidden"
          contentClassName="divide-y divide-[#E1E6F0] dark:divide-gray-700"
        >
          {data.messages.map((message) => (
            <HistoryItem
              key={message.id}
              title={message.name}
              description={message.message}
              trailing={message.time}
              avatar={<MessageAvatar message={message} />}
              onClick={() => navigate(message.to)}
              className={cn(
                'py-3',
                'cursor-pointer rounded-none',
                'hover:bg-[#F8FAFC] dark:hover:bg-gray-800/60',
                'transition-colors',
              )}
            />
          ))}
        </HistorySection>

      </div>
    </WhiteCard>
  );
}
