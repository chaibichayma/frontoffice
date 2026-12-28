export interface ConsentItem {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

export interface ConsentData {
  title: string;
  description: string;
  items: ConsentItem[];
  manageCookiesLabel: string;
}

export interface ConsentSectionProps {
  data?: ConsentData;
  onConsentChange?: (id: string, enabled: boolean) => void;
  onManageCookies?: () => void;
}