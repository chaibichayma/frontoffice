
import { useMemo, useState } from 'react';
import { Bell, ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils';


import { notificationTabs, notifications } from '../data/notifications.data';

import type {
  NotificationCategory,
  NotificationItem,
  NotificationTone,
} from '../types/notifications.types';
import { WhiteCard } from '../../../components/common/whitecard';
import { CategoryTabs } from '../../../components/common/categorytabs';
import { HistoryItem, HistorySection } from '../../../components/common/historysection';

interface NotificationsListProps {
  items?: NotificationItem[];
  onNotificationClick?: (notification: NotificationItem) => void;
  className?: string;
}

const toneClasses: Record<NotificationTone, string> = {
  primary: 'bg-[#EEF2FA] text-[#293B70] dark:bg-blue-900/30 dark:text-blue-300',
  success: 'bg-[#E9F5F0] text-[#168267] dark:bg-emerald-900/30 dark:text-emerald-300',
  danger: 'bg-[#F9EEEE] text-[#781D1D] dark:bg-red-900/30 dark:text-red-300',
  warning: 'bg-[#FFF5DF] text-[#9A6B16] dark:bg-amber-900/30 dark:text-amber-300',
};

export function NotificationsList({
  items = notifications,
  onNotificationClick,
  className,
}: NotificationsListProps) {
  const [activeCategory, setActiveCategory] =
    useState<NotificationCategory>('activity');

  const filteredItems = useMemo(
    () => items.filter((item) => item.category === activeCategory),
    [items, activeCategory],
  );

  const groups = useMemo(() => {
    const labels = [...new Set(filteredItems.map((item) => item.group))];

    return labels.map((label) => ({
      label,
      items: filteredItems.filter((item) => item.group === label),
    }));
  }, [filteredItems]);

  const tabs = notificationTabs.map((tab) => ({
    ...tab,
    count: items.filter(
      (item) => item.category === tab.value && item.unread,
    ).length,
  }));

  return (
    <WhiteCard
      title="Notifications"
      icon={<Bell size={25} strokeWidth={2} />}
      padding="md"
      className={cn('w-full', className)}
      contentClassName="!pt-0"
    >
      <div className="flex min-w-0 flex-col gap-5">
        <CategoryTabs
          items={tabs}
          value={activeCategory}
          onChange={(value) =>
            setActiveCategory(value as NotificationCategory)
          }
          className="w-fit max-w-full"
        />

        {groups.length > 0 ? (
          groups.map((group) => (
            <HistorySection
              key={group.label}
              title={group.label}
              divider={false}
              gap="sm"
            >
              {group.items.map((notification) => {
                const Icon = notification.icon;

                return (
                  <HistoryItem
                    key={notification.id}
                    title={notification.title}
                    description={
                      <>
                        {notification.time}
                        <span className="mx-1">·</span>
                        {notification.source}
                      </>
                    }
                    avatar={
                      <div className="relative flex size-10 shrink-0 items-center justify-center">
                        {notification.unread && (
                          <span className="absolute -left-3 top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-[#258675]" />
                        )}

                        <span
                          className={cn(
                            'flex size-10 items-center justify-center rounded-lg',
                            toneClasses[notification.tone],
                          )}
                        >
                          <Icon size={17} strokeWidth={1.8} />
                        </span>
                      </div>
                    }
                    trailing={
                      <ChevronRight
                        size={23}
                        strokeWidth={1.8}
                        className="shrink-0 text-[#64748B] dark:text-gray-400"
                      />
                    }
                    onClick={() => onNotificationClick?.(notification)}
                    className={cn(
                      'w-full rounded-2xl px-3 sm:px-5',
                      notification.unread
                        ? 'bg-[#F0F6FB] dark:bg-gray-800'
                        : 'bg-transparent',
                      'hover:bg-[#E7F0F8] dark:hover:bg-gray-700',
                    )}
                  />
                );
              })}
            </HistorySection>
          ))
        ) : (
          <p className="py-8 text-center text-base font-semibold text-[#64748B] dark:text-gray-400">
            Aucune notification dans cette catégorie.
          </p>
        )}
      </div>
    </WhiteCard>
  );
}
