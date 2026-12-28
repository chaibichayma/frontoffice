
import {
  Sparkles,
  MessageSquare,
  Handshake,
  Building2,
  UserRound,
  Info,
  CalendarDays,
  Plus,
  BadgeCheck,
} from 'lucide-react';

import type {
  ParticipantsData,
  Participant,
} from '../types/participants.types';

import { participantsData } from '../data/participants.data';

import { BlueInfoCard } from '../../../../components/common/blue-info-card';
import { WhiteCard } from '../../../../components/common/whitecard';
import { AppButton } from '../../../../components/common/appbutton';
import { StatusBadge } from '../../../../components/common/statusbadge';
import { InfoBanner } from '../../../../components/common/infobanner';

import { AllParticipantsSection } from './all-participants-section';

interface ParticipantsSectionProps {
  data?: ParticipantsData;
  onMessage?: (participant: Participant) => void;
  onTakeAppointment?: (participant: Participant) => void;
  onOtherAction?: (participant: Participant) => void;
}

export function ParticipantsSection({
  data = participantsData,
  onMessage,
  onTakeAppointment,
  onOtherAction,
}: ParticipantsSectionProps) {
  return (
    <div className="w-full min-w-0 space-y-6">

      {/* RECOMMENDED PARTICIPANTS */}
      <BlueInfoCard
        icon={<Sparkles size={25} />}
        title={data.title}
        description={
          <>
            {data.description}{' '}
            <strong className="text-[#171F45] dark:text-white">
              ({data.searchCriteria})
            </strong>
            . Aucun score, aucun classement.
          </>
        }
        className="!p-4 sm:!p-5 lg:!p-7"
        contentClassName="!mt-5 sm:!mt-6"
      >
        {data.participants.length === 0 ? (
          <WhiteCard padding="lg">
            <p className="text-lg font-semibold text-[#64748B] dark:text-gray-400">
              Aucun participant correspondant pour le moment.
            </p>
          </WhiteCard>
        ) : (
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {data.participants.map((participant) => (
              <WhiteCard
                key={participant.id}
                padding="md"
                showHeader={false}
                className="flex min-w-0 flex-col !border-[#DCE3EE] dark:!border-gray-700"
                contentClassName="flex h-full min-w-0 flex-col !pt-0"
              >
                {/* PARTICIPANT INFORMATION */}
                <div className="mt-5 flex min-w-0 items-start gap-3">
                  <div className="relative flex size-14 shrink-0 items-center justify-center rounded-full bg-[#EAF0F7] dark:bg-gray-700">
                    <UserRound
                      size={31}
                      className="text-[#AAB6C8] dark:text-gray-300"
                      fill="currentColor"
                    />

                    {participant.verified && (
                      <span className="absolute -bottom-1 -right-1 flex size-6 items-center justify-center rounded-full bg-[#15936D] text-white">
                        <BadgeCheck size={17} />
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-lg font-bold text-[#171F45] dark:text-white sm:text-xl">
                      {participant.name}
                    </h3>

                    <p className="mt-1 text-base font-medium leading-snug text-[#52617D] dark:text-gray-300 sm:text-lg">
                      {participant.position}
                    </p>

                    <div className="mt-2 flex items-start gap-2 text-base text-[#64748B] dark:text-gray-400 sm:text-lg">
                      {participant.organization ? (
                        <Building2 size={17} className="mt-1 shrink-0" />
                      ) : (
                        <UserRound size={17} className="mt-1 shrink-0" />
                      )}

                      <span className="min-w-0 break-words">
                        {participant.organization ??
                          (participant.independent
                            ? 'Sans structure · indépendante'
                            : 'Sans structure')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* COUNTRY AND SECTOR */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <StatusBadge variant="neutral" size="sm">
                    {participant.countryFlag} {participant.country}
                  </StatusBadge>

                  <StatusBadge variant="neutral" size="sm">
                    {participant.sector}
                  </StatusBadge>
                </div>

                {/* RELEVANCE INFORMATION */}
                <InfoBanner
                  icon={<Info size={17} />}
                  message={participant.relevanceMessage}
                  className="mt-4 !items-start !gap-2 rounded-xl bg-[#F0F4FA] p-3 dark:bg-gray-800"
                  iconClassName="!mt-1 !text-[#356A9A] dark:!text-blue-400"
                  textClassName="!text-base sm:!text-lg !font-medium !text-[#52617D] dark:!text-gray-300"
                />

                {/* ACTIONS */}
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                  {participant.status ? (
                    <>
                      <AppButton
                        variant="outline"
                        size="md"
                        icon={<CalendarDays size={18} />}
                        onClick={() => onTakeAppointment?.(participant)}
                        className="!min-h-12 !px-3 !text-sm sm:!text-base"
                      >
                        {participant.status}
                      </AppButton>

                      <AppButton
                        variant="secondary"
                        size="md"
                        icon={<Plus size={18} />}
                        onClick={() => onOtherAction?.(participant)}
                        className="!min-h-12 !px-3 !text-sm sm:!text-base"
                      >
                        Autre
                      </AppButton>
                    </>
                  ) : (
                    <>
                      <AppButton
                        variant="outline"
                        size="md"
                        icon={<MessageSquare size={18} />}
                        onClick={() => onMessage?.(participant)}
                        className="flex-1 !min-h-12 !px-3 !text-base"
                      >
                        Écrire
                      </AppButton>

                      <AppButton
                        variant="secondary"
                        size="md"
                        icon={<Handshake size={18} />}
                        onClick={() => onTakeAppointment?.(participant)}
                        className="flex-1 !min-h-12 !px-3 !text-base"
                      >
                        Rendez-vous
                      </AppButton>
                    </>
                  )}
                </div>
              </WhiteCard>
            ))}
          </div>
        )}
      </BlueInfoCard>

      {/* ALL PARTICIPANTS */}
      <AllParticipantsSection
        onMessage={(participant) => {
          console.log('Message au participant :', participant.id);
        }}
        onAppointment={(participant) => {
          console.log('Rendez-vous avec le participant :', participant.id);
        }}
      />

    </div>
  );
}
