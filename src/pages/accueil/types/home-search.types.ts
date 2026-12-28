import { SelectOption } from "../../../components/common/selectfield";


export interface HomeSearchFiltersData {
  types: SelectOption[];
  countries: SelectOption[];
  sectors: SelectOption[];
}

export interface HomeSearchFiltersValues {
  query: string;
  type: string;
  country: string;
  sector: string;
}
