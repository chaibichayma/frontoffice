export interface AvailabilityOption {
  label: string;
  value: string;
}

export interface AvailabilityData {
  title: string;
  description: string;
  options: AvailabilityOption[];
  defaultSelected: string[];
  footerMessage: string;
  saveLabel: string;
}