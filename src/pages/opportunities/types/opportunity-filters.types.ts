import { RadioFilterOption } from '../../../components/common/radio-filter-field';
import type { SelectOption } from '../../../components/common/selectfield';

export interface OpportunityCheckboxOption {
  label: string;
  value: string;
  count: number;
}

export interface OpportunityFiltersData {
  typeOptions: OpportunityCheckboxOption[];
  countryOptions: SelectOption[];
  sectorOptions: SelectOption[];
  closingDateOptions: RadioFilterOption[];
  publicationDateOptions: RadioFilterOption[];
  searchPlaceholder: string;
  countryPlaceholder: string;
  sectorPlaceholder: string;
}

export interface OpportunityFiltersValues {
  keyword: string;
  types: string[];
  country: string;
  sector: string;
  closingDate: string;
  showClosed: boolean;
  publicationDate: string;
}

export interface OpportunityFiltersProps {
  data: OpportunityFiltersData;
  values: OpportunityFiltersValues;
  onChange: (values: OpportunityFiltersValues) => void;
  className?: string;
}