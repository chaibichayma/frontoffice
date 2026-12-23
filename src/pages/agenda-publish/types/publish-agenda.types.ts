export interface PublishAgendaFormData {
  banner: File | null;
  poster: File | null;
  title: string;
  eventType: string;
  description: string;
  startDate: string;
  endDate: string;
  isOnline: boolean;
  location: string;
  country: string;
  sectors: string[];
  externalLink: string;
}

export interface PublishAgendaSectionProps {
  onSubmit?: (data: PublishAgendaFormData) => void;
  onPreview?: (data: PublishAgendaFormData) => void;
}

export interface PublishAgendaData {
  title: string;
  description: string;
  organizationName: string;
  organizationDescription: string;
  formTitle: string;
  reviewMessage: string;
  eventTypes: { label: string; value: string }[];
  countries: { label: string; value: string }[];
  sectors: { label: string; value: string }[];
}