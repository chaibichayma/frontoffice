
export interface AgendaPageData {
  title: string;
  description: string;
  totalEvents: number;
  sortOptions: {
    label: string;
    value: string;
  }[];
}


export interface AgendaFilterOption {
  label: string;
  value: string;
  count?: number;
}

export interface AgendaPageData {
  title: string;
  description: string;
  totalEvents: number;

  sortOptions: {
    label: string;
    value: string;
  }[];

  eventTypes: AgendaFilterOption[];

  countries: {
    label: string;
    value: string;
  }[];

  sectors: {
    label: string;
    value: string;
  }[];

  dateOptions: {
    label: string;
    value: string;
  }[];
}

