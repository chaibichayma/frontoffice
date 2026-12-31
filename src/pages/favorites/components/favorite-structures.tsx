import { Building2, Heart, MessageSquare, BadgeCheck } from 'lucide-react';

import type { FavoriteStructuresProps } from '../types/favorites.types';
import { WhiteCard } from '../../../components/common/whitecard';
import { HistoryItem } from '../../../components/common/historysection';
import { AppButton } from '../../../components/common/appbutton';

export function FavoriteStructures({
  structures,
  onWrite,
  onRemove,
}: FavoriteStructuresProps) {
  return (
    <WhiteCard
      title="Favoris"
      icon={<Heart size={21} strokeWidth={1.8} />}
      padding="sm"
      headerClassName="!pb-2"
      contentClassName="!pt-0 divide-y divide-[#E1E6F0] dark:divide-gray-700"
    >
      {structures.length > 0 ? (
        structures.map((structure) => (
          <HistoryItem
            key={structure.id}
            title={
              <span className="inline-flex flex-wrap items-center gap-1.5">
                {structure.name}

                {structure.verified && (
                  <BadgeCheck
                    size={18}
                    className="shrink-0 fill-[#168267] text-white"
                  />
                )}
              </span>
            }
            description={
              <span className="flex flex-wrap items-center gap-1.5 text-sm">
                <span>{structure.flag}</span>
                <span>{structure.country}</span>
                <span>·</span>
                <span>{structure.category}</span>
              </span>
            }
            avatar={
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-lg text-white ${structure.avatarColor}`}
              >
                <Building2 size={20} strokeWidth={1.8} />
              </div>
            }
            action={
              <div className="flex shrink-0 items-center gap-1.5">
                <AppButton
                  variant="outline"
                  label="Écrire"
                  size="md"
                  icon={<MessageSquare size={17} />}
                  onClick={() => onWrite?.(structure)}
                />

                <AppButton
                  variant="outline"
                  size="md"
                  icon={<Heart size={17} />}
                  onClick={() => onRemove?.(structure)}
                  className="!px-2"
                  aria-label={`Retirer ${structure.name} des favoris`}
                />
              </div>
            }
            className="flex-wrap gap-2 py-2.5 sm:flex-nowrap"
          />
        ))
      ) : (
        <p className="py-3 text-center text-sm font-medium text-[#64748B] dark:text-gray-400">
          Aucune structure dans vos favoris.
        </p>
      )}
    </WhiteCard>
  );
}