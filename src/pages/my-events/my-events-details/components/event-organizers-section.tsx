import { Building2, Award } from 'lucide-react';



import { cn } from '@/lib/utils';
import { EventOrganizer, EventOrganizersData, EventPartner } from '../types/event-detail.types';
import { eventOrganizersData } from '../data/event-detail.data';
import { WhiteCard } from '../../../../components/common/whitecard';
import { MemberCard } from '../../../../components/common/membercard';

interface EventOrganizersSectionProps {
  data?: EventOrganizersData;
  onOrganizerClick?: (organizer: EventOrganizer) => void;
  onPartnerClick?: (partner: EventPartner) => void;
}

function OrganizationLogo({
  logo,
  small = false,
}: {
  logo?: string;
  small?: boolean;
}) {
  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center',
        'rounded-xl bg-[#29346F] dark:bg-[#3B4A91]',
        small ? 'size-11' : 'size-[58px]',
      )}
    >
      {logo ? (
        <img
          src={logo}
          alt="Logo"
          className="h-full w-full rounded-xl object-contain p-1.5"
        />
      ) : (
        <div className="grid grid-cols-2 gap-1">
          <span className="size-3.5 rounded-[2px] bg-white" />
          <span className="size-3.5 rounded-[2px] bg-white/70" />
          <span className="size-3.5 rounded-[2px] bg-white/70" />
          <span className="size-3.5 rounded-[2px] bg-white" />
        </div>
      )}
    </div>
  );
}

export function EventOrganizersSection({
  data = eventOrganizersData,
  onOrganizerClick,
  onPartnerClick,
}: EventOrganizersSectionProps) {
  return (
    <WhiteCard
      padding="lg"
      showHeader={false}
      className="w-full"
      contentClassName="!space-y-7"
    >
      {/* TITRE PRINCIPAL */}
      <div className="flex items-center gap-3">
        <Building2
          size={25}
          className="shrink-0 text-[#356A9A] dark:text-blue-400"
        />

        <h2 className="text-xl font-bold text-[#202943] dark:text-white sm:text-2xl">
          Organisateurs
        </h2>
      </div>

      {/* ORGANISATEURS */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {data.organizers.map((organizer) => (
          <MemberCard
            key={organizer.id}
            title={organizer.name}
            subtitle={organizer.role}
            leading={
              <OrganizationLogo logo={organizer.logo} />
            }
            onAction={() => onOrganizerClick?.(organizer)}
            className={cn(
              '!min-h-[104px] !flex-row !items-center !justify-start',
              '!rounded-2xl !p-4 sm:!p-5',
              'hover:border-[#C8CED9] dark:hover:border-gray-600',
              onOrganizerClick && 'cursor-pointer',
            )}
            titleClassName="!text-base sm:!text-lg"
            subtitleClassName="!mt-0 !text-sm sm:!text-base !font-semibold !tracking-wide"
          />
        ))}
      </div>

      {/* SPONSORS ET PARTENAIRES */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Award
            size={22}
            className="shrink-0 text-[#64748B] dark:text-gray-400"
          />

          <h3 className="text-lg font-bold text-[#202943] dark:text-white sm:text-xl">
            Sponsors et partenaires
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {data.partners.map((partner) => (
            <MemberCard
              key={partner.id}
              title=""
              leading={
                <OrganizationLogo
                  logo={partner.logo}
                  small
                />
              }
              onAction={() => onPartnerClick?.(partner)}
              className={cn(
                '!min-h-[104px] !items-center !justify-center',
                '!rounded-xl !p-4',
                'hover:border-[#C8CED9] dark:hover:border-gray-600',
                onPartnerClick && 'cursor-pointer',
              )}
              titleClassName="hidden"
            />
          ))}
        </div>
      </div>
    </WhiteCard>
  );
}