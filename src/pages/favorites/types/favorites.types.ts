import type { LucideIcon } from 'lucide-react';

export interface FavoriteTab {
  value: string;
  label: string;
  count: number;
  icon: LucideIcon;
}

export interface FavoriteCategory {
  value: string;
  label: string;
}

export interface FavoriteStructure {
  id: string;
  name: string;
  country: string;
  category: string;
  flag: string;
  verified?: boolean;
  avatarColor: string;
}

export interface FavoriteStructuresProps {
  structures: FavoriteStructure[];
  onWrite?: (structure: FavoriteStructure) => void;
  onRemove?: (structure: FavoriteStructure) => void;
}