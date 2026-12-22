
export interface SocialFormData {
  facebook: string;
  linkedin: string;
  x: string;
}

export interface SocialSectionProps {
  initialData?: Partial<SocialFormData>;
  onSave?: (data: SocialFormData) => void;
}
