
import { Heart, Package, Sun } from 'lucide-react';

import type { FavoriteProductsProps } from '../types/favorite-product.types';
import { WhiteCard } from '../../../components/common/whitecard';
import { HistoryItem } from '../../../components/common/historysection';
import { AppButton } from '../../../components/common/appbutton';

export function FavoriteProducts({
  products,
  onRemove,
}: FavoriteProductsProps) {
  return (
    <WhiteCard
      title="Favoris"
      icon={<Heart size={21} strokeWidth={1.8} />}
      padding="sm"
      headerClassName="!pb-2"
      contentClassName="!pt-0 divide-y divide-[#E1E6F0] dark:divide-gray-700"
    >
      {products.length > 0 ? (
        products.map((product) => {
          const Icon = product.icon === 'product' ? Package : Sun;

          return (
            <HistoryItem
              key={product.id}
              title={
                <div className="flex min-w-0 flex-col items-start gap-1.5">
                  <span className="rounded-lg bg-[#EAF1FA] px-2.5 py-1 text-xs font-bold text-[#293B70] dark:bg-blue-900/40 dark:text-blue-300">
                    {product.category}
                  </span>

                  <span>{product.name}</span>
                </div>
              }
              description={
                <>
                  {product.organization} · {product.country}
                </>
              }
              avatar={
                <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#DCEAF5] to-[#A9C9E2] text-[#52617D] dark:from-gray-700 dark:to-gray-600 dark:text-white">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="size-full object-cover"
                    />
                  ) : (
                    <Icon size={24} strokeWidth={1.6} />
                  )}
                </div>
              }
              action={
                <AppButton
                  variant="outline"
                  size="md"
                  icon={<Heart size={17} />}
                  onClick={() => onRemove?.(product)}
                  aria-label={`Retirer ${product.name} des favoris`}
                />
              }
              className="flex-wrap gap-2 py-2.5 sm:flex-nowrap"
            />
          );
        })
      ) : (
        <p className="py-3 text-center text-sm font-medium text-[#64748B] dark:text-gray-400">
          Aucun produit ou service dans vos favoris.
        </p>
      )}
    </WhiteCard>
  );
}
