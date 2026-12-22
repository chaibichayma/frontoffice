
import { useState } from 'react';
import { Languages, CheckCircle2, Check } from 'lucide-react';

import { DetailsCard } from '@/components/common/detailscard';
import { SelectField } from '@/components/common/selectfield';
import { AppButton } from '@/components/common/appbutton';

import {
  initialLanguagesData,
  languageOptions,
  contentLanguageOptions,
  languageNotes,
} from '../data/languages.data';

import type {
  LanguagesFormData,
  LanguagesSectionProps,
} from '../types/languages.types';
import { ColoredText } from '../../../components/common/coloredtext';

export function LanguagesSection({
  initialData,
  onSave,
}: LanguagesSectionProps) {
  const [formData, setFormData] = useState<LanguagesFormData>({
    ...initialLanguagesData,
    ...initialData,
  });

  const updateField = <K extends keyof LanguagesFormData>(
    field: K,
    value: LanguagesFormData[K],
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    onSave?.(formData);
  };

  return (
    <DetailsCard
      title="Langues"
      description="Langue de l’interface et de vos contenus."
      icon={
        <Languages
          size={23}
          className="text-[#293B70] dark:text-white"
        />
      }
      padding="md"
      contentClassName="grid grid-cols-1 gap-5 sm:grid-cols-2"
      footer={
        <ColoredText
  variant="success"
  icon={<CheckCircle2 size={19} />}
  size="md"
  textClassName="font-medium"
  text="Enregistré le 28 octobre"
/>
      }
      footerAction={
        <AppButton
          variant="primary"
          size="lg"
          label="Enregistrer cette section"
          icon={<Check size={19} />}
          onClick={handleSave}
        />
      }
    >
      {/* INTERFACE LANGUAGE */}
      <SelectField
        id="interfaceLanguage"
        label="Langue de l’interface"
        options={languageOptions}
        value={formData.interfaceLanguage}
        onChange={(event) =>
          updateField('interfaceLanguage', event.target.value)
        }
        icon={<Languages size={20} />}
        note={languageNotes.interface}
      />

      {/* CONTENT LANGUAGE */}
      <SelectField
        id="contentLanguage"
        label="Langue de vos contenus"
        options={contentLanguageOptions}
        value={formData.contentLanguage}
        onChange={(event) =>
          updateField('contentLanguage', event.target.value)
        }
        icon={<Languages size={20} />}
        placeholder="Sélectionner une langue"
        note={languageNotes.content}
      />
    </DetailsCard>
  );
}
