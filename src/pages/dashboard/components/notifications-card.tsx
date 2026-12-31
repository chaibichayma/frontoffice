
import {
  Bell,
  UsersRound,
  CalendarDays,
  Eye,
} from 'lucide-react';

import { notificationsData } from '../data/notifications-card.data';

import { WhiteCard } from '../../../components/common/whitecard';
import {
  HistoryItem,
  HistorySection,
} from '../../../components/common/historysection';
import { AppButton } from '../../../components/common/appbutton';

const notificationIcons: Record<NotificationType, React.ReactNode> = {
  affiliation: <UsersRound size={19} />,
  appointment: <CalendarDays size={19} />,
  profile: <Eye size={19} />,
};

export function NotificationsCard() {
  const notifications = notificationsData;

  return (
    <WhiteCard
      showHeader={false}
      padding="none"
      className="h-full"
    >
      <div className="p-4 sm:p-5 lg:p-6">
        <HistorySection
          title={
            <span className="flex items-center gap-3">
              <Bell
                size={23}
                className="shrink-0 text-[#293B70] dark:text-white"
              />
              <span>Notifications</span>
            </span>
          }
          description={`${notifications.length} nouvelles`}
          action={
            <AppButton
              variant="link"
              size="md"
              label="Tout voir"
              to="/notifications"
              iconPosition="right"
              icon={
                <span className="text-lg leading-none">›</span>
              }
            />
          }
          divider
          gap="none"
          headerClassName="items-start pb-4"
        >
          {notifications.map((notification) => (
            <HistoryItem
              key={notification.id}
              title={
                <span className="font-normal text-[#52617D] dark:text-gray-300">
                  {notification.before}
                  <strong className="font-bold text-[#344054] dark:text-white">
                    {notification.highlight}
                  </strong>
                  {notification.after}
                </span>
              }
              trailing={notification.date}
              avatar={
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#EAF1FA] text-[#293B70] dark:bg-gray-700 dark:text-gray-200">
                  {notificationIcons[notification.type]}
                </div>
              }
              className="py-4"
            />
          ))}
        </HistorySection>
      </div>
    </WhiteCard>
  );
}
