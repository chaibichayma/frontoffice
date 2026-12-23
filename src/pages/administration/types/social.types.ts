import { VisibilityValue } from "../../../components/common/visibilitycontrol";


export interface SocialFormData {
  website: string;
  websiteVisibility: VisibilityValue;
  email: string;
  phone: string;
  address: string;
  addressVisibility: VisibilityValue;
  registrationNumber: string;
  brochureName: string;
  brochureSize: string;
  brochureDate: string;
  facebook: string;
  linkedin: string;
  x: string;
}

export interface SocialSectionProps {
  value: SocialFormData;
  onChange: (value: SocialFormData) => void;
  onSave?: (value: SocialFormData) => void;
}