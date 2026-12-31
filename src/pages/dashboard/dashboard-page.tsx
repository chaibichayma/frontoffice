
import { Plus, Handshake } from 'lucide-react';

import { PageHeader } from '@/components/common/pageheader';
import { AppButton } from '@/components/common/appbutton';

import { ProfileCompletionCard } from './components/profile-completion-card';
import { UpcomingEventCard } from './components/upcoming-event-card';
import { MessagesCard } from './components/messages-card';
import { OrganizationOverviewCard } from './components/organization-overview-card';
import { NotificationsCard } from './components/notifications-card';
import { FavoritesCard } from './components/favorites-card';

export function DashboardPage() {
  const userName = 'Janice';

  return (
    <div className="w-full min-w-0 space-y-6">

      {/* PAGE HEADER */}
      <PageHeader
        title={`Bonjour ${userName}`}
        description="Voici ce qui demande votre attention aujourd’hui."
        className="mb-0"
      />

      {/* PAGE ACTIONS */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">

        <AppButton
          variant="primary"
          size="lg"
          label="Publier"
          icon={<Plus size={21} />}
          to="/publications/create"
          className="w-full sm:w-auto"
        />

        <AppButton
          variant="outline"
          size="lg"
          label="Demander un événement de réseautage"
          icon={<Handshake size={21} />}
          to="/events/request"
          className="w-full sm:w-auto"
        />

      </div>

      {/* PROFILE COMPLETION - FULL WIDTH */}
      <ProfileCompletionCard />

      {/* DASHBOARD - LEFT AND RIGHT */}
      <div className="grid grid-cols-1 lg:grid-cols-[60%_38%] gap-5 items-start">

        {/* LEFT COLUMN - MESSAGES */}
        <div className="min-w-0 space-y-5">
  <UpcomingEventCard />
  <OrganizationOverviewCard />
</div>

        {/* RIGHT COLUMN - UPCOMING EVENT */}
        <div className="min-w-0 space-y-5">
  <MessagesCard />
  <NotificationsCard />
  <FavoritesCard />
</div>

      </div>

    </div>
  );
}
