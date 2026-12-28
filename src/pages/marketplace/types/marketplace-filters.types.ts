import type { SelectOption } from '../../../components/common/selectfield';

export interface MarketplaceTypeOption {
  label: string;
  value: string;
  count: number;
}

export interface MarketplaceFiltersData {
  title: string;
  keywordLabel: string;
  keywordPlaceholder: string;
  typeLabel: string;
  countryLabel: string;
  countryPlaceholder: string;
  sectorLabel: string;
  sectorPlaceholder: string;
  typeOptions: MarketplaceTypeOption[];
  countries: SelectOption[];
  sectors: SelectOption[];
}

export interface MarketplaceFilterValues {
  keyword: string;
  types: string[];
  country: string;
  sector: string;
}

