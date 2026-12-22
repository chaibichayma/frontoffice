
export interface ProfileMissingItem {
  id: string;
  label: string;
  to: string;
}

export interface ProfileCompletionData {
  percentage: number;
  title: string;
  description: string;
  completeProfileUrl: string;
  missingLabel: string;
  missingItems: ProfileMissingItem[];
}


export interface EventStatistic {
  id: string;
  number: number;
  title: string;
}

export interface UpcomingAppointment {
  name: string;
  description: string;
  to: string;
}

export interface UpcomingEventData {
  title: string;
  description: string;
  allEventsUrl: string;

  day: string;
  month: string;
  eventName: string;
  eventDate: string;
  eventLocation: string;

  status: 'confirmed' | 'pending' | 'success' | 'warning';
  statusLabel: string;

  eventSpaceUrl: string;

  statistics: EventStatistic[];
  appointment?: UpcomingAppointment;
}


export interface DashboardMessage {
  id: string;
  name: string;
  message: string;
  time: string;
  avatar?: string;
  initials?: string;
  avatarType?: 'person' | 'company';
  unread?: boolean;
  to: string;
}

export interface MessagesCardData {
  title: string;
  description: string;
  unreadCount: number;
  allMessagesUrl: string;
  messages: DashboardMessage[];
}


