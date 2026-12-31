
import {
  Target,
  Flag,
  Globe,
} from 'lucide-react';

import { WhiteCard } from '@/components/common/whitecard';
import { StatusBadge } from '@/components/common/statusbadge';


import { cn } from '@/lib/utils';
import { MemberNeedsData } from '../types/member.types';

interface MemberNeedsProps {
  needs: MemberNeedsData;
  className?: string;
}

export function MemberNeeds({
  needs,
  className,
}: MemberNeedsProps) {
  return (
    <WhiteCard
      title={needs.title}
      icon={<Target />}
      padding="md"
      className={cn(
        'rounded-2xl border border-[#E1E6F0] shadow-sm',
        'dark:border-gray-700',
        className,
      )}
      headerClassName="!px-6 !pt-5 !pb-2 sm:!px-8"
      contentClassName="!px-6 !pt-2 !pb-6 sm:!px-8 sm:!pb-7"
    >
      <div className="flex min-w-0 flex-col gap-6">

        {/* DESCRIPTION */}
        <p className="text-sm font-normal leading-7 text-[#52617D] dark:text-gray-300 sm:text-base lg:text-lg">
          {needs.description}
        </p>

        {/* OBJECTIVES */}
        <div className="flex min-w-0 flex-col gap-3">

          <div className="flex items-center gap-2.5">
            <Flag
              size={19}
              strokeWidth={1.8}
              className="shrink-0 text-[#64748B] dark:text-gray-400"
            />

            <h3 className="text-base font-bold text-[#293B70] dark:text-white">
              {needs.objectivesTitle}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {needs.objectives.map((objective, index) => (
              <StatusBadge
                key={`${objective}-${index}`}
                variant="neutral"
                size="lg"
              >
                {objective}
              </StatusBadge>
            ))}
          </div>

        </div>

        {/* TARGET COUNTRIES */}
        <div className="flex min-w-0 flex-col gap-3">

          <div className="flex items-center gap-2.5">
            <Globe
              size={19}
              strokeWidth={1.8}
              className="shrink-0 text-[#64748B] dark:text-gray-400"
            />

            <h3 className="text-base font-bold text-[#293B70] dark:text-white">
              {needs.countriesTitle}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {needs.countries.map((country) => (
              <StatusBadge
                key={country.name}
                variant="neutral"
                size="lg"
              >
                <span className="mr-1 text-lg leading-none">
                  {country.flag}
                </span>

                {country.name}
              </StatusBadge>
            ))}
          </div>

        </div>

      </div>
    </WhiteCard>
  );
}
