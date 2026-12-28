
export type NetworkingEventFormat = 'in-person' | 'online' | 'hybrid';

export type NetworkingEventDateFilter =
  | 'this-month'
  | 'next-3-months'
  | 'all-dates';

export interface NetworkingEventFilterOption {
  label: string;
  value: string;
}

export interface NetworkingEventFormatOption {
  label: string;
  value: NetworkingEventFormat;
  count: number;
}

export interface NetworkingEventsFiltersData {
  formatOptions: NetworkingEventFormatOption[];
  countries: NetworkingEventFilterOption[];
  sectors: NetworkingEventFilterOption[];
}

export interface NetworkingEventsFilterValues {
  formats: NetworkingEventFormat[];
  country: string;
  sector: string;
  date: NetworkingEventDateFilter;
}
