
export type NotificationType = 'affiliation' | 'appointment' | 'profile';

export interface NotificationItem {
  id: number;
  type: NotificationType;
  before: string;
  highlight: string;
  after?: string;
  date: string;
}
