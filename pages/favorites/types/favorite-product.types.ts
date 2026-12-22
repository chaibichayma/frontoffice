export interface FavoriteProduct {
  id: string;
  name: string;
  category: 'Produit' | 'Service';
  organization: string;
  country: string;
  flag: string;
  icon: 'product' | 'service';
  image?: string;
}

export interface FavoriteProductsProps {
  products: FavoriteProduct[];
  onRemove?: (product: FavoriteProduct) => void;
}