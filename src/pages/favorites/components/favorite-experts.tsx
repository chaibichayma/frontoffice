import { Heart, MessageSquare, UserRound } from 'lucide-react';


import type { FavoriteExpertsProps } from '../types/favorite-expert.types';
import { WhiteCard } from '../../../components/common/whitecard';
import { HistoryItem, HistorySection } from '../../../components/common/historysection';
import { AppButton } from '../../../components/common/appbutton';

export function FavoriteExperts({
  experts,
  onWrite,
  onRemove,
}: FavoriteExpertsProps) {
  return (
    <WhiteCard showHeader={false} padding="lg">
      <HistorySection
        title="Favoris"
        divider
        gap="none"
      >
        {experts.map((expert) => (
          <HistoryItem
            key={expert.id}
            title={expert.name}
            description={
              <>
                {expert.profession} · {expert.country}
              </>
            }
            avatar={
              <div
                className={`flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full text-[#52617D] ${expert.avatarColor}`}
              >
                {expert.avatar ? (
                  <img
                    src={expert.avatar}
                    alt={expert.name}
                    className="size-full object-cover"
                  />
                ) : (
                  <UserRound size={30} strokeWidth={1.7} />
                )}
              </div>
            }
            action={
              <div className="flex shrink-0 items-center gap-2">
                <AppButton
                  variant="outline"
                  size="md"
                  icon={<MessageSquare size={20} />}
                  onClick={() => onWrite?.(expert)}
                  className="!px-3 sm:!px-5"
                >
                  Écrire
                </AppButton>

                <AppButton
                  variant="outline"
                  size="md"
                  icon={<Heart size={21} />}
                  onClick={() => onRemove?.(expert)}
                  className="!px-3"
                  aria-label={`Retirer ${expert.name} des favoris`}
                />
              </div>
            }
            className="flex-wrap sm:flex-nowrap"
          />
        ))}
      </HistorySection>

      {experts.length === 0 && (
        <p className="py-6 text-center text-lg font-semibold text-[#64748B]">
          Aucun expert dans vos favoris.
        </p>
      )}
    </WhiteCard>
  );
}