import { SelectOption } from "../../../components/common/selectfield";



export interface NetworkingEventsPageData {
  title: string;
  description: string;
  openEventsCount: number;
  sortOptions: SelectOption[];
}


export type NetworkingEventStepIcon =
  | 'ticket'
  | 'search'
  | 'calendar';

export interface NetworkingEventStep {
  id: string;
  title: string;
  description: string;
  icon: NetworkingEventStepIcon;
}



