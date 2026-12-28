import type { LucideIcon } from 'lucide-react';

export interface AppointmentPreferenceOption {
  value: string;
  label: string;
  icon: LucideIcon;
}

export interface AppointmentPreferenceData {
  title: string;
  options: AppointmentPreferenceOption[];
  defaultValue: string;
  infoMessage: string;
}