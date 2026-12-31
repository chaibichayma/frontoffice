
import { Navigate, Route, Routes } from 'react-router-dom';

import { ErrorRouting } from '@/errors/error-routing';
import { Demo1Layout } from '@/layouts/demo1/layout';

// Pages principales
import { DashboardPage } from '../pages/dashboard/dashboard-page';
import { ProfilePage } from '../pages/profile/profile-page';
import { AffiliationPage } from '../pages/affiliation/affiliation-page';
import { MessagesPage } from '../pages/messages/messages-page';
import { NotificationsPage } from '../pages/notifications/notifications-page';
import { FavoritesPage } from '../pages/favorites/favorites-page';
import { MyEventsPage } from '../pages/my-events/my-events-page';
import { AdministrationPage } from '../pages/administration/pages/administration-page';

// Publications et événements
import { PublicationsSection } from '../pages/publications/components/publications-section';
import { OrganizedEventsSection } from '../pages/organized-events/components/organized-events-section';
import { AgendaPublishSection } from '../pages/agenda-publish/components/agenda-publish-section';
import { EventRequestSection } from '../pages/event-request/components/event-request-section';
import { EventDetailsPage } from '../pages/my-events/components/EventDetailsPage';
import { EventDetailPage } from '../pages/my-events/my-events-details/components/event-detail-page';
import { PastEventDetailPage } from '../pages/my-events/my-events-details/components/PastEventDetailPage';

// Paramètres
import { SecuritySection } from '../pages/security/components/security-section';
import { PersonalDataSection } from '../pages/personal-data/components/personal-data-section';

// Pages publiques
import { AccueilPage } from '../pages/accueil/pages/accueil-page';
import { NetworkingEventsPage } from '../pages/networking-events/pages/networking-events-page';
import { MarketplacePage } from '../pages/marketplace/pages/marketplace-page';
import { OpportunitiesPage } from '../pages/opportunities/pages/opportunities-page';
import { ResourcesPage } from '../pages/resources/pages/resources-page';
import { StructuresPage } from '../pages/structures/pages/structures-page';
import { ExpertsPage } from '../pages/experts/pages/experts-page';
import { NewsPage } from '../pages/news/pages/news-page';
import { AgendaPage } from '../pages/agenda/pages/agenda-page';

// Authentification personnalisée
import { AuthPages } from '../pages/auths/pages/AuthPages';
import { MemberPage } from '@/pages/member/pages/MemberPage';

export function AppRoutingSetup() {
  return (
    <Routes>
      {/* ====================================== */}
      {/* AUTHENTIFICATION */}
      {/* ====================================== */}

      <Route path="/auth/*" element={<AuthPages />} />

      {/* ====================================== */}
      {/* PAGE D'ACCUEIL */}
      {/* ====================================== */}

      <Route path="/" element={<AccueilPage />} />

      {/* ====================================== */}
      {/* AUTRES PAGES PUBLIQUES */}
      {/* ====================================== */}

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

      <Route
        path="/resources"
        element={<ResourcesPage />}
      />

      <Route
        path="/partners/structures"
        element={<StructuresPage />}
      />
      <Route path="/member" element={<MemberPage />} />

      <Route
        path="/partners/experts"
        element={<ExpertsPage />}
      />

      <Route path="/news" element={<NewsPage />} />

      <Route path="/agenda" element={<AgendaPage />} />

      {/* ====================================== */}
      {/* ROUTES DASHBOARD - SANS AUTHENTIFICATION */}
      {/* ====================================== */}

      <Route element={<Demo1Layout />}>
        <Route
          path="/dashboard"
          element={<DashboardPage />}
        />

        <Route
          path="/profile"
          element={<ProfilePage />}
        />

        <Route
          path="/affiliation"
          element={<AffiliationPage />}
        />

        <Route
          path="/messages"
          element={<MessagesPage />}
        />

        <Route
          path="/notifications"
          element={<NotificationsPage />}
        />

        <Route
          path="/favorites"
          element={<FavoritesPage />}
        />

        <Route
          path="/administration"
          element={<AdministrationPage />}
        />

        {/* Publications et événements */}

        <Route
          path="/publications"
          element={<PublicationsSection />}
        />

        <Route
          path="/events/organized"
          element={<OrganizedEventsSection />}
        />

        <Route
          path="/agenda/publish"
          element={<AgendaPublishSection />}
        />

        <Route
          path="/events/request"
          element={<EventRequestSection />}
        />

        <Route
          path="/my-events/:eventId"
          element={<EventDetailsPage />}
        />

        <Route
          path="/my-events/past/:eventId"
          element={<PastEventDetailPage />}
        />

        <Route
          path="/my-events"
          element={<MyEventsPage />}
        />

        {/* Paramètres */}

        <Route
          path="/security"
          element={<SecuritySection />}
        />

        <Route
          path="/personal-data"
          element={<PersonalDataSection />}
        />
      </Route>

      {/* ====================================== */}
      {/* DÉTAILS ÉVÉNEMENT SANS SIDEBAR */}
      {/* ====================================== */}

      <Route
        path="/events/:eventId"
        element={<EventDetailPage />}
      />

      {/* ====================================== */}
      {/* PAGES D'ERREUR */}
      {/* ====================================== */}

      <Route
        path="/error/*"
        element={<ErrorRouting />}
      />

      {/* ====================================== */}
      {/* REDIRECTION PAR DÉFAUT */}
      {/* ====================================== */}

      <Route
        path="*"
        element={<Navigate to="/error/404" replace />}
      />
    </Routes>
  );
}
