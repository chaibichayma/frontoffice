
export interface OrganizationStat {
  number: number | string;
  title: string;
}

export interface OrganizationVisitor {
  id: number;
  name: string;
  description: string;
  date: string;
  initials?: string;
  avatarColor?: string;
}

export interface OrganizationOverviewData {
  name: string;
  pendingRequests: number;
  requestNames: string;
  stats: OrganizationStat[];
  visitorsTitle: string;
  visitors: OrganizationVisitor[];
  verified: boolean;
}
