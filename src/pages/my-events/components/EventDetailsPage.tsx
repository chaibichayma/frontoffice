
import { useParams } from 'react-router-dom';

import { upcomingEvents } from '../data/upcoming-events.data';
import { eventDetailsData } from '../data/event-details.data';
import { EventDetailsSection } from './event-details-section';


export function EventDetailsPage() {
  const { eventId } = useParams();

  const event = upcomingEvents.find(
    (item) => String(item.id) === eventId
  );

  if (!event) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          Événement introuvable
        </h2>
      </div>
    );
  }

  const eventDetails = {
    ...event,
    ...eventDetailsData,
  };

  return (
    <div className="w-full min-w-0">
      <EventDetailsSection data={eventDetails} />
    </div>
  );
}
