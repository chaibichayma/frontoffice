

import { CategoryTabs } from '../../../components/common/categorytabs';
import { favoriteTabs } from '../data/favorites.data';

interface FavoritesCategoriesProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function FavoritesCategories({
  value,
  onChange,
  className,
}: FavoritesCategoriesProps) {
  return (
    <CategoryTabs
      items={favoriteTabs}
      value={value}
      onChange={onChange}
      className={className}
    />
  );
}