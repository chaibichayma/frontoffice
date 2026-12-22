
export interface LanguagesFormData {
  interfaceLanguage: string;
  contentLanguage: string;
}

export interface LanguagesSectionProps {
  initialData?: Partial<LanguagesFormData>;
  onSave?: (data: LanguagesFormData) => void;
}
