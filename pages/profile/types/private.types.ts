
export interface PrivateFormData {
  phone: string;
  civility: string;
  ageRange: string;
}

export interface PrivateSectionProps {
  initialData?: Partial<PrivateFormData>;
  onSave?: (data: PrivateFormData) => void;
}
