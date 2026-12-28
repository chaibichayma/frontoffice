import {
  CalendarDays,
  MapPin,
  Users,
  Handshake,
  MonitorSmartphone,
  Hourglass,
  Share2,
} from 'lucide-react';

import { useNavigate, useParams } from 'react-router';


import { eventDetails } from '../data/event-detail.data';
import { AppButton } from '../../../../components/common/appbutton';
import { Breadcrumb } from '../../../../layouts/demo1/components/breadcrumb';
import { StatusBadge } from '../../../../components/common/statusbadge';
import { IconText } from '../../../../components/common/icontext';
import { Header } from '../../../../layouts/demo1/components/header';
import { MainNavbar } from '../../../../layouts/demo1/components/main-navbar';
import { EventHistorySection } from './event-history-section';
import { OrganizerCard } from './organizer-card';
import { EventDescriptionSection } from './event-description-section';
import { EventAudienceSection } from './EventAudienceSection';
import { EventProgramSection } from './event-program-section';
import { EventOrganizersSection } from './event-organizers-section';
import { EventDocumentsSection } from './event-documents-section-card';
import { EventParticipantsSection } from './EventParticipantsSection';
import { EventParticipationSection } from './event-participation-section';
import { Footer } from '../../../../layouts/demo1/components/footer';

export function EventDetailPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const event = eventDetails.find(
    (item) => item.id === eventId,
  );

  if (!event) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F3F5FA] px-4 dark:bg-gray-950">
        <h1 className="text-2xl font-bold text-[#171F45] dark:text-white">
          Événement introuvable
        </h1>

        <AppButton
          variant="outline"
          onClick={() => navigate(-1)}
        >
          Retour
        </AppButton>
      </div>
    );
  }

  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      await navigator.share({
        title: event.title,
        text: event.description,
        url,
      });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#F3F5FA] dark:bg-gray-950">
         <Header />

    {/* MAIN NAVBAR */}
    <MainNavbar />
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#151B3D] via-[#252D50] to-[#414B6D] px-4 py-8 text-white sm:px-8 sm:py-12 lg:px-12 lg:py-8">

        {/* DECORATION */}
        <div className="pointer-events-none absolute -right-24 bottom-[-150px] -z-10 h-80 w-[65%] rotate-[-8deg] rounded-[50%] border-[45px] border-white/[0.04]" />

        <div className="pointer-events-none absolute right-[15%] top-12 -z-10 size-44 rounded-full bg-white/[0.12] blur-[1px] sm:size-52" />

        <div className="mx-auto max-w-[1536px]">

          {/* BREADCRUMB */}
          <Breadcrumb
            items={[
              {
                title: 'Accueil',
                path: '/',
              },
              {
                title: 'Événements de réseautage',
                path: '/events',
              },
              {
                title: event.title,
              },
            ]}
            className="mb-8"
          />

          <div className="max-w-4xl">

            {/* BADGES */}
            <div className="mb-5 flex flex-wrap items-center gap-2.5">

              <StatusBadge
                variant="danger"
                size="sm"
                icon={<Handshake size={16} />}
                className="!rounded-md !bg-[#781D1D] !text-white dark:!bg-[#781D1D]"
              >
                {event.category}
              </StatusBadge>

              <StatusBadge
                variant="neutral"
                size="sm"
                icon={<MonitorSmartphone size={16} />}
                className="!rounded-md !bg-white/10 !text-white dark:!bg-white/10 dark:!text-white"
              >
                {event.format}
              </StatusBadge>

              <StatusBadge
                variant={event.requestStatusVariant}
                size="sm"
                icon={<Hourglass size={16} />}
                className="!rounded-md !bg-white/10 !text-white dark:!bg-white/10 dark:!text-white"
              >
                {event.requestStatus}
              </StatusBadge>

            </div>

            {/* TITLE */}
            <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-6xl">
              {event.title}
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-5 max-w-4xl text-base font-medium leading-relaxed text-blue-100 sm:text-lg lg:text-xl">
              {event.description}
            </p>

            {/* EVENT INFORMATION */}
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">

              <IconText
                icon={<CalendarDays size={22} />}
                variant="primary"
                className="!text-white"
                iconClassName="!text-blue-200 [&>svg]:!text-blue-200"
                textClassName="!text-white"
              >
                {event.date}
              </IconText>

              <IconText
                icon={<MapPin size={22} />}
                variant="primary"
                className="!text-white"
                iconClassName="!text-blue-200 [&>svg]:!text-blue-200"
                textClassName="!text-white"
              >
                {event.location}
              </IconText>

              <IconText
                icon={<Users size={22} />}
                variant="primary"
                className="!text-white"
                iconClassName="!text-blue-200 [&>svg]:!text-blue-200"
                textClassName="!text-white"
              >
                {event.registered} inscrits sur {event.capacity} places
              </IconText>

            </div>

            {/* ACTIONS */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">

              <AppButton
                variant="maroon"
                size="lg"
                icon={<Hourglass size={20} />}
                onClick={() => navigate('/my-requests')}
                className="!min-h-[68px] !px-7 !text-lg sm:!text-xl"
              >
                Suivre ma demande
              </AppButton>

              <AppButton
                variant="outline"
                size="lg"
                icon={<Share2 size={20} />}
                onClick={handleShare}
                className="!min-h-[68px] !border-white/40 !bg-transparent !px-7 !text-lg !text-white hover:!bg-white/10 sm:!text-xl"
              >
                Partager
              </AppButton>

            </div>

          </div>
        </div>
         
      </section>
{/* MAIN CONTENT */}
<div className="mx-auto grid w-full max-w-[1536px] min-w-0 grid-cols-1 items-start gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-6 lg:px-8">

  {/* GAUCHE */}
  <div className="flex w-full min-w-0 flex-col gap-6">

    <EventHistorySection />

    <EventDescriptionSection />
    <EventAudienceSection />

    <EventProgramSection />

    <EventOrganizersSection
      onOrganizerClick={(organizer) => {
        console.log('Organisateur :', organizer.id);
      }}
      onPartnerClick={(partner) => {
        console.log('Partenaire :', partner.id);
      }}
    />

    <EventDocumentsSection />

    <EventParticipantsSection
      totalRegistered={112}
      onViewParticipant={(participant) => {
        console.log('Participant sélectionné :', participant.id);
      }}
    />

  </div>

  {/* DROITE */}
  <div className="flex w-full min-w-0 flex-col gap-6">

    <EventParticipationSection
      onViewParticipants={() => {
        navigate('/events/participants');
      }}
    />

    <OrganizerCard
      onContact={(organizer) => {
        console.log('Contacter :', organizer.id);
      }}
    />

    

  </div>
</div>
<Footer />


    </main>
  );
}