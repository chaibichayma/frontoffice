import { Layers3, Target } from 'lucide-react';
import { EventAudienceData } from '../types/event-detail.types';
import { eventAudienceData } from '../data/event-detail.data';
import { WhiteCard } from '../../../../components/common/whitecard';
import { MemberCard } from '../../../../components/common/membercard';
import { StatusBadge } from '../../../../components/common/statusbadge';


interface EventAudienceSectionProps {
  data?: EventAudienceData;
}

export function EventAudienceSection({
  data = eventAudienceData,
}: EventAudienceSectionProps) {
  return (
    <WhiteCard
      padding="lg"
      showHeader={false}
      className="w-full"
      contentClassName="!space-y-6"
    >
      {/* TITRE */}
      <div className="flex items-center gap-3">
        <Target
          size={25}
          className="shrink-0 text-[#356A9A] dark:text-blue-400"
        />

        <h2 className="text-xl font-bold text-[#202943] dark:text-white sm:text-2xl">
          À qui s'adresse l'événement
        </h2>
      </div>

      {/* PUBLIC CIBLE */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {data.audiences.map((audience) => {
          const Icon = audience.icon;

          return (
            <MemberCard
              key={audience.id}
              title={
                <div className="flex min-w-0 items-start gap-3">
                  <Icon
                    size={24}
                    strokeWidth={2}
                    className="mt-0.5 shrink-0 text-[#781D1D] dark:text-red-300"
                  />

                  <span className="break-words text-base font-bold leading-snug text-[#202943] dark:text-white sm:text-lg">
                    {audience.title}
                  </span>
                </div>
              }
              className="!rounded-xl !border !border-[#E1E6F0] !bg-[#F8F9FC] !p-4 shadow-none dark:!border-gray-700 dark:!bg-gray-800/60"
            >
              <p className="mt-0 !text-base !font-medium !leading-relaxed !text-[#64748B] dark:!text-gray-400 sm:!text-lg">
                {audience.description}
              </p>
            </MemberCard>
          );
        })}
      </div>

      {/* SECTEURS */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Layers3
            size={22}
            className="shrink-0 text-[#52617D] dark:text-gray-400"
          />

          <h3 className="text-lg font-bold text-[#202943] dark:text-white sm:text-xl">
            Secteurs
          </h3>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {data.sectors.map((sector) => (
            <StatusBadge
              key={sector}
              variant="neutral"
              size="lg"
              className="!rounded-full !border-0 !bg-[#EEF1F6] !px-4 !py-2 !text-base !font-semibold !text-[#52617D] dark:!bg-gray-700 dark:!text-gray-200"
            >
              {sector}
            </StatusBadge>
          ))}
        </div>
      </div>
    </WhiteCard>
  );
}