export type EventRequestStatus =
  | 'pending'
  | 'closed'
  | 'accepted';

export interface EventRequest {
  id: number;
  title: string;
  date: string;
  status: EventRequestStatus;
  statusLabel: string;
}

export interface MyEventRequestsData {
  title: string;
  requests: EventRequest[];
}