import { useState } from 'react';

import {
  Lock,
  Phone,
  UserRound,
  Clock3,
  Mail,
  CheckCircle2,
  Check,
} from 'lucide-react';

import { DetailsCard } from '@/components/common/detailscard';
import { InputField } from '@/components/common/inputfield';
import { SelectField } from '@/components/common/selectfield';
import { AppButton } from '@/components/common/appbutton';

import {
  initialPrivateData,
  civilityOptions,
  ageRangeOptions,
  privateVisibilityLabels,
} from '../data/private.data';

import type {
  PrivateFormData,
  PrivateSectionProps,
} from '../types/private.types';

import { InfoBanner } from '../../../components/common/infobanner';
import { ColoredText } from '../../../components/common/coloredtext';

export function PrivateSection({
  initialData,
  onSave,
}: PrivateSectionProps) {
  const [formData, setFormData] = useState<PrivateFormData>({
    ...initialPrivateData,
    ...initialData,
  });

  const updateField = <K extends keyof PrivateFormData>(
    field: K,
    value: PrivateFormData[K],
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
      title="Informations privées"
      description="Jamais affichées sur votre page."
      icon={
        <Lock
          size={23}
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
      {/* PHONE */}
      <InputField
        id="phone"
        label="Téléphone"
        visibilityLabel={privateVisibilityLabels.phone}
        type="tel"
        value={formData.phone}
        onChange={(event) =>
          updateField('phone', event.target.value)
        }
        icon={<Phone size={20} />}
        placeholder="+216 XX XXX XXX"
        note="Facultatif. Jamais affiché sur votre page ; transmis seulement aux organisateurs des événements où vous vous inscrivez."
      />

      {/* CIVILITY + AGE RANGE */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SelectField
          id="civility"
          label="Civilité"
          visibilityLabel={privateVisibilityLabels.statistics}
          options={civilityOptions}
          value={formData.civility}
          onChange={(event) =>
            updateField('civility', event.target.value)
          }
          icon={<UserRound size={20} />}
        />

        <SelectField
          id="ageRange"
          label="Tranche d'âge"
          visibilityLabel={privateVisibilityLabels.statistics}
          options={ageRangeOptions}
          value={formData.ageRange}
          onChange={(event) =>
            updateField('ageRange', event.target.value)
          }
          icon={<Clock3 size={20} />}
        />
      </div>

      {/* EMAIL INFORMATION */}
      <InfoBanner
        icon={<Mail size={20} />}
        message={
          <>
            Votre email n’est jamais affiché : les membres vous écrivent
            par la messagerie BCD. Email de connexion et mot de passe
            se changent dans{' '}
            <span className="font-semibold text-[#293B70] dark:text-blue-400">
              Sécurité
            </span>.
          </>
        }
      />
    </DetailsCard>
  );
}