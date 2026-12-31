import { useState } from 'react';
import { Link2, CheckCircle2, Check } from 'lucide-react';

import { DetailsCard } from '@/components/common/detailscard';
import { InputField } from '@/components/common/inputfield';
import { AppButton } from '@/components/common/appbutton';

import {
  initialSocialData,
  socialVisibilityLabel,
} from '../data/social.data';

import type {
  SocialFormData,
  SocialSectionProps,
} from '../types/social.types';

import { ColoredText } from '../../../components/common/coloredtext';

export function SocialSection({
  initialData,
  onSave,
}: SocialSectionProps) {
  const [formData, setFormData] = useState<SocialFormData>({
    ...initialSocialData,
    ...initialData,
  });

  const updateField = (
    field: keyof SocialFormData,
    value: string,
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
      title="Réseaux sociaux"
      description="Un lien par réseau, visible des membres connectés."
      icon={
        <Link2
          size={24}
          className="text-[#293B70] dark:text-white"
        />
      }
      padding="md"
      contentClassName="-mt-8 flex flex-col gap-4"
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
      {/* FACEBOOK */}
      <InputField
        id="facebook"
        label="Facebook"
        visibilityLabel={socialVisibilityLabel}
        type="url"
        value={formData.facebook}
        onChange={(event) =>
          updateField('facebook', event.target.value)
        }
        icon={<Link2 size={20} />}
        placeholder="https://www.facebook.com/..."
      />

      {/* LINKEDIN */}
      <InputField
        id="linkedin"
        label="LinkedIn"
        visibilityLabel={socialVisibilityLabel}
        type="url"
        value={formData.linkedin}
        onChange={(event) =>
          updateField('linkedin', event.target.value)
        }
        icon={<Link2 size={20} />}
        placeholder="https://www.linkedin.com/in/..."
      />

      {/* X */}
      <InputField
        id="x"
        label="X"
        visibilityLabel={socialVisibilityLabel}
        type="url"
        value={formData.x}
        onChange={(event) =>
          updateField('x', event.target.value)
        }
        icon={<Link2 size={20} />}
        placeholder="https://x.com/..."
      />
    </DetailsCard>
  );
}