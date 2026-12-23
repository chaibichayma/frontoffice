import type { VisibilityValue } from '@/components/common/visibilitycontrol';

export interface ContactField {
  value: string;
  visibility: VisibilityValue;
}

export interface ContactFormData {
  website: ContactField;
  email: ContactField;
  phone: ContactField;
  address: ContactField;

  registrationNumber: string;

  brochureName: string;
  brochureDescription: string;
  brochureFile: File | null;

  facebook: string;
  linkedin: string;
  x: string;
}

export interface ContactSectionProps {
  value: ContactFormData;
  onChange: (value: ContactFormData) => void;
  onSave: () => void;
  isSaving?: boolean;
  savedLabel?: string;
}