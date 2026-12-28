import { useMemo, useState } from 'react';

import {
  CalendarDays,
  Handshake,
  UsersRound,
  Video,
  Globe,
  Clock,
  Hourglass,
  CalendarPlus,
} from 'lucide-react';

import type {
  AgendaData,
  AgendaSlot,
  AppointmentMode,
} from '../types/agenda.types';

import { agendaData } from '../data/agenda.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { AppButton } from '../../../../components/common/appbutton';
import { HistorySection } from '../../../../components/common/historysection';
import { PersonAppointmentRow } from '../../../../components/common/person-appointment-row';
import { ProgressField } from '../../../../components/common/progressfield';
import { NumberTitle } from '../../../../components/common/number-title';
import { InfoBanner } from '../../../../components/common/infobanner';
import { CategoryTabs } from '../../../../components/common/categorytabs';

interface AgendaSectionProps {
  data?: AgendaData;
  onBookAppointment?: (slot: AgendaSlot, dayTitle: string) => void;
  onJoinMeeting?: (slot: AgendaSlot) => void;
  onTakeMoreAppointments?: () => void;
  onAddToCalendar?: () => void;
}

type AgendaFilter = 'all' | AppointmentMode;

const agendaTabs = [
  {
    value: 'all',
    label: 'Tous',
    icon: CalendarDays,
  },
  {
    value: 'in-person',
    label: 'En salle',
    icon: UsersRound,
  },
  {
    value: 'online',
    label: 'En ligne',
    icon: Video,
  },
];

export function AgendaSection({
  data = agendaData,
  onBookAppointment,
  onJoinMeeting,
  onTakeMoreAppointments,
  onAddToCalendar,
}: AgendaSectionProps) {
  const [activeFilter, setActiveFilter] = useState<AgendaFilter>('all');

  const bookedCount = data.bookedSlots;
  const totalCount = data.totalSlots;

  const filteredDays = useMemo(() => {
    return data.days.map((day) => ({
      ...day,
      slots: day.slots.filter((slot) => {
        if (!slot.appointment || activeFilter === 'all') {
          return true;
        }

        return slot.appointment.mode === activeFilter;
      }),
    }));
  }, [data.days, activeFilter]);

  const renderSlot = (slot: AgendaSlot, dayTitle: string) => {
    if (slot.breakLabel) {
      return (
        <div
          key={slot.id}
          className="py-4 pl-1 text-sm sm:text-base font-bold uppercase tracking-wide text-[#64748B] dark:text-gray-400"
        >
          {slot.breakLabel}
        </div>
      );
    }

    if (!slot.appointment) {
      return (
        <div
          key={slot.id}
          className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#E1E6F0] py-3 dark:border-gray-700"
        >
          <span className="text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
            Libre ·
          </span>

          <AppButton
            variant="link"
            size="md"
            onClick={() => onBookAppointment?.(slot, dayTitle)}
            className="!min-h-0 !p-0 !text-base sm:!text-lg"
          >
            trouver un rendez-vous
          </AppButton>
        </div>
      );
    }

    const appointment = slot.appointment;
    const isOnline = appointment.mode === 'online';
    const isPending = appointment.status === 'pending';

    return (
      <div
        key={slot.id}
        className="border-t border-dashed border-[#E1E6F0] py-3 dark:border-gray-700"
      >
        <PersonAppointmentRow
          name={appointment.name}
          description={appointment.organization}
          actionLabel={
            isOnline
              ? `Rejoindre à ${appointment.meetingTime ?? slot.time}`
              : ''
          }
          onActionClick={() => onJoinMeeting?.(slot)}
          actionClassName={[
            'rounded-lg border px-3 py-2 text-sm sm:text-base',
            isOnline
              ? 'border-[#DCE3EE] text-[#64748B] dark:border-gray-600 dark:text-gray-300'
              : '',
          ].join(' ')}
          className={[
            'items-center rounded-xl border px-3 py-3 sm:px-4',
            isPending
              ? 'border-[#F0E2BC] bg-[#FFFBF0] dark:border-amber-900 dark:bg-amber-950/20'
              : 'border-[#E1E6F0] bg-white dark:border-gray-700 dark:bg-gray-800',
          ].join(' ')}
        >
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span
              className={[
                'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1',
                'text-sm sm:text-base font-bold',
                isOnline
                  ? 'bg-[#E5F3F5] text-[#236B7B] dark:bg-cyan-950/40 dark:text-cyan-300'
                  : 'bg-[#EEF1F6] text-[#52617D] dark:bg-gray-700 dark:text-gray-300',
              ].join(' ')}
            >
              {isOnline ? (
                <Video size={16} />
              ) : (
                <UsersRound size={16} />
              )}

              {isOnline
                ? 'En ligne'
                : appointment.table
                  ? `En salle · Table ${appointment.table}`
                  : 'En salle · Table attribuée à la confirmation'}
            </span>

            {isPending && (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FFF3D6] px-2.5 py-1 text-sm sm:text-base font-bold text-[#946B17] dark:bg-amber-950/50 dark:text-amber-300">
                <Hourglass size={15} />
                En attente de réponse
              </span>
            )}
          </div>
        </PersonAppointmentRow>
      </div>
    );
  };

  return (
    <WhiteCard
      padding="lg"
      className="!border-[#DCE3EE] dark:!border-gray-700"
      contentClassName="!pt-0"
    >
      {/* HEADER */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <CalendarDays
            size={25}
            className="shrink-0 text-[#781D1D] dark:text-red-400"
          />

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#171F45] dark:text-white">
            {data.title}
          </h2>
        </div>

        <p className="text-base sm:text-lg lg:text-xl font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
          {data.description}
        </p>
      </div>

      {/* PROGRESSION ET ACTION */}
      <div className="mt-6 flex flex-col gap-4 xl:flex-row xl:items-center">
       <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
  <NumberTitle
    number={bookedCount}
    title={`sur ${totalCount} créneaux pris`}
    className="shrink-0 !items-center"
    numberClassName="!text-3xl sm:!text-4xl"
    titleClassName="!text-base sm:!text-lg"
  />

  <ProgressField
    value={bookedCount}
    max={totalCount}
    showPercentage={false}
    color="danger"
    size="md"
    className="min-w-0 flex-1 !items-center"
    barClassName="!h-3"
  />
</div>
        <AppButton
          variant="maroon"
          size="lg"
          icon={<Handshake size={20} />}
          onClick={onTakeMoreAppointments}
          className="w-full !min-h-14 !text-base sm:!text-lg xl:w-auto"
        >
          Prendre d'autres rendez-vous
        </AppButton>
      </div>

      {/* FILTERS */}
      <div className="mt-6">
        <CategoryTabs
          items={agendaTabs}
          value={activeFilter}
          onChange={(value) => setActiveFilter(value as AgendaFilter)}
          className="sm:w-fit"
        />
      </div>

      {/* TIMEZONE INFORMATION */}
      <InfoBanner
  icon={<Globe size={18} />}
  message={
    <>
      Heure de l'événement : <strong>Tunis (UTC+1)</strong> · votre heure
      locale s'affiche à côté quand elle diffère.
    </>
  }
  className="mt-4 !justify-end !gap-2 text-right"
  iconClassName="!text-[#29346F] dark:!text-blue-400"
  textClassName="!text-sm sm:!text-base lg:!text-lg !font-medium !text-[#52617D] dark:!text-gray-400"
/>

      {/* ADD TO CALENDAR */}
      <div className="mt-4">
        <AppButton
          variant="outline"
          size="lg"
          icon={<CalendarPlus size={20} />}
          onClick={onAddToCalendar}
          className="!min-h-12 !text-base sm:!text-lg"
        >
          Ajouter à mon agenda
        </AppButton>
      </div>

      {/* AGENDA DAYS */}
      <div className="mt-5 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-5">
        {filteredDays.map((day) => (
          <HistorySection
            key={day.id}
            title={day.title}
            divider={false}
            gap="sm"
            className="!rounded-none !bg-transparent dark:!bg-transparent"
            headerClassName="!pb-3"
            contentClassName="!gap-0"
          >
            {day.slots.length > 0 ? (
              day.slots.map((slot) => (
                <div key={slot.id} className="min-w-0">
                  <div className="grid min-w-0 grid-cols-[76px_minmax(0,1fr)] items-start gap-2 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-3">
                    <div className="pt-3 text-sm sm:text-base font-bold tabular-nums text-[#64748B] dark:text-gray-400">
                      {slot.time}
                    </div>

                    <div className="min-w-0">
                      {renderSlot(slot, day.title)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-4 text-base font-medium text-[#64748B] dark:text-gray-400">
                Aucun créneau correspondant à ce filtre.
              </p>
            )}
          </HistorySection>
        ))}
      </div>

      {/* INFORMATION */}
      <InfoBanner
        icon={<Clock size={18} />}
        message="Les rendez-vous en attente de réponse ne sont pas encore confirmés. Votre agenda est mis à jour selon le statut de chaque demande."
        className="mt-6 !items-start rounded-xl bg-[#F0F4FA] p-3 sm:p-4 dark:bg-gray-800"
        iconClassName="!mt-1 !text-[#356A9A] dark:!text-blue-400"
        textClassName="!text-sm sm:!text-base !font-medium !leading-relaxed !text-[#52617D] dark:!text-gray-300"
      />
    </WhiteCard>
  );
}