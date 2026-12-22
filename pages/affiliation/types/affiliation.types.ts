
export interface AffiliationStatus {
  label: string;
  variant: 'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'primary';
}

export interface CurrentAffiliation {
  id: string;
  organizationName: string;
  organizationLogo?: string;
  organizationInitials: string;
  city: string;
  country: string;
  organizationType: string;
  isVerified: boolean;
  status: AffiliationStatus;
  role: string;
  roleDescription: string;
  isAdministrator: boolean;
  administrationLabel: string;
  since: string;
  canLeave: boolean;
}
