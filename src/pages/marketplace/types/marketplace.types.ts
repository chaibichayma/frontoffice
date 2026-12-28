import { SelectOption } from "../../../components/common/selectfield";


export interface MarketplacePageData {
  title: string;
  description: string;
  totalOffers: number;
  sortOptions: SelectOption[];
}