export interface DiscreetNavigationData {
  title: string;
  enabledTitle: string;
  disabledTitle: string;
  description: string;
}

export interface DiscreetNavigationSectionProps {
  data?: DiscreetNavigationData;
  defaultEnabled?: boolean;
  onToggle?: (enabled: boolean) => void;
}