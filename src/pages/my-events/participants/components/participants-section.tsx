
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
import { ParticipantCard } from '../../../../components/common/participant-card';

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
    <ParticipantCard
      key={participant.id}
      id={participant.id}
      name={participant.name}
      position={participant.position}
      organization={participant.organization}
      independent={participant.independent}
      verified={participant.verified}
      country={participant.country}
      countryFlag={participant.countryFlag}
      sector={participant.sector}
      relevanceMessage={participant.relevanceMessage}
      status={participant.status}
      displayMode="default"
      onMessage={() => onMessage?.(participant)}
      onAppointment={() => onTakeAppointment?.(participant)}
      onOtherAction={() => onOtherAction?.(participant)}
    />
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
