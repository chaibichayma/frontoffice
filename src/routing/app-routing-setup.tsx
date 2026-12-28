
import { Navigate, Route, Routes } from 'react-router-dom';

import { AuthRouting } from '@/auth/auth-routing';
import { RequireAuth } from '@/auth/require-auth';
import { ErrorRouting } from '@/errors/error-routing';

import { Demo1Layout } from '@/layouts/demo1/layout';

import { DashboardPage } from '../pages/dashboard/dashboard-page';
import { ProfilePage } from '../pages/profile/profile-page';
import { AffiliationPage } from '../pages/affiliation/affiliation-page';
import { MessagesPage } from '../pages/messages/messages-page';
import { NotificationsPage } from '../pages/notifications/notifications-page';
import { FavoritesPage } from '../pages/favorites/favorites-page';
import { MyEventsPage } from '../pages/my-events/my-events-page';
import { AdministrationPage } from '../pages/administration/pages/administration-page';
import { PublicationsSection } from '../pages/publications/components/publications-section';
import { OrganizedEventsSection } from '../pages/organized-events/components/organized-events-section';
import { AgendaPublishSection } from '../pages/agenda-publish/components/agenda-publish-section';
import { EventRequestSection } from '../pages/event-request/components/event-request-section';
import { SecuritySection } from '../pages/security/components/security-section';
import { PersonalDataSection } from '../pages/personal-data/components/personal-data-section';
import { EventDetailsPage } from '../pages/my-events/components/EventDetailsPage';
import { EventDetailPage } from '../pages/my-events/my-events-details/components/event-detail-page';
import { PastEventDetailPage } from '../pages/my-events/my-events-details/components/PastEventDetailPage';

import { NetworkingEventsPage } from '../pages/networking-events/pages/networking-events-page';
import { AccueilPage } from '../pages/accueil/pages/accueil-page';
import { MarketplacePage } from '../pages/marketplace/pages/marketplace-page';
import { OpportunitiesPage } from '../pages/opportunities/pages/opportunities-page';
import { ResourcesPage } from '../pages/resources/pages/resources-page';
import { StructuresPage } from '../pages/structures/pages/structures-page';
import { ExpertsPage } from '../pages/experts/pages/experts-page';
import { NewsPage } from '../pages/news/pages/news-page';
import { AgendaPage } from '../pages/agenda/pages/agenda-page';

export function AppRoutingSetup() {
  return (
    <Routes>
      {/* AUTHENTIFICATION */}
      <Route path="auth/*" element={<AuthRouting />} />

      {/* PAGES PUBLIQUES - SANS SIDEBAR */}
       <Route path="/" element={<AccueilPage />} />
      {/* PAGES PROTÉGÉES */}
      <Route element={<RequireAuth />}>

        {/* PAGES SANS SIDEBAR */}
        <Route
          path="/events/:eventId"
          element={<EventDetailPage />}
        />
        <Route
        path="/networking-events"
        element={<NetworkingEventsPage />}
      />

      <Route
  path="/marketplace"
  element={<MarketplacePage />}
/>
<Route
  path="/opportunities"
  element={<OpportunitiesPage />}
/>
<Route path="/resources" element={<ResourcesPage />} />

<Route
  path="/partners/structures"
  element={<StructuresPage />}
/>

<Route
  path="/partners/experts"
  element={<ExpertsPage />}
/>
<Route path="/news" element={<NewsPage />} />
<Route path="/agenda" element={<AgendaPage />} />

        {/* PAGES AVEC SIDEBAR */}
        <Route element={<Demo1Layout />}>

          <Route path="/dashboard" element={<DashboardPage />} />

          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/affiliation" element={<AffiliationPage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/administration" element={<AdministrationPage />} />
          <Route path="/publications" element={<PublicationsSection />} />

          <Route
            path="events/organized"
            element={<OrganizedEventsSection />}
          />

          <Route
            path="agenda/publish"
            element={<AgendaPublishSection />}
          />

          <Route path="/events/request" element={<EventRequestSection />} />
          <Route path="/security" element={<SecuritySection />} />
          <Route path="/personal-data" element={<PersonalDataSection />} />

          <Route
            path="/my-events/:eventId"
            element={<EventDetailsPage />}
          />

          <Route
            path="/my-events/past/:eventId"
            element={<PastEventDetailPage />}
          />

        

          

          <Route path="/my-events" element={<MyEventsPage />} />

        </Route>
      </Route>

      {/* PAGES D'ERREUR */}
      <Route path="error/*" element={<ErrorRouting />} />

      {/* ROUTE INCONNUE */}
      <Route
        path="*"
        element={<Navigate to="/error/404" replace />}
      />
    </Routes>
  );
}
