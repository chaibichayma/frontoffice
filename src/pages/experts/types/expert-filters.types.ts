export interface ExpertFilterOption {
  label: string;
  value: string;
  count?: number;
}

export interface ExpertFiltersData {
  title: string;
  searchPlaceholder: string;

  domains: ExpertFilterOption[];
  countries: ExpertFilterOption[];
  sectors: ExpertFilterOption[];
  languages: ExpertFilterOption[];
  targetCountries: ExpertFilterOption[];
  objectives: ExpertFilterOption[];

  verification: {
    label: string;
    count: number;
  };

  countryPlaceholder: string;
  sectorPlaceholder: string;
  targetCountryPlaceholder: string;
}

export interface ExpertFiltersValues {
  keyword: string;
  domains: string[];
  country: string;
  sector: string;
  languages: string[];
  targetCountry: string;
  objectives: string[];
  verifiedOnly: boolean;
}

export interface ExpertFiltersProps {
  data: ExpertFiltersData;
  values: ExpertFiltersValues;
  onChange: (values: ExpertFiltersValues) => void;
  className?: string;
}