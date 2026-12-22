
import { Pencil, Plus } from 'lucide-react';

import { WhiteCard } from '@/components/common/whitecard';
import { ProgressField } from '@/components/common/progressfield';
import { AppButton } from '@/components/common/appbutton';

import type { ProfileCompletionData } from '../types/dashboard.types';
import { profileCompletionData } from '../data/dashboard.data';

interface ProfileCompletionCardProps {
  data?: ProfileCompletionData;
  className?: string;
}

export function ProfileCompletionCard({
  data = profileCompletionData,
  className,
}: ProfileCompletionCardProps) {
  return (
    <WhiteCard
      showHeader={false}
      padding="none"
      className={className}
    >
      <div className="p-4 sm:p-5 lg:p-7">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 lg:gap-7">

          {/* PERCENTAGE */}
          <div className="flex items-baseline gap-1 text-[#29346F] dark:text-white">
            <span className="text-4xl sm:text-5xl font-bold leading-none tabular-nums">
              {data.percentage}
            </span>

            <span className="text-lg font-semibold">%</span>
          </div>

          {/* PROGRESS */}
          <ProgressField
            value={data.percentage}
            title={data.title}
            description={data.description}
            showPercentage={false}
            color="success"
            size="md"
            className="flex-col items-stretch gap-2"
            titleClassName="text-base sm:text-lg"
            descriptionClassName="text-sm sm:text-base lg:text-lg"
          />

          {/* COMPLETE PROFILE */}
          <AppButton
            variant="outline"
            size="lg"
            label="Compléter mon profil"
            icon={<Pencil size={19} />}
            to={data.completeProfileUrl}
            className="w-full lg:w-auto"
          />

        </div>

        {/* DIVIDER */}
        <div className="my-5 lg:my-6 border-t border-[#E1E6F0] dark:border-gray-700" />

        {/* MISSING INFORMATION */}
        {data.missingItems.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">

            <span className="shrink-0 text-sm sm:text-base lg:text-lg text-[#64748B] dark:text-gray-400">
              {data.missingLabel}
            </span>

            <div className="flex flex-wrap items-center gap-2">

              {data.missingItems.map((item) => (
                <AppButton
                  key={item.id}
                  variant="dashed"
                  size="md"
                  label={item.label}
                  icon={<Plus size={17} />}
                  to={item.to}
                  className="max-w-full"
                />
              ))}

            </div>
          </div>
        )}

      </div>
    </WhiteCard>
  );
}
