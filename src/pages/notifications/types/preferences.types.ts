import type { ReactNode } from 'react';

export interface PreferenceOption {
  label: string;
  value: string;
}

export interface PreferenceSelectConfig {
  id: string;
  label: string;
  icon: ReactNode;
  options: PreferenceOption[];
  defaultValue: string;
}

export interface PreferenceToggleConfig {
  id: string;
  title: string;
  description: string;
  defaultChecked: boolean;
}

export interface NotificationPreferencesData {
  emailNotifications: PreferenceToggleConfig;
  newsletter: PreferenceToggleConfig;
  selectPreferences: PreferenceSelectConfig[];
  infoMessage: ReactNode;
}