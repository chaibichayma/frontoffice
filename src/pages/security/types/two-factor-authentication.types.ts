export interface TwoFactorAuthenticationData {
  title: string;
  enabledTitle: string;
  disabledTitle: string;
  description: string;
  applicationTitle: string;
  applicationDescription: string;
  actionLabel: string;
}

export interface TwoFactorAuthenticationSectionProps {
  data?: TwoFactorAuthenticationData;
  defaultEnabled?: boolean;
  onToggle?: (enabled: boolean) => void;
  onActivate?: () => void;
}