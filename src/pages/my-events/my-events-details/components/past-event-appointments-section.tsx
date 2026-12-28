
import { CalendarDays, MessageSquare, UserRound, CheckCircle2, X } from 'lucide-react';

import { WhiteCard } from '../../../../components/common/whitecard';
import {
  HistorySection,
  HistoryItem,
} from '../../../../components/common/historysection';
import { StatusBadge } from '../../../../components/common/statusbadge';
import { AppButton } from '../../../../components/common/appbutton';
import { pastEventAppointments } from '../data/past-event-detail.data';
import { PastEventAppointment, PastEventAppointmentsSectionProps } from '../types/past-event-detail.types';


export function PastEventAppointmentsSection({
  appointments = pastEventAppointments,
  onWriteMessage,
}: PastEventAppointmentsSectionProps) {
  return (
    <WhiteCard
      padding="lg"
      showHeader={false}
      contentClassName="!p-0"
    >
      <div className="px-5 py-5 sm:px-6 sm:py-6">

        <HistorySection
          title={
            <div className="flex items-center gap-3">
              <CalendarDays
                size={25}
                className="shrink-0 text-[#781D1D] dark:text-[#C47A7A]"
              />
              <span>Mes rendez-vous</span>
            </div>
          }
          description="Votre historique, en lecture seule."
          divider
          gap="none"
          className="!rounded-none !bg-transparent"
          headerClassName="!pb-4"
          contentClassName="!gap-0"
        >
          {appointments.length === 0 ? (
            <p className="py-5 text-base font-medium text-[#64748B] dark:text-gray-400">
              Aucun rendez-vous enregistré pour cet événement.
            </p>
          ) : (
            appointments.map((appointment: PastEventAppointment) => (
              <HistoryItem
                key={appointment.id}
                avatar={
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#EEF1F6] dark:bg-gray-700">
                    <UserRound
                      size={27}
                      className="text-[#AAB3C2] dark:text-gray-400"
                      fill="currentColor"
                      strokeWidth={1.5}
                    />
                  </div>
                }
                title={
                  <div className="space-y-1">
                    <p className="text-lg font-bold text-[#171F45] dark:text-white sm:text-xl">
                      {appointment.name}
                    </p>

                    <p className="text-base font-medium leading-relaxed text-[#64748B] dark:text-gray-400 sm:text-lg">
                      {appointment.date} · {appointment.location}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
                      <StatusBadge
                        variant={appointment.statusVariant}
                        size="lg"
                        icon={
                          appointment.statusVariant === 'success' ? (
                            <CheckCircle2 size={17} />
                          ) : (
                            <X size={17} />
                          )
                        }
                        className="!min-h-11"
                      >
                        {appointment.status}
                      </StatusBadge>

                      <AppButton
                        variant="link"
                        size="md"
                        icon={<MessageSquare size={19} />}
                        onClick={() => onWriteMessage?.(appointment)}
                        className="!px-1 !text-base sm:!text-lg"
                      >
                        Écrire
                      </AppButton>
                    </div>
                  </div>
                }
                className="!items-start !gap-3 sm:!gap-4 !py-4"
                contentClassName="!space-y-0"
              />
            ))
          )}
        </HistorySection>

      </div>
    </WhiteCard>
  );
}
