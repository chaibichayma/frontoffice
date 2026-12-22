import { StatusBadgeVariant } from "../../../components/common/statusbadge";


export interface FavoriteOpportunity {
  id: string;
  title: string;
  organization: string;
  deadline: string;
  status: string;
  statusVariant: StatusBadgeVariant;
  statusType: 'closing' | 'open' | 'closed';
}

export interface FavoriteOpportunitiesProps {
  opportunities: FavoriteOpportunity[];
  onRemove?: (opportunity: FavoriteOpportunity) => void;
}