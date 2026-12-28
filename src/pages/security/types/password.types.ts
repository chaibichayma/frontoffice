export interface PasswordRequirement {
  id: string;
  label: string;
}

export interface PasswordData {
  title: string;
  modifiedDate: string;
  currentPasswordLabel: string;
  newPasswordLabel: string;
  showLabel: string;
  hideLabel: string;
  strengthLabel: string;
  requirements: PasswordRequirement[];
  buttonLabel: string;
}

export interface PasswordSectionProps {
  data?: PasswordData;
  onSubmit?: (values: {
    currentPassword: string;
    newPassword: string;
  }) => void;
}