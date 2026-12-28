
import { UsersRound, LockKeyhole } from 'lucide-react';

import { WhiteCard } from '../../../../components/common/whitecard';
import { InfoBanner } from '../../../../components/common/infobanner';
import { ParticipantCard } from '../../../../components/common/participant-card';

import { eventParticipants } from '../data/event-detail.data';

import type {
  EventParticipant,
  EventParticipantsSectionProps,
} from '../types/event-detail.types';

export function EventParticipantsSection({
  participants = eventParticipants,
  totalRegistered,
  onViewParticipant,
}: EventParticipantsSectionProps) {
  return (
    <WhiteCard
      padding="lg"
      showHeader={false}
      contentClassName="!p-0"
    >
      <div className="min-w-0 space-y-5 px-1 py-3 sm:px-2 sm:py-4">

        {/* HEADER */}
        <div className="flex flex-wrap items-center gap-3">
          <UsersRound
            size={27}
            strokeWidth={2}
            className="shrink-0 text-[#356A9A] dark:text-blue-400"
          />

          <h2 className="text-2xl font-bold text-[#293B70] dark:text-white sm:text-3xl">
            Participants
          </h2>

          <span className="text-base font-medium text-[#64748B] dark:text-gray-400 sm:text-lg">
            · {totalRegistered} inscrits
          </span>
        </div>

        {/* INFORMATION */}
        <InfoBanner
          icon={<LockKeyhole size={20} />}
          message={
            <>
              <strong>
                Le catalogue complet s’ouvre aux participants acceptés.
              </strong>{' '}
              Vous voyez ici un extrait des structures inscrites.
            </>
          }
          className="!items-start !rounded-xl !bg-[#F0F4FA] !p-4 sm:!p-5 dark:!bg-gray-800"
          iconClassName="mt-1"
          textClassName="!text-base !font-medium leading-relaxed sm:!text-lg"
        />

        {/* PARTICIPANTS LIST */}
        {participants.length === 0 ? (
          <div className="flex min-h-32 items-center justify-center">
            <p className="text-center text-base font-medium text-[#64748B] dark:text-gray-400">
              Aucun participant disponible pour le moment.
            </p>
          </div>
        ) : (
          <div className="grid min-w-0 grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-2">

            {participants.map((participant: EventParticipant) => (
              <ParticipantCard
                key={participant.id}
                name={participant.name}
                position={participant.type}
                country={participant.country}
                countryFlag={participant.countryFlag}
                sector={participant.sectors[0] ?? ''}
                sectors={participant.sectors}
                initials={participant.initials}
                verified={participant.verified}
                displayMode="event"
                viewLabel="Voir la fiche"
                onView={() => onViewParticipant?.(participant)}
                className="!min-h-[420px] !p-5 sm:!p-6"
              />
            ))}

          </div>
        )}

      </div>
    </WhiteCard>
  );
}
