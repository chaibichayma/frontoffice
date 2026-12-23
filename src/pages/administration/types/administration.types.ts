export type AdministrationTabValue =
  | 'team'
  | 'public-profile'
  | 'verification'
  | 'messaging'
  | 'settings';

export interface AdministrationTab {
  value: AdministrationTabValue;
  label: string;
  count?: number;
}

export interface AdministrationPageProps {
  onOpenPublicProfile?: () => void;
}