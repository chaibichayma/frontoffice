export interface FavoriteExpert {
  id: string;
  name: string;
  profession: string;
  country: string;
  avatar?: string;
  avatarColor: string;
}

export interface FavoriteExpertsProps {
  experts: FavoriteExpert[];
  onWrite?: (expert: FavoriteExpert) => void;
  onRemove?: (expert: FavoriteExpert) => void;
}