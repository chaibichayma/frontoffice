import {
  CalendarDays,
  MapPin,
  MonitorSmartphone,
  LockKeyhole,
} from 'lucide-react';

import { useNavigate, useParams } from 'react-router';

import { pastEvents } from '../../data/past-events.data';

import { AppButton } from '../../../../components/common/appbutton';
import { DateBadge } from '../../../../components/common/datebadge';
import { IconText } from '../../../../components/common/icontext';
import { StatusBadge } from '../../../../components/common/statusbadge';
import { InfoBanner } from '../../../../components/common/infobanner';
import { pastEventContacts, pastEventDetails } from '../data/past-event-detail.data';
import { PastEventContentSection } from './PastEventContentSection';
import { PastEventAppointmentsSection } from './past-event-appointments-section';
import { PastEventContactsSection } from './past-event-contacts-section';

export function PastEventDetailPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  // Récupérer l'événement
  const event = pastEvents.find((item) => item.id === eventId);

  // Récupérer les données complémentaires de l'événement
  const detail = pastEventDetails.find(
    (item) => item.eventId === eventId,
  );

  const contactsData = pastEventContacts.find(
  (item) => item.eventId === eventId,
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

  return (
    <main className="min-h-screen w-full bg-[#F3F5FA] px-4 py-8 dark:bg-gray-950 sm:px-6 lg:px-10">

      <div className="mx-auto w-full max-w-[1536px]">

        {/* EVENT HEADER */}
        <section className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">

          {/* DATE */}
          <div className="shrink-0">
            <DateBadge
              day={event.day}
              month={event.month}
              variant="light"
              size="md"
              className="!bg-[#414B69] !text-white dark:!bg-gray-700"
            />
          </div>

          {/* EVENT INFORMATION */}
          <div className="min-w-0 flex-1">

            {/* TITLE */}
            <h1 className="break-words text-2xl font-extrabold leading-tight text-[#171F45] dark:text-white sm:text-3xl lg:text-4xl">
              {event.title}
            </h1>

            {/* EVENT DETAILS */}
            <div className="mt-3 flex min-w-0 flex-wrap items-center gap-x-6 gap-y-3">

              <IconText
                icon={<CalendarDays size={19} />}
                variant="muted"
                className="!text-base sm:!text-lg"
              >
                {event.date}
              </IconText>

              <IconText
                icon={<MapPin size={19} />}
                variant="muted"
                className="!text-base sm:!text-lg"
              >
                {event.location}
              </IconText>

              <IconText
                icon={<MonitorSmartphone size={19} />}
                variant="muted"
                className="!text-base sm:!text-lg"
              >
                {event.format}
              </IconText>

              <StatusBadge
                variant="neutral"
                size="sm"
                icon={<LockKeyhole size={16} />}
                className="!bg-[#E8EBF2] !text-[#52617D] dark:!bg-gray-800 dark:!text-gray-300"
              >
                {event.status}
              </StatusBadge>

            </div>
          </div>
        </section>

        {/* CLOSED EVENT INFORMATION */}
        <div className="mt-7">
          <InfoBanner
            icon={<LockKeyhole size={21} />}
            message={
              <>
                <strong>
                  Cet événement est clos depuis le {event.closedDate}.
                </strong>{' '}
                Sa page reste consultable ; plus aucune inscription ni prise
                de rendez-vous n’est possible.
              </>
            }
            className="!items-center !gap-3 !rounded-xl !bg-[#EDF1F9] !p-4 sm:!p-5 dark:!bg-gray-800"
            iconClassName="!text-[#64748B] dark:!text-gray-400"
            textClassName="!text-base sm:!text-lg !font-medium !leading-relaxed !text-[#52617D] dark:!text-gray-300"
          />
        </div>

        {/* EVENT DETAILS LAYOUT */}
<div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

  {/* LEFT COLUMN */}
  <div className="min-w-0">
    {detail && (
      <PastEventContentSection data={detail} />
    )}
  </div>

  {/* RIGHT COLUMN */}
  <div className="flex min-w-0 flex-col gap-6">

    {/* PAST EVENT APPOINTMENTS */}
    <PastEventAppointmentsSection
      onWriteMessage={(appointment) => {
        console.log('Écrire au participant :', appointment.id);
      }}
    />

    {/* CONTACTS */}
    {contactsData && (
      <PastEventContactsSection
        data={contactsData}
        onWriteContact={(contact) => {
          console.log('Écrire au contact :', contact);
        }}
        onEditNote={(contact) => {
          console.log('Modifier la note :', contact);
        }}
      />
    )}

  </div>
</div>

      </div>
    </main>
  );
}