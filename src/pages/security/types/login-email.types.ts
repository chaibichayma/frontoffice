export interface LoginEmailData {
  title: string;
  email: string;
  description: string;
  info: string;
  buttonLabel: string;
}

export interface LoginEmailSectionProps {
  data?: LoginEmailData;
  onChangeEmail?: () => void;
}