import { useState } from 'react';
import { Search } from 'lucide-react';


import { MyEventsCategories } from './components/my-events-categories';

import type { MyEventCategory } from './types/my-events.types';
import { UpcomingEventsSection } from './components/upcoming-events-section';
import { upcomingEvents } from './data/upcoming-events.data';
import { PageHeader } from '../../components/common/pageheader';
import { AppButton } from '../../components/common/appbutton';
import { OngoingEventsSection } from './components/ongoing-events-section';
import { PastEventsSection } from './components/past-events-section';

export function MyEventsPage() {
  const [activeCategory, setActiveCategory] =
    useState<MyEventCategory>('upcoming');
  const handleOpenEvent = (event: (typeof upcomingEvents)[number]) => {
    console.log('Événement sélectionné :', event.id);
    // Ajouter ici la navigation vers l'espace de l'événement.
  };

  const handleFindEvent = () => {
    // Ajouter ici la navigation vers la recherche d'événements.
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

      {/* CONTENU DE LA CATÉGORIE SÉLECTIONNÉE */}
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