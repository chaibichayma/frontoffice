export interface EventRequestFormData {
  eventTitle: string;
  objective: string;
  format: string;
  period: string;
  duration: string;
  countries: string;
  participants: string;
  sectors: string[];
  contactName: string;
  structure: string;
  email: string;
  phone: string;
}

export interface EventRequestFormSectionProps {
  onSubmit?: (data: EventRequestFormData) => void;
}