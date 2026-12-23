import type { VisibilityValue } from '@/components/common/visibilitycontrol';

export type ActivityVisibility = VisibilityValue | 'public';

export interface ActivityFormData {
  sectors: string[];

  description: string;
  descriptionVisibility: ActivityVisibility;

  shortDescription: string;
  shortDescriptionVisibility: VisibilityValue;

  offers: string[];
  offersVisibility: VisibilityValue;

  seeks: string[];
  seeksVisibility: VisibilityValue;
}

export interface ActivitySectionProps {
  value: ActivityFormData;
  onChange: (value: ActivityFormData) => void;
  onSave: () => void;
  isSaving?: boolean;
  savedLabel?: string;
}