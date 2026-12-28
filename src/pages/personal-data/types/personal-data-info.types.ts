import type { ReactNode } from 'react';

export interface PersonalDataItem {
  id: number;
  title: string;
  description: string;
  icon: ReactNode;
}

export interface PersonalDataInfoData {
  title: string;
  items: PersonalDataItem[];
  privacyPolicyLabel: string;
}

export interface PersonalDataInfoSectionProps {
  data?: PersonalDataInfoData;
  onOpenPrivacyPolicy?: () => void;
}