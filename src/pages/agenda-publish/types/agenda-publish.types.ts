export interface AgendaPublishData {
  title: string;
  description: string;
  noteTitle: string;
  noteDescription: string;
  actionLabel: string;
}

export interface AgendaPublishSectionProps {
  data?: AgendaPublishData;
  onRequestB2B?: () => void;
}