export interface VerificationData {
  verificationDate: string;
  description: string;
  warning: string;
  organizationName: string;
  badgeDate: string;
}

export interface VerificationSectionProps {
  data?: VerificationData;
}