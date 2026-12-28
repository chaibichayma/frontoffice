
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

import type { UpcomingEvent } from './types/upcoming-events.types';
import type { MyEventCategory } from './types/my-events.types';

import { MyEventsCategories } from './components/my-events-categories';
import { UpcomingEventsSection } from './components/upcoming-events-section';
import { OngoingEventsSection } from './components/ongoing-events-section';
import { PastEventsSection } from './components/past-events-section';

import { upcomingEvents } from './data/upcoming-events.data';

import { PageHeader } from '../../components/common/pageheader';
import { AppButton } from '../../components/common/appbutton';

export function MyEventsPage() {
  const [activeCategory, setActiveCategory] =
    useState<MyEventCategory>('upcoming');

  const navigate = useNavigate();


  const handleOpenEvent = (event: UpcomingEvent) => {
    console.log('Événement sélectionné :', event.id);

    navigate(`/my-events/${event.id}`);
  };

  const handleFindEvent = () => {
    // Navigation vers la recherche des événements.
  };

  return (
    <div className="w-full min-w-0 space-y-6">

      <PageHeader
        title="Mes événements B2B"
        description="Les événements de réseautage auxquels vous participez. Choisissez-en un pour voir les participants, prendre rendez-vous et suivre votre agenda."
      />

      <AppButton
        variant="outline"
        size="lg"
        icon={<Search size={21} />}
        onClick={handleFindEvent}
      >
        Trouver un événement
      </AppButton>

      <MyEventsCategories
        value={activeCategory}
        onChange={setActiveCategory}
      />

      <div className="min-w-0">

        {activeCategory === 'upcoming' && (
          <UpcomingEventsSection
      events={upcomingEvents}
      onOpenEvent={handleOpenEvent}
    />
        )}

        {activeCategory === 'registration' && (
          <OngoingEventsSection
            onOpenEvent={(event) => {
              console.log('Événement sélectionné :', event.id);
            }}
          />
        )}

        {activeCategory === 'past' && (
          <PastEventsSection
            onReviewEvent={(event) => {
              console.log('Bilan de l’événement :', event.id);
            }}
          />
        )}

      </div>
    </div>
  );
}
