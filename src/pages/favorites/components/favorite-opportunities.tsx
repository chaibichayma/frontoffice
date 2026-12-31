
import {
  Heart,
  BriefcaseBusiness,
  Hourglass,
  CircleCheck,
  XCircle,
} from 'lucide-react';

import type { FavoriteOpportunitiesProps } from '../types/favorite-opportunity.types';
import { WhiteCard } from '../../../components/common/whitecard';
import { HistoryItem } from '../../../components/common/historysection';
import { StatusBadge } from '../../../components/common/statusbadge';
import { AppButton } from '../../../components/common/appbutton';

export function FavoriteOpportunities({
  opportunities,
  onRemove,
}: FavoriteOpportunitiesProps) {
  return (
    <WhiteCard
      title="Favoris"
      icon={<Heart size={21} strokeWidth={1.8} />}
      padding="sm"
      headerClassName="!pb-2"
      contentClassName="!pt-0 divide-y divide-[#E1E6F0] dark:divide-gray-700"
    >
      {opportunities.length > 0 ? (
        opportunities.map((opportunity) => {
          const StatusIcon =
            opportunity.statusType === 'closing'
              ? Hourglass
              : opportunity.statusType === 'open'
                ? CircleCheck
                : XCircle;

          return (
            <HistoryItem
              key={opportunity.id}
              title={opportunity.title}
              description={
                <>
                  {opportunity.organization} · {opportunity.deadline}
                </>
              }
              avatar={
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF1FA] text-[#293B70] dark:bg-blue-900/40 dark:text-blue-300">
                  <BriefcaseBusiness size={20} strokeWidth={1.8} />
                </div>
              }
              action={
                <div className="flex shrink-0 items-center gap-1.5">
                  <StatusBadge
                    variant={opportunity.statusVariant}
                    size="sm"
                    icon={<StatusIcon size={13} />}
                  >
                    {opportunity.status}
                  </StatusBadge>

                  <AppButton
                    variant="outline"
                    size="md"
                    icon={<Heart size={17} />}
                    onClick={() => onRemove?.(opportunity)}
                    aria-label={`Retirer ${opportunity.title} des favoris`}
                  />
                </div>
              }
              className="flex-wrap gap-2 py-2.5 sm:flex-nowrap"
            />
          );
        })
      ) : (
        <p className="py-3 text-center text-sm font-medium text-[#64748B] dark:text-gray-400">
          Aucune opportunité dans vos favoris.
        </p>
      )}
    </WhiteCard>
  );
}
