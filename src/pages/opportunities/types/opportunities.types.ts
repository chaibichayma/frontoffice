import type { SelectOption } from '../../../components/common/selectfield';

export interface OpportunitiesPageData {
  title: string;
  description: string;
  totalOpportunities: number;
  sortOptions: SelectOption[];
}