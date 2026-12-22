
export type FavoriteType = 'organization' | 'expert' | 'partner' | 'opportunity';

export interface FavoriteItem {
  id: number;
  type: FavoriteType;
  name: string;
  description: string;
  initials?: string;
  avatar?: string;
  avatarColor?: string;
  badge?: string;
  badgeVariant?: 'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'primary';
}
