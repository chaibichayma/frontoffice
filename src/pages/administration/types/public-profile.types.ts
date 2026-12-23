import type { LucideIcon } from 'lucide-react';

export interface PublicProfileInfo {
  id: string;
  message: string;
  icon: LucideIcon;
}

export interface PublicProfileVisibilityProps {
  items?: PublicProfileInfo[];
}

export type VisibilityLevel = 'public' | 'members' | 'private';

export interface IdentityFormData {
  logo: File | null;
  denomination: string;
  type: string;
  subtype: string;
  size: string;
  sizeVisibility: VisibilityLevel;
  creationYear: string;
  country: string;
  city: string;
  cityVisibility: VisibilityLevel;
}

export interface IdentitySectionProps {
  value: IdentityFormData;
  onChange: (value: IdentityFormData) => void;
  onSave: () => void;
  isSaving?: boolean;
  savedLabel?: string;
}