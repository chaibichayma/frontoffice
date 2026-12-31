import { Ticket, X } from 'lucide-react';

import type { MyParticipationData } from '../types/my-participation.types';
import { myParticipationData } from '../data/my-participation.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { AppButton } from '../../../../components/common/appbutton';

interface MyParticipationSectionProps {
  data?: MyParticipationData;
  onCancelParticipation?: () => void;
}

export function MyParticipationSection({
  data = myParticipationData,
  onCancelParticipation,
}: MyParticipationSectionProps) {
  return (
    <WhiteCard
      padding="md"
      className="border-[#E1E6F0] dark:border-gray-700"
      headerClassName="!pb-2"
      contentClassName="!pt-0"
      title={data.title}
      icon={
        <Ticket
          size={25}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
    >
      {/* DESCRIPTION */}
      <p className="text-sm font-normal leading-relaxed text-[#52617D] dark:text-gray-300 sm:text-base">
        {data.description}
      </p>

      {/* CANCEL BUTTON */}
      <div className="mt-3">
        <AppButton
          variant="outline"
          label={data.cancelLabel}
          size="lg"
          icon={<X size={19} />}
          onClick={onCancelParticipation}
        />
      </div>
    </WhiteCard>
  );
}