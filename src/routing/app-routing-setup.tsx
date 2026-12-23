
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


export function AppRoutingSetup() {
  return (
    <Routes>
      {/* AUTHENTIFICATION */}
      <Route path="auth/*" element={<AuthRouting />} />

      {/* PAGES PROTÉGÉES */}
      <Route element={<RequireAuth />}>
        <Route element={<Demo1Layout />}>
          {/* DASHBOARD */}
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* REDIRECTION PAGE D'ACCUEIL */}
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/affiliation" element={<AffiliationPage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route
  path="/administration"
  element={<AdministrationPage />}
/>
<Route
    path="/publications"
    element={<PublicationsSection />}
  />
  <Route
    path="events/organized"
    element={<OrganizedEventsSection />}
  />
  <Route
    path="agenda/publish"
    element={<AgendaPublishSection />}
  />

  <Route
  path="/events/request"
  element={<EventRequestSection />}
/>
          <Route
        path="/my-events"
        element={<MyEventsPage />}
      />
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
