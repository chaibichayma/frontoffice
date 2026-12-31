
import {
  Heart,
  ChevronRight,
  UserRound,
  Hourglass,
} from 'lucide-react';

import { WhiteCard } from '../../../components/common/whitecard';
import {
  HistoryItem,
  HistorySection,
} from '../../../components/common/historysection';
import { favoritesData } from '../data/favorites-card.data';
import { AppButton } from '../../../components/common/appbutton';
import { StatusBadge } from '../../../components/common/statusbadge';

export function FavoritesCard() {
  return (
    <WhiteCard
      showHeader={false}
      padding="md"
      className="h-full"
    >
      <HistorySection
        title={
          <span className="flex items-center gap-3">
            <Heart
              size={23}
              className="shrink-0 text-[#29346F] dark:text-white"
            />
            <span>Mes favoris</span>
          </span>
        }
        action={
          <AppButton
            variant="link"
            size="md"
            label="Tout voir"
            to="/favorites"
            icon={<ChevronRight size={19} />}
            iconPosition="right"
          />
        }
        divider
        gap="none"
        headerClassName="items-center pb-0"
      >
        {favoritesData.map((favorite) => (
          <HistoryItem
            key={favorite.id}
            title={favorite.name}
            description={favorite.description}
            avatar={
              <div
                className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${favorite.avatarColor}`}
              >
                {favorite.type === 'expert' ? (
                  <UserRound
                    size={25}
                    fill="currentColor"
                    strokeWidth={1.5}
                  />
                ) : favorite.type === 'opportunity' ? (
                  <Hourglass size={20} />
                ) : (
                  <span className="text-xl font-bold">
                    {favorite.initials}
                  </span>
                )}
              </div>
            }
            badge={
              favorite.badge ? (
                <StatusBadge
                  variant={favorite.badgeVariant ?? 'warning'}
                  size="sm"
                  icon={<Hourglass size={13} />}
                >
                  {favorite.badge}
                </StatusBadge>
              ) : undefined
            }
            className="py-4"
          />
        ))}
      </HistorySection>
    </WhiteCard>
  );
}
