
export interface IdentityFormData {
  firstName: string;
  lastName: string;
  position: string;
  country: string;
  description: string;
  languages: string[];
  sectors: string[];
  photo: File | null;
}

export type ProfileVisibility = 'members' | 'private';

export interface IdentitySectionProps {
  initialData?: Partial<IdentityFormData>;
  onSave?: (data: IdentityFormData) => void;
}
