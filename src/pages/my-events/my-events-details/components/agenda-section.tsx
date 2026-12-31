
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
  { value: 'all', label: 'Tous', icon: CalendarDays },
  { value: 'in-person', label: 'En salle', icon: UsersRound },
  { value: 'online', label: 'En ligne', icon: Video },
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
          className="py-2 pl-1 text-sm font-bold uppercase tracking-wide text-[#64748B] dark:text-gray-400 sm:text-base"
        >
          {slot.breakLabel}
        </div>
      );
    }

    if (!slot.appointment) {
      return (
        <div
          key={slot.id}
          className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#E1E6F0] py-2 dark:border-gray-700"
        >
          <span className="text-base font-semibold text-[#64748B] dark:text-gray-400 sm:text-lg">
            Libre ·
          </span>

          <AppButton
            variant="link"
            label="trouver un rendez-vous"
            size="md"
            onClick={() => onBookAppointment?.(slot, dayTitle)}
          />
        </div>
      );
    }

    const appointment = slot.appointment;
    const isOnline = appointment.mode === 'online';
    const isPending = appointment.status === 'pending';

    return (
      <div
        key={slot.id}
        className="border-t border-dashed border-[#E1E6F0] py-2 dark:border-gray-700"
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
          className="flex-col items-start gap-2 sm:flex-row sm:items-center"
        >
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span
              className={[
                'inline-flex w-fit items-center gap-1.5 rounded-md px-2.5 py-1',
                'text-sm font-bold sm:text-base',
                isOnline
                  ? 'bg-[#E5F3F5] text-[#236B7B] dark:bg-cyan-950/40 dark:text-cyan-300'
                  : 'bg-[#EEF1F6] text-[#52617D] dark:bg-gray-700 dark:text-gray-300',
              ].join(' ')}
            >
              {isOnline ? <Video size={16} /> : <UsersRound size={16} />}

              {isOnline
                ? 'En ligne'
                : appointment.table
                  ? `En salle · Table ${appointment.table}`
                  : 'En salle · Table attribuée à la confirmation'}
            </span>

            {isPending && (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FFF3D6] px-2.5 py-1 text-sm font-bold text-[#946B17] dark:bg-amber-950/50 dark:text-amber-300 sm:text-base">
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
      title={data.title}
      icon={
        <CalendarDays
          size={25}
          className="text-[#781D1D] dark:text-red-400"
        />
      }
      description={data.description}
      headerClassName="!pb-3"
      contentClassName="!pt-0"
    >
      {/* PROGRESSION ET ACTION */}
      <div className="mt-4 flex flex-col gap-3 xl:flex-row xl:items-center">
        <NumberTitle
          number={bookedCount}
          title={`sur ${totalCount} créneaux pris`}
        />

        <div className="min-w-0 flex-1">
          <ProgressField
            value={bookedCount}
            max={totalCount}
            showPercentage={false}
            color="danger"
            size="md"
          />
        </div>

        <AppButton
          variant="maroon"
          label="Prendre d'autres rendez-vous"
          size="lg"
          icon={<Handshake size={20} />}
          onClick={onTakeMoreAppointments}
        />
      </div>

      {/* FILTERS */}
      <div className="mt-4">
        <CategoryTabs
          items={agendaTabs}
          value={activeFilter}
          onChange={(value) => setActiveFilter(value as AgendaFilter)}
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
        className="mt-2"
      />

      {/* ADD TO CALENDAR */}
      <div className="mt-3">
        <AppButton
          variant="outline"
          label="Ajouter à mon agenda"
          size="lg"
          icon={<CalendarPlus size={20} />}
          onClick={onAddToCalendar}
        />
      </div>

      {/* AGENDA DAYS */}
      <div className="mt-4 grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-4">
        {filteredDays.map((day) => (
          <HistorySection
            key={day.id}
            title={day.title}
            divider={false}
            className="!py-0"
            headerClassName="!pb-2"
            contentClassName="!gap-0"
          >
            {day.slots.length > 0 ? (
              day.slots.map((slot) => (
                <div key={slot.id} className="min-w-0">
                  <div className="grid min-w-0 grid-cols-[76px_minmax(0,1fr)] items-start gap-2 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-3">
                    <div className="pt-2 text-sm font-bold tabular-nums text-[#64748B] dark:text-gray-400 sm:text-base">
                      {slot.time}
                    </div>

                    <div className="min-w-0">
                      {renderSlot(slot, day.title)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-3 text-base font-medium text-[#64748B] dark:text-gray-400">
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
        className="mt-3"
      />
    </WhiteCard>
  );
}
