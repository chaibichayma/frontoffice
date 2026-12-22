import { Building2, Heart, MessageSquare, BadgeCheck } from 'lucide-react';
import { WhiteCard } from '../../../components/common/whitecard';
import { FavoriteStructuresProps } from '../types/favorites.types';
import { HistoryItem, HistorySection } from '../../../components/common/historysection';
import { AppButton } from '../../../components/common/appbutton';


export function FavoriteStructures({
  structures,
  onWrite,
  onRemove,
}: FavoriteStructuresProps) {
  return (
    <WhiteCard
      showHeader={false}
      padding="lg"
    >
      <HistorySection
        title="Favoris"
        divider
        gap="none"
        contentClassName="divide-y divide-[#E1E6F0] dark:divide-gray-700"
      >
        {structures.map((structure) => (
          <HistoryItem
            key={structure.id}
            title={
              <span className="inline-flex flex-wrap items-center gap-2">
                {structure.name}

                {structure.verified && (
                  <BadgeCheck
                    size={24}
                    className="shrink-0 fill-[#168267] text-white"
                  />
                )}
              </span>
            }
            description={
              <span className="flex flex-wrap items-center gap-2">
                <span>{structure.flag}</span>
                <span>{structure.country}</span>
                <span>·</span>
                <span>{structure.category}</span>
              </span>
            }
            avatar={
              <div
                className={`flex size-14 shrink-0 items-center justify-center rounded-xl text-white ${structure.avatarColor}`}
              >
                <Building2 size={27} strokeWidth={1.8} />
              </div>
            }
            action={
              <div className="flex shrink-0 items-center gap-2">
                <AppButton
                  variant="outline"
                  size="md"
                  icon={<MessageSquare size={20} />}
                  onClick={() => onWrite?.(structure)}
                  className="!px-3 sm:!px-5"
                >
                  Écrire
                </AppButton>

                <AppButton
                  variant="outline"
                  size="md"
                  icon={<Heart size={21} />}
                  onClick={() => onRemove?.(structure)}
                  className="!px-3"
                  aria-label={`Retirer ${structure.name} des favoris`}
                />
              </div>
            }
            className="flex-wrap sm:flex-nowrap"
          />
        ))}
      </HistorySection>

      {structures.length === 0 && (
        <p className="py-6 text-center text-lg font-medium text-[#64748B]">
          Aucune structure dans vos favoris.
        </p>
      )}
    </WhiteCard>
  );
}