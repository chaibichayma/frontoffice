
export interface MemberMeta {
  label: string;
  value: string;
  icon: 'users' | 'map-pin' | 'languages';
}

export interface MemberProfile {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  position: string;
  organization: string;
  country: string;
  countryFlag: string;
  languages: string[];
  role: string;
  avatar: string;
  editProfilePath: string;
  metadata: MemberMeta[];
  presentation: MemberPresentationData;
  needs: MemberNeedsData;
  sectors: MemberSectorsData;
  socialPrivacy: MemberSocialPrivacySection;

  affiliation: MemberAffiliationData;
}

export interface MemberPresentationData {
  title: string;
  description: string;
}


export interface MemberNeedCountry {
  name: string;
  flag: string;
}

export interface MemberNeedsData {
  title: string;
  description: string;
  objectivesTitle: string;
  objectives: string[];
  countriesTitle: string;
  countries: MemberNeedCountry[];
}


export interface MemberSector {
  name: string;
  isPrimary: boolean;
}

export interface MemberSectorsData {
  title: string;
  sectors: MemberSector[];
}

export interface MemberAffiliationData {
  title: string;
  organization: string;
  city: string;
  country: string;
  countryFlag: string;
  description: string;
  logo: string;
  verified: boolean;
  organizationPath: string;
}

export interface MemberSocialLink {
  platform: string;
  url: string;
  icon: 'linkedin';
}

export interface MemberSocialPrivacyData {
  title: string;
  description: string;
}

export interface MemberSocialPrivacySection {
  socialTitle: string;
  socialLinks: MemberSocialLink[];
  privacy: MemberSocialPrivacyData;
}