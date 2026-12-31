
import { Heart, MessageSquare, UserRound } from 'lucide-react';

import type { FavoriteExpertsProps } from '../types/favorite-expert.types';
import { WhiteCard } from '../../../components/common/whitecard';
import { HistoryItem } from '../../../components/common/historysection';
import { AppButton } from '../../../components/common/appbutton';

export function FavoriteExperts({
  experts,
  onWrite,
  onRemove,
}: FavoriteExpertsProps) {
  return (
    <WhiteCard
      title="Favoris"
      icon={<Heart size={21} strokeWidth={1.8} />}
      padding="sm"
      headerClassName="!pb-2"
      contentClassName="!pt-0 divide-y divide-[#E1E6F0] dark:divide-gray-700"
    >
      {experts.length > 0 ? (
        experts.map((expert) => (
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
                className={`flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full text-[#52617D] ${expert.avatarColor}`}
              >
                {expert.avatar ? (
                  <img
                    src={expert.avatar}
                    alt={expert.name}
                    className="size-full object-cover"
                  />
                ) : (
                  <UserRound size={24} strokeWidth={1.7} />
                )}
              </div>
            }
            action={
              <div className="flex shrink-0 items-center gap-1.5">
                <AppButton
                  variant="outline"
                  label="Écrire"
                  size="md"
                  icon={<MessageSquare size={17} />}
                  onClick={() => onWrite?.(expert)}
                />

                <AppButton
                  variant="outline"
                  size="md"
                  icon={<Heart size={17} />}
                  onClick={() => onRemove?.(expert)}
                  aria-label={`Retirer ${expert.name} des favoris`}
                />
              </div>
            }
            className="flex-wrap gap-2 py-2.5 sm:flex-nowrap"
          />
        ))
      ) : (
        <p className="py-3 text-center text-sm font-medium text-[#64748B] dark:text-gray-400">
          Aucun expert dans vos favoris.
        </p>
      )}
    </WhiteCard>
  );
}
