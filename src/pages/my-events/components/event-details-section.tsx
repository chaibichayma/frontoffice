
import { useState } from 'react';
import {
  CalendarDays,
  MapPin,
  Monitor,
  Handshake,
} from 'lucide-react';

import type { EventDetailsSectionProps } from '../types/event-details.types';

import { DateBadge } from '../../../components/common/datebadge';
import { IconText } from '../../../components/common/icontext';
import { AppButton } from '../../../components/common/appbutton';
import { StatusBadge } from '../../../components/common/statusbadge';
import { CategoryTabs } from '../../../components/common/categorytabs';
import { MySpaceSection } from '../my-events-details/components/my-space-section';
import { ParticipantsSection } from '../participants/components/participants-section';
import { RepresentedStructuresSection } from '../my-events-details/components/represented-structures-section';
import { AgendaSection } from '../my-events-details/components/agenda-section';
import { PreparationSection } from '../my-events-details/preparation/components/preparation-section';


export function EventDetailsSection({
  data,
  onTakeAppointment,
  onTabChange,
  activeTab,
}: EventDetailsSectionProps) {
  const [internalTab, setInternalTab] = useState('overview');

  const selectedTab = activeTab ?? internalTab;

  const handleTabChange = (value: string) => {
    if (activeTab === undefined) {
      setInternalTab(value);
    }

    onTabChange?.(value);
  };

  const handleCompletePreparationStep = (stepId: string) => {
  console.log('Étape à compléter :', stepId);

  // Ajouter ici la navigation vers la section correspondante.
};

  return (
    <div className="w-full min-w-0 space-y-6">

      {/* EVENT HEADER */}
      <div className="flex min-w-0 flex-col gap-5">

        <div className="flex min-w-0 flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">

          {/* EVENT INFORMATION */}
          <div className="flex min-w-0 items-start gap-4">

            <DateBadge
              day={data.day}
              month={data.month}
              variant="primary"
              size="lg"
              className="!size-[72px] sm:!size-[80px]"
            />

            <div className="min-w-0 space-y-3">

              <h1 className="break-words text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-[#293B70] dark:text-white">
                {data.title}
              </h1>

              {/* DATE + LOCATION */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">

                <IconText icon={<CalendarDays size={19} />}>
                  {data.date}
                </IconText>

                <IconText icon={<MapPin size={19} />}>
                  {data.location}
                </IconText>

              </div>

              {/* FORMAT + STATUS */}
              <div className="flex flex-wrap items-center gap-4">

                <IconText icon={<Monitor size={19} />}>
                  {data.format}
                </IconText>

                <StatusBadge
                  variant={data.statusVariant}
                  size="sm"
                  icon={<Handshake size={16} />}
                >
                  {data.status}
                </StatusBadge>

              </div>
            </div>
          </div>

          {/* ACTION */}
          <div className="shrink-0">
            <AppButton
              variant="secondary"
              size="lg"
              icon={<Handshake size={20} />}
              onClick={onTakeAppointment}
              fullWidth
              className="lg:!w-auto"
            >
              {data.appointmentLabel}
            </AppButton>
          </div>

        </div>

        {/* NAVIGATION TABS */}
        <CategoryTabs
          items={data.tabs}
          value={selectedTab}
          onChange={handleTabChange}
          fullWidth
          className="lg:w-fit"
        />

      </div>

      {/* TAB CONTENT */}
      <div className="w-full min-w-0">

        {/* MON ESPACE */}
        {selectedTab === 'overview' && (
          <MySpaceSection
            onTabChange={handleTabChange}
            onOpenAgenda={() => handleTabChange('agenda')}
            onOpenAppointment={() => {
              // Ajouter la navigation vers le détail du rendez-vous.
            }}
          />
        )}

        {/* AUTRES ONGLETS */}
        {selectedTab === 'participants' && (
    <ParticipantsSection
      onMessage={(participant) => {
        console.log('Écrire à :', participant.name);
      }}
      onTakeAppointment={(participant) => {
        console.log('Prendre rendez-vous avec :', participant.name);
      }}
      onOtherAction={(participant) => {
        console.log('Autre action :', participant.name);
      }}
    />
  )}

        {selectedTab === 'structures' && (
  <RepresentedStructuresSection
    onMessageStructure={(structure) => {
      console.log('Écrire à la structure :', structure.id);
    }}
    onViewStructure={(structure) => {
      console.log('Fiche complète :', structure.id);
    }}
    onAppointment={(structure, representative) => {
      console.log(
        'Rendez-vous :',
        structure.name,
        representative.name,
      );
    }}
  />
)}

        {selectedTab === 'agenda' && (
  <AgendaSection
    onBookAppointment={(slot, dayTitle) => {
      console.log('Réserver un rendez-vous :', dayTitle, slot.time);
    }}
    onJoinMeeting={(slot) => {
      console.log('Rejoindre le rendez-vous :', slot.appointment?.name);
    }}
    onTakeMoreAppointments={() => {
      console.log('Prendre d’autres rendez-vous');
    }}
    onAddToCalendar={() => {
      console.log('Ajouter à mon agenda');
    }}
  />
)}

        {selectedTab === 'preparation' && (
  <PreparationSection
    onCompleteStep={handleCompletePreparationStep}
  />
)}

      </div>

    </div>
  );
}
