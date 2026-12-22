import { Heart, Package, Sun } from 'lucide-react';


import type { FavoriteProductsProps } from '../types/favorite-product.types';
import { WhiteCard } from '../../../components/common/whitecard';
import { HistoryItem, HistorySection } from '../../../components/common/historysection';
import { AppButton } from '../../../components/common/appbutton';

export function FavoriteProducts({
  products,
  onRemove,
}: FavoriteProductsProps) {
  return (
    <WhiteCard showHeader={false} padding="lg">
      <HistorySection
        title="Favoris"
        divider
        gap="none"
      >
        {products.map((product) => {
          const Icon = product.icon === 'product' ? Package : Sun;

          return (
            <HistoryItem
              key={product.id}
              title={
                <div className="flex min-w-0 flex-col items-start gap-2">
                  <span className="rounded-lg bg-[#EAF1FA] px-3 py-1 text-sm font-bold text-[#293B70] dark:bg-blue-900/40 dark:text-blue-300">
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
                <div className="flex size-[76px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#DCEAF5] to-[#A9C9E2] text-[#52617D] dark:from-gray-700 dark:to-gray-600 dark:text-white">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="size-full object-cover"
                    />
                  ) : (
                    <Icon size={30} strokeWidth={1.6} />
                  )}
                </div>
              }
              action={
                <AppButton
                  variant="outline"
                  size="md"
                  icon={<Heart size={21} />}
                  onClick={() => onRemove?.(product)}
                  className="shrink-0 !px-3"
                  aria-label={`Retirer ${product.name} des favoris`}
                />
              }
              className="flex-wrap sm:flex-nowrap"
            />
          );
        })}
      </HistorySection>

      {products.length === 0 && (
        <p className="py-6 text-center text-lg font-semibold text-[#64748B]">
          Aucun produit ou service dans vos favoris.
        </p>
      )}
    </WhiteCard>
  );
}