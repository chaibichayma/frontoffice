
export interface OrganizerMessage {
  id: number;
  title: string;
  author: string;
  date: string;
  content?: string;
}

export interface OrganizerMessagesData {
  title: string;
  description: string;
  messages: OrganizerMessage[];
}
