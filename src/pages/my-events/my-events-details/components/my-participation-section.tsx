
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
      title={
        <div className="flex items-center gap-3">
          <Ticket
            size={25}
            className="shrink-0 text-[#29346F] dark:text-blue-400"
          />
          <span>{data.title}</span>
        </div>
      }
      contentClassName="!pt-1"
    >
      {/* DESCRIPTION */}
      <p className="text-lg sm:text-xl font-medium leading-relaxed text-[#52617D] dark:text-gray-300">
        {data.description}
      </p>

      {/* CANCEL BUTTON */}
      <div className="mt-4">
        <AppButton
          variant="outline"
          size="lg"
          icon={<X size={21} />}
          onClick={onCancelParticipation}
          className="
            !min-h-[54px]
            !border-[#C98B91]
            !text-[#9B1C31]
            hover:!bg-[#FFF5F5]
            dark:!border-red-400
            dark:!text-red-400
            dark:hover:!bg-red-950/30
            !text-base sm:!text-lg
          "
        >
          {data.cancelLabel}
        </AppButton>
      </div>
    </WhiteCard>
  );
}
