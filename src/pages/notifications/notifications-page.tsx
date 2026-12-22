
import { Check } from 'lucide-react';

import { NotificationsList } from './components/notifications-list';
import { NotificationPreferences } from './components/notification-preferences';

import { PageHeader } from '../../components/common/pageheader';
import { AppButton } from '../../components/common/appbutton';

export function NotificationsPage() {
  const handleMarkAllAsRead = () => {
    // Connecter ici le traitement de lecture des notifications.
  };

  const handlePreferencesChange = (preferences: {
    emailNotifications: boolean;
    newsletter: boolean;
    frequencies: Record<string, string>;
  }) => {
    console.log(preferences);
    // Connecter ici à ton API.
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title="Notifications"
          description="Votre activité, et les nouveautés de la plateforme."
        />

        <AppButton
          variant="outline"
          size="md"
          icon={<Check size={21} />}
          onClick={handleMarkAllAsRead}
          className="shrink-0"
        >
          Tout marquer comme lu
        </AppButton>
      </div>

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,1fr)]">

        {/* LEFT: NOTIFICATIONS */}
        <div className="min-w-0">
          <NotificationsList
            onNotificationClick={(notification) => {
              console.log('Notification sélectionnée :', notification.id);
            }}
          />
        </div>

        {/* RIGHT: PREFERENCES */}
        <div className="min-w-0">
          <NotificationPreferences
            onPreferencesChange={handlePreferencesChange}
          />
        </div>

      </div>
    </div>
  );
}
