
import { Clock3, ChevronRight } from 'lucide-react';

import type { MySpaceData } from '../types/my-space.types';
import { mySpaceData } from '../data/my-space.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { AppButton } from '../../../../components/common/appbutton';
import { NumberTitle } from '../../../../components/common/number-title';
import { PersonAppointmentRow } from '../../../../components/common/person-appointment-row';

import { MyPreparationSection } from './my-preparation-section';
import { EventReminderSection } from './event-reminder-section';
import { OrganizerMessagesSection } from './organizer-messages-section';
import { EventDocumentsSection } from './event-documents-section';
import { QuickAccessSection } from './quick-access-section';
import { MyParticipationSection } from './my-participation-section';

interface MySpaceSectionProps {
  data?: MySpaceData;
  onOpenAgenda?: () => void;
  onOpenAppointment?: () => void;
  onTabChange?: (tab: string) => void;
}

export function MySpaceSection({
  data = mySpaceData,
  onTabChange,
  onOpenAgenda,
  onOpenAppointment,
}: MySpaceSectionProps) {
  return (
    <div className="w-full min-w-0 space-y-6">

      {/* NEXT APPOINTMENT */}
      <WhiteCard
        padding="md"
        className="border-[#E1E6F0] dark:border-gray-700"
        headerClassName="!pb-3"
        contentClassName="!pt-0"
        title={
          <div className="flex items-center gap-3">
            <Clock3
              size={25}
              className="shrink-0 text-[#781D1D] dark:text-[#C47A7A]"
            />
            <span>Prochain rendez-vous</span>
          </div>
        }
        action={
          <AppButton
            variant="link"
            size="lg"
            icon={<ChevronRight size={21} />}
            iconPosition="right"
            onClick={onOpenAgenda}
            className="!text-lg sm:!text-xl"
          >
            Mon agenda
          </AppButton>
        }
      >
        {/* NEXT APPOINTMENT DETAILS */}
        <PersonAppointmentRow
          name={data.nextAppointment.name}
          description={data.nextAppointment.description}
          avatar={data.nextAppointment.avatar}
          initials={data.nextAppointment.initials}
          actionLabel={data.nextAppointment.detailLabel}
          onActionClick={onOpenAppointment}
          className="!rounded-xl"
          nameClassName="!text-lg sm:!text-xl"
          descriptionClassName="!text-base sm:!text-lg !font-medium"
          actionClassName="
            !text-lg sm:!text-xl
            !text-[#52617D] dark:!text-gray-200
            !border !border-[#CBD2DF]
            !rounded-lg !px-4 !py-2
            hover:!bg-gray-50 dark:hover:!bg-gray-700
          "
        />

        {/* APPOINTMENT STATISTICS */}
        <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
          <NumberTitle
            number={data.confirmedAppointments}
            title="confirmés"
            numberClassName="!text-2xl sm:!text-3xl"
            titleClassName="!text-base sm:!text-lg !font-medium"
          />

          <NumberTitle
            number={data.pendingAppointments}
            title="en attente"
            numberClassName="!text-2xl sm:!text-3xl"
            titleClassName="!text-base sm:!text-lg !font-medium"
          />

          <NumberTitle
            number={data.availableSlots}
            title="créneaux libres"
            numberClassName="!text-2xl sm:!text-3xl"
            titleClassName="!text-base sm:!text-lg !font-medium"
          />
        </div>
      </WhiteCard>

      {/* TWO-COLUMN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

        {/* LEFT COLUMN */}
        <div className="min-w-0 space-y-6">

          {/* MY PREPARATION */}
          <MyPreparationSection
            onViewAll={() => {
              // Accéder à la page complète de préparation.
            }}
            onCompleteStep={(stepId) => {
              console.log('Étape à compléter :', stepId);
            }}
          />

          {/* EVENT REMINDER */}
          <EventReminderSection
            onOpenPublicPage={() => {
              // Navigation vers la page publique de l'événement.
            }}
          />

        </div>

        {/* RIGHT COLUMN */}
        <div className="min-w-0 space-y-6">

          {/* ORGANIZER MESSAGES */}
          <OrganizerMessagesSection
            onMessageClick={(messageId) => {
              console.log('Message sélectionné :', messageId);
            }}
          />

          {/* EVENT DOCUMENTS */}
          <EventDocumentsSection
            onDownload={(documentId) => {
              console.log('Téléchargement du document :', documentId);
            }}
          />

          {/* QUICK ACCESS */}
          <QuickAccessSection
            onNavigate={onTabChange}
          />

          {/* MY PARTICIPATION */}
          <MyParticipationSection
            onCancelParticipation={() => {
              console.log('Demande d’annulation de participation');
            }}
          />

        </div>
      </div>
    </div>
  );
}
