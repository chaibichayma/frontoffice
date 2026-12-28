export interface ResourceFilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface ResourceFiltersData {
  searchPlaceholder: string;
  typeOptions: ResourceFilterOption[];
  countryOptions: ResourceFilterOption[];
  sectorOptions: ResourceFilterOption[];
  countryPlaceholder: string;
  sectorPlaceholder: string;
}

export interface ResourceFiltersValues {
  keyword: string;
  types: string[];
  country: string;
  sector: string;
}

export interface ResourceFiltersProps {
  data: ResourceFiltersData;
  values: ResourceFiltersValues;
  onChange: (values: ResourceFiltersValues) => void;
  className?: string;
}