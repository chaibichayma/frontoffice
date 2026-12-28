import { FeatureColumnItem } from "../../../components/common/feature-columns";
import { HeroCarouselSlide } from "../../../components/common/hero-carousel";


export interface AccueilPageData {
  slides: HeroCarouselSlide[];
}


export interface ServicesSectionData {
  title: string;
  description: string;
  items: FeatureColumnItem[];
}

export interface RecentStructure {
  id: string;
  name: string;
  position: string;
  country: string;
  countryFlag: string;
  sector: string;
  sectors: string[];
  avatar?: string;
  initials?: string;
  verified?: boolean;
  to: string;
}

export interface RecentStructuresData {
  title: string;
  description: string;
  buttonLabel: string;
  buttonTo: string;
  structures: RecentStructure[];
}


export interface RecentExpert {
  id: string;
  name: string;
  position: string;
  country: string;
  countryFlag: string;
  sector: string;
  sectors: string[];
  avatar?: string;
  initials?: string;
  verified?: boolean;
  to: string;
}

export interface RecentExpertsData {
  title: string;
  description: string;
  buttonLabel: string;
  buttonTo: string;
  experts: RecentExpert[];
}


export interface BenefitItem {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
  accentColor?: 'blue' | 'maroon';
}

export interface BenefitsSectionData {
  title: string;
  description: string;
  items: BenefitItem[];
}

export interface CTAButton {
  id: string;
  label: string;
  to: string;
  variant: 'primary' | 'outline' | 'secondary';
}

export interface CTASectionData {
  title: string;
  description: string;
  buttons: CTAButton[];
}

export interface Opportunity {
  id: string;
  countdown: string;
  closingDate: string;
  category: string;
  categoryVariant: 'info' | 'success' | 'warning' | 'neutral';
  title: string;
  company: string;
  companyIcon: string;
  country: string;
  countryFlag: string;
  to: string;
  urgency?: 'default' | 'warning';
}

export interface OpportunitiesSectionData {
  title: string;
  description: string;
  buttonLabel: string;
  buttonTo: string;
  opportunities: Opportunity[];
}

import type { ReactNode } from 'react';
import type { StatusBadgeVariant } from '../../../components/common/statusbadge';
import type { AppButtonVariant } from '../../../components/common/appbutton';

export interface RecentEventBadge {
  label: string;
  variant: StatusBadgeVariant;
}

export interface RecentEventInformation {
  id: string;
  icon: ReactNode;
  message: ReactNode;
}

export interface RecentEvent {
  id: string;
  image: string;
  imageAlt: string;

  day: string;
  month: string;

  status: RecentEventBadge;
  format: RecentEventBadge;

  title: string;
  information: RecentEventInformation[];

  buttonLabel: string;
  buttonTo: string;
  buttonVariant?: AppButtonVariant;
}

export interface RecentEventsSectionData {
  title: string;
  description: string;
  buttonLabel: string;
  buttonTo: string;
  events: RecentEvent[];
}

export interface LatestNewsItem {
  id: string;
  image: string;
  imageAlt: string;
  day: string;
  month: string;
  title: string;
  description: string;
  dateLabel: string;
  to: string;
}

export interface LatestNewsSectionData {
  title: string;
  description: string;
  buttonLabel: string;
  buttonTo: string;
  news: LatestNewsItem[];
}

export interface AboutBcdSectionData {
  title: string;
  description: string;
  content: string;
  buttonLabel: string;
  buttonTo: string;
}

export interface AboutBcdSectionProps {
  data: AboutBcdSectionData;
  className?: string;
  contentClassName?: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  website?: string;
}

export interface PartnersSectionData {
  title: string;
  description?: string;
  partners: Partner[];
}

export interface PartnersSectionProps {
  data: PartnersSectionData;
  className?: string;
  marqueeClassName?: string;
}