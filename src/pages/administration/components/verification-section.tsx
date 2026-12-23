import {
  AlertTriangle,
  Award,
  BadgeCheck,
  CheckCircle2,
} from 'lucide-react';


import { verificationInitialData } from '../data/verification.data';

import type { VerificationSectionProps } from '../types/verification.types';
import { InfoPanel } from '../../../components/common/info-panel';
import { StatusBadge } from '../../../components/common/statusbadge';

export function VerificationSection({
  data = verificationInitialData,
}: VerificationSectionProps) {
  return (
    <div className="grid w-full min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[1.55fr_1fr]">

      {/* STRUCTURE VÉRIFIÉE */}
      <InfoPanel
        title="Structure vérifiée"
        icon={<CheckCircle2 size={23} />}
        items={[
          {
            title: '',
            description: (
              <div className="space-y-4">

                {/* VERIFICATION STATUS */}
                <StatusBadge
  variant="success"
  size="sm"
  icon={<CheckCircle2 size={16} />}
>
  Vérifiée depuis le {data.verificationDate}
</StatusBadge>

                {/* DESCRIPTION */}
                <p className="text-base font-medium leading-relaxed text-[#52617D] dark:text-gray-300">
                  {data.description}
                </p>

                {/* WARNING */}
                <div className="flex items-start gap-3 pt-1">
                  <AlertTriangle
                    size={20}
                    className="mt-1 shrink-0 text-[#293B70] dark:text-blue-300"
                  />

                  <p className="text-base font-medium leading-relaxed text-[#52617D] dark:text-gray-300">
                    {data.warning}
                  </p>
                </div>

              </div>
            ),
          },
        ]}
        className="h-full"
      />

      {/* YOUR BADGE */}
      <InfoPanel
        title="Votre badge"
        icon={<Award size={23} />}
        items={[
          {
            title: '',
            description: (
              <div className="flex items-center gap-4 rounded-2xl border border-[#DCE3EF] bg-[#F8FAFC] p-4 dark:border-gray-600 dark:bg-gray-800">

                {/* BADGE ICON */}
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#138B69] text-white">
                  <BadgeCheck size={30} />
                </div>

                {/* ORGANIZATION DETAILS */}
                <div className="min-w-0">
                  <p className="text-lg font-bold text-[#293B70] dark:text-white">
                    {data.organizationName}
                  </p>

                  <p className="text-base font-medium leading-relaxed text-[#64748B] dark:text-gray-300">
                    {data.badgeDate}
                  </p>
                </div>

              </div>
            ),
          },
        ]}
        className="h-fit"
      />

    </div>
  );
}