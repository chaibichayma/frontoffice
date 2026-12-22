import { StatusBadgeVariant } from "../../../components/common/statusbadge";


export interface FavoriteEvent {
  id: string;
  title: string;
  category: string;
  date: string;
  mode: string;
  status: string;
  statusVariant: StatusBadgeVariant;
}

export interface FavoriteEventsProps {
  events: FavoriteEvent[];
  onRemove?: (event: FavoriteEvent) => void;
}