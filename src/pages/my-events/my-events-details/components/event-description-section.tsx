
import { FileText } from 'lucide-react';


import { WhiteCard } from '../../../../components/common/whitecard';
import { InfoBanner } from '../../../../components/common/infobanner';
import { EventDescription } from '../types/event-detail.types';
import { eventDescriptionData } from '../data/event-detail.data';

interface EventDescriptionSectionProps {
  data?: EventDescription;
}

export function EventDescriptionSection({
  data = eventDescriptionData,
}: EventDescriptionSectionProps) {
  return (
    <WhiteCard
      padding="lg"
      showHeader={false}
      className="w-full"
      contentClassName="!p-5 sm:!p-7"
    >
      <div className="w-full min-w-0 space-y-5">

        {/* TITRE */}
        <div className="flex items-center gap-3">
          <FileText
            size={24}
            className="shrink-0 text-[#356A9A] dark:text-blue-400"
          />

          <h2 className="text-xl font-bold text-[#202943] dark:text-white sm:text-2xl lg:text-3xl">
            {data.title}
          </h2>
        </div>

        {/* PARAGRAPHES */}
        <div className="space-y-4">
          {data.paragraphs.map((paragraph, index) => (
            <InfoBanner
              key={`${data.id}-${index}`}
              icon={null}
              message={paragraph}
              className="!items-start !gap-0"
              textClassName="!text-base !font-medium !leading-[1.8] sm:!text-lg lg:!text-xl"
            />
          ))}
        </div>

      </div>
    </WhiteCard>
  );
}
