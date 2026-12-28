export interface StructureFilterOption {
  label: string;
  value: string;
  count: number;
}

export interface StructureFiltersValues {
  keyword: string;
  types: string[];
  subTypes: string[];
  country: string;
  sectors: string[];
  size: string;
  verifiedOnly: boolean;
}

export interface StructureFiltersData {
  types: StructureFilterOption[];
  subTypes: StructureFilterOption[];
  countries: { label: string; value: string }[];
  sectors: StructureFilterOption[];
  sizes: { label: string; value: string }[];
  verifiedCount: number;
  initialVisibleSubTypes: number;
  initialVisibleSectors: number;
}