import { useState } from 'react';
import {
  UserRound,
  Globe,
  BriefcaseBusiness,
  Check,
  CircleAlert,
} from 'lucide-react';

import { DetailsCard } from '@/components/common/detailscard';
import { ImageUploadField } from '@/components/common/imageuploadfield';
import { InputField } from '@/components/common/inputfield';
import { SelectField } from '@/components/common/selectfield';
import { TextareaField } from '@/components/common/textareafield';
import { MultiSelectField } from '@/components/common/multiselectfield';
import { AppButton } from '@/components/common/appbutton';

import {
  identityInitialData,
  countryOptions,
  languageOptions,
  sectorOptions,
} from '../data/identity.data';

import type {
  IdentityFormData,
  IdentitySectionProps,
  ProfileVisibility,
} from '../types/identity.types';

import { VisibilityControl } from '../../../components/common/visibilitycontrol';
import { ColoredText } from '../../../components/common/coloredtext';

export function IdentitySection({
  initialData,
  onSave,
}: IdentitySectionProps) {
  const [formData, setFormData] = useState<IdentityFormData>({
    ...identityInitialData,
    ...initialData,
  });

  const [photo, setPhoto] = useState<File | null>(
    initialData?.photo ?? null,
  );

  const [descriptionVisibility, setDescriptionVisibility] =
    useState<ProfileVisibility>('members');

  const [languagesVisibility, setLanguagesVisibility] =
    useState<ProfileVisibility>('members');

  const [sectorsVisibility, setSectorsVisibility] =
    useState<ProfileVisibility>('members');

  const [isDirty, setIsDirty] = useState(false);

  const updateField = <K extends keyof IdentityFormData>(
    field: K,
    value: IdentityFormData[K],
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setIsDirty(true);
  };

  const handlePhotoChange = (file: File | null) => {
    setPhoto(file);
    updateField('photo', file);
  };

  const handleSave = () => {
    const dataToSave = {
      ...formData,
      photo,
    };

    onSave?.(dataToSave);
    setIsDirty(false);
  };

  return (
    <DetailsCard
      title="Identité"
      description="Ce qui vous présente aux autres membres."
      icon={
        <UserRound
          size={23}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      padding="md"
      contentClassName="-mt-8 flex flex-col gap-4"
      footer={
        <ColoredText
          variant={isDirty ? 'warning' : 'success'}
          icon={<CircleAlert size={19} />}
          text={
            isDirty
              ? 'Modifications non enregistrées'
              : 'Toutes les modifications sont enregistrées'
          }
        />
      }
      footerAction={
        <AppButton
          variant="primary"
          size="lg"
          label="Enregistrer cette section"
          icon={<Check size={19} />}
          onClick={handleSave}
          disabled={!isDirty}
          className="w-full sm:w-auto"
        />
      }
      footerClassName="bg-[#F8FAFC] dark:bg-[#182230]"
    >
      {/* PHOTO */}
      <ImageUploadField
        label="Votre photo"
        description="JPG, PNG ou WebP, 5 Mo au plus. Vous la recadrez en carré ici ; la plateforme l’optimise automatiquement."
        optional
        maxSizeMB={5}
        onFileChange={handlePhotoChange}
      />

      {/* FIRST NAME + LAST NAME */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InputField
          id="firstName"
          label="Prénom"
          visibilityLabel="Membres connectés"
          required
          value={formData.firstName}
          onChange={(event) =>
            updateField('firstName', event.target.value)
          }
          icon={<UserRound size={19} />}
        />

        <InputField
          id="lastName"
          label="Nom"
          visibilityLabel="Membres connectés"
          required
          value={formData.lastName}
          onChange={(event) =>
            updateField('lastName', event.target.value)
          }
          icon={<UserRound size={19} />}
        />
      </div>

      {/* POSITION */}
      <InputField
        id="position"
        label="Poste occupé"
        visibilityLabel="Membres connectés"
        value={formData.position}
        onChange={(event) =>
          updateField('position', event.target.value)
        }
        icon={<BriefcaseBusiness size={19} />}
      />

      {/* COUNTRY */}
      <SelectField
        id="country"
        label="Pays de résidence"
        visibilityLabel="Membres connectés"
        value={formData.country}
        onChange={(event) =>
          updateField('country', event.target.value)
        }
        options={countryOptions}
        icon={<Globe size={19} />}
        placeholder="Sélectionner votre pays"
      />

      {/* DESCRIPTION */}
      <TextareaField
        id="description"
        title="Description"
        titleAction={
          <VisibilityControl
            value={descriptionVisibility}
            onChange={setDescriptionVisibility}
          />
        }
        value={formData.description}
        onChange={(event) =>
          updateField('description', event.target.value)
        }
        maxLength={600}
        showCount
        placeholder="Présentez-vous aux autres membres..."
        containerClassName="gap-3"
        textareaClassName="min-h-[145px]"
      />

      {/* LANGUAGES */}
      <MultiSelectField
        title="Langues parlées"
        titleAction={
          <VisibilityControl
            value={languagesVisibility}
            onChange={setLanguagesVisibility}
          />
        }
        options={languageOptions}
        value={formData.languages}
        onChange={(values) => updateField('languages', values)}
        showCount={false}
        showLimit={false}
        optionsClassName="gap-2.5"
        className="gap-3"
      />

      <p className="-mt-2 text-sm text-[#64748B] dark:text-gray-400">
        L’anglais manque ? Ajoutez-le : il compte dans la complétion.
      </p>

      {/* SECTORS */}
      <MultiSelectField
        title="Secteurs d’activité"
        titleAction={
          <VisibilityControl
            value={sectorsVisibility}
            onChange={setSectorsVisibility}
          />
        }
        options={sectorOptions}
        value={formData.sectors}
        onChange={(values) => updateField('sectors', values)}
        showCount={false}
        showLimit={false}
        optionsClassName="gap-2.5"
        className="gap-3"
      />
    </DetailsCard>
  );
}