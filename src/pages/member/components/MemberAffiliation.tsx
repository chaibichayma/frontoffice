
import { Building2, MapPin, BadgeCheck, Leaf } from 'lucide-react';

import { WhiteCard } from '@/components/common/whitecard';
import { AppButton } from '@/components/common/appbutton';


import { cn } from '@/lib/utils';
import { MemberAffiliationData } from '../types/member.types';

interface MemberAffiliationProps {
  affiliation: MemberAffiliationData;
  className?: string;
}

export function MemberAffiliation({
  affiliation,
  className,
}: MemberAffiliationProps) {
  return (
    <WhiteCard
      title={affiliation.title}
      icon={<Building2 />}
      padding="md"
      className={cn(
        'rounded-2xl border border-[#E1E6F0] shadow-sm',
        'dark:border-gray-700',
        className,
      )}
      headerClassName="!px-5 !pt-5 !pb-3"
      contentClassName="!px-5 !pt-0 !pb-5"
    >
      <div className="flex min-w-0 flex-col gap-4">

        {/* ORGANIZATION INFORMATION */}
        <div className="flex min-w-0 items-center gap-3.5">

          {/* ORGANIZATION LOGO */}
          <div className="flex size-[74px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#35436D] dark:bg-[#303E65]">
            {affiliation.logo ? (
              <img
                src={affiliation.logo}
                alt={`Logo ${affiliation.organization}`}
                className="h-full w-full object-contain p-2"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />
            ) : (
              <Leaf
                size={37}
                strokeWidth={1.7}
                className="text-white"
              />
            )}
          </div>

          {/* ORGANIZATION DETAILS */}
          <div className="min-w-0 flex-1">

            <div className="flex flex-wrap items-center gap-2">
              <h3 className="break-words text-lg font-bold text-[#171F45] dark:text-white sm:text-xl">
                {affiliation.organization}
              </h3>

              {affiliation.verified && (
                <BadgeCheck
                  size={25}
                  fill="#258675"
                  stroke="white"
                  className="shrink-0"
                />
              )}
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-[#64748B] dark:text-gray-400 sm:text-base">
              <MapPin size={17} className="shrink-0" />

              <span>{affiliation.city}, {affiliation.country}</span>

              <span className="text-lg">
                {affiliation.countryFlag}
              </span>
            </div>

          </div>
        </div>

        {/* AFFILIATION DESCRIPTION */}
        <p className="text-sm leading-7 text-[#52617D] dark:text-gray-300 sm:text-base">
          {affiliation.description}
        </p>

        {/* ORGANIZATION BUTTON */}
        <AppButton
          to={affiliation.organizationPath}
          variant="outline"
          size="md"
          fullWidth
          label="Voir la fiche de la structure"
        />

      </div>
    </WhiteCard>
  );
}
