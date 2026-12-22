import {
  Heart,
  BriefcaseBusiness,
  Hourglass,
  CircleCheck,
  XCircle,
} from 'lucide-react';



import type { FavoriteOpportunitiesProps } from '../types/favorite-opportunity.types';
import { WhiteCard } from '../../../components/common/whitecard';
import { HistoryItem, HistorySection } from '../../../components/common/historysection';
import { StatusBadge } from '../../../components/common/statusbadge';
import { AppButton } from '../../../components/common/appbutton';

export function FavoriteOpportunities({
  opportunities,
  onRemove,
}: FavoriteOpportunitiesProps) {
  return (
    <WhiteCard showHeader={false} padding="lg">
      <HistorySection
        title="Favoris"
        divider
        gap="none"
      >
        {opportunities.map((opportunity) => {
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
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF1FA] text-[#293B70] dark:bg-blue-900/40 dark:text-blue-300">
                  <BriefcaseBusiness size={23} strokeWidth={1.8} />
                </div>
              }
              action={
                <div className="flex shrink-0 items-center gap-2">
                  <StatusBadge
                    variant={opportunity.statusVariant}
                    size="md"
                    icon={<StatusIcon size={16} />}
                    className="whitespace-nowrap"
                  >
                    {opportunity.status}
                  </StatusBadge>

                  <AppButton
                    variant="outline"
                    size="md"
                    icon={<Heart size={21} />}
                    onClick={() => onRemove?.(opportunity)}
                    className="!px-3"
                    aria-label={`Retirer ${opportunity.title} des favoris`}
                  />
                </div>
              }
              className="flex-wrap sm:flex-nowrap"
            />
          );
        })}
      </HistorySection>

      {opportunities.length === 0 && (
        <p className="py-6 text-center text-lg font-semibold text-[#64748B]">
          Aucune opportunité dans vos favoris.
        </p>
      )}
    </WhiteCard>
  );
}