import {
  Building2,
  CalendarDays,
  CheckCircle2,
  Globe,
  Layers3,
  MapPin,
  UsersRound,
} from 'lucide-react';

import { IdentitySectionProps } from '../types/public-profile.types';
import {
  countryOptions,
  organizationSizeOptions,
  organizationSubtypeOptions,
  organizationTypeOptions,
} from '../data/public-profile.data';

import { DetailsCard } from '../../../components/common/detailscard';
import { ColoredText } from '../../../components/common/coloredtext';
import { AppButton } from '../../../components/common/appbutton';
import { ImageUploadField } from '../../../components/common/imageuploadfield';
import { InputField } from '../../../components/common/inputfield';
import { SelectField } from '../../../components/common/selectfield';
import { VisibilityControl } from '../../../components/common/visibilitycontrol';

import type { VisibilityValue } from '../../../components/common/visibilitycontrol';

interface VisibilityPickerProps {
  value: VisibilityValue;
  onChange: (value: VisibilityValue) => void;
}

function VisibilityPicker({ value, onChange }: VisibilityPickerProps) {
  return (
    <VisibilityControl
      value={value}
      onChange={onChange}
      className="w-fit"
    />
  );
}

export function IdentitySection({
  value,
  onChange,
  onSave,
  isSaving = false,
  savedLabel = 'Enregistré',
}: IdentitySectionProps) {
  const updateField = <K extends keyof typeof value>(
    field: K,
    fieldValue: (typeof value)[K],
  ) => {
    onChange({
      ...value,
      [field]: fieldValue,
    });
  };

  return (
    <DetailsCard
      title="Identité"
      description="Ce qui apparaît en tête de la fiche et sur la carte du catalogue."
      icon={
        <Building2
          size={25}
          className="shrink-0 text-[#293B70] dark:text-white"
        />
      }
      padding="lg"
      className="w-full"
      headerClassName="!pb-5"
      contentClassName="!pt-0"
      footerClassName="!px-5 sm:!px-7 !py-4"
      footer={
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <ColoredText
            variant="success"
            size="md"
            icon={<CheckCircle2 size={20} />}
          >
            {savedLabel}
          </ColoredText>

          <AppButton
            variant="primary"
            size="lg"
            icon={<CheckCircle2 size={20} />}
            onClick={onSave}
            disabled={isSaving}
            className="w-full sm:w-auto"
          >
            {isSaving ? 'Enregistrement...' : 'Enregistrer cette section'}
          </AppButton>
        </div>
      }
    >
      <div className="space-y-7">
        {/* LOGO */}
        <ImageUploadField
          label="Logo de la structure"
          description="JPG, PNG ou WebP, 5 Mo au plus. Vous la recadrez en carré ici ; la plateforme l’optimise automatiquement."
          optional
          onFileChange={(file) => updateField('logo', file)}
        />

        {/* DÉNOMINATION */}
        <InputField
          id="identity-denomination"
          label="Dénomination"
          required
          value={value.denomination}
          onChange={(event) =>
            updateField('denomination', event.target.value)
          }
          icon={<Building2 size={20} />}
          visibilityLabel="Toujours public"
          placeholder="Nom de la structure"
        />

        {/* TYPE + SOUS-TYPE */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <SelectField
            id="identity-type"
            label="Type"
            value={value.type}
            onChange={(event) => updateField('type', event.target.value)}
            options={organizationTypeOptions}
            icon={<Layers3 size={21} />}
            visibilityLabel="Toujours public"
          />

          <SelectField
            id="identity-subtype"
            label="Sous-type"
            value={value.subtype}
            onChange={(event) => updateField('subtype', event.target.value)}
            options={organizationSubtypeOptions}
            icon={<Layers3 size={21} />}
            visibilityLabel="Toujours public"
          />
        </div>

        {/* TAILLE + ANNÉE DE CRÉATION */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <label className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
                Taille
              </label>

              <VisibilityPicker
                value={value.sizeVisibility}
                onChange={(visibility) =>
                  updateField('sizeVisibility', visibility)
                }
              />
            </div>

            <SelectField
              id="identity-size"
              value={value.size}
              onChange={(event) => updateField('size', event.target.value)}
              options={organizationSizeOptions}
              icon={<UsersRound size={21} />}
              placeholder="Sélectionner la taille"
            />
          </div>

          <InputField
            id="identity-creation-year"
            label="Année de création"
            value={value.creationYear}
            onChange={(event) =>
              updateField('creationYear', event.target.value)
            }
            icon={<CalendarDays size={21} />}
            visibilityLabel="Public"
            placeholder="Ex. : 2014"
            inputMode="numeric"
          />
        </div>

        {/* PAYS + VILLE */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <SelectField
            id="identity-country"
            label="Pays"
            value={value.country}
            onChange={(event) => updateField('country', event.target.value)}
            options={countryOptions}
            icon={<Globe size={21} />}
            visibilityLabel="Toujours public"
          />

          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <label
                htmlFor="identity-city"
                className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200"
              >
                Ville
              </label>

              <VisibilityPicker
                value={value.cityVisibility}
                onChange={(visibility) =>
                  updateField('cityVisibility', visibility)
                }
              />
            </div>

            <InputField
              id="identity-city"
              value={value.city}
              onChange={(event) => updateField('city', event.target.value)}
              icon={<MapPin size={21} />}
              placeholder="Nom de la ville"
            />
          </div>
        </div>
      </div>
    </DetailsCard>
  );
}