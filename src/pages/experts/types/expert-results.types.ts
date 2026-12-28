export interface ExpertResult {
  id: string;
  name: string;
  position: string;
  country: string;
  countryFlag: string;
  description: string;
  sectors: string[];
  avatar?: string;
  initials?: string;
  verified: boolean;
  to: string;
}

export interface ExpertResultSectionData {
  experts: ExpertResult[];
  initialVisibleCount: number;
  loadMoreCount: number;
  banner: {
    title: string;
    description: string;
    buttonLabel: string;
    buttonTo: string;
  };
}