import {
  CheckCircle2,
  Layers3,
} from 'lucide-react';

import { DetailsCard } from '@/components/common/detailscard';
import { ColoredText } from '@/components/common/coloredtext';
import { AppButton } from '@/components/common/appbutton';
import { MultiSelectField } from '@/components/common/multiselectfield';
import { TextareaField } from '@/components/common/textareafield';
import { TagInputField } from '@/components/common/taginputfield';
import { VisibilityControl } from '@/components/common/visibilitycontrol';

import { activitySectorOptions } from '../data/activity.data';

import type {
  ActivitySectionProps,
  ActivityFormData,
} from '../types/activity.types';

export function ActivitySection({
  value,
  onChange,
  onSave,
  isSaving = false,
  savedLabel = 'Modifications non enregistrées',
}: ActivitySectionProps) {
  const updateField = <K extends keyof ActivityFormData>(
    field: K,
    fieldValue: ActivityFormData[K],
  ) => {
    onChange({
      ...value,
      [field]: fieldValue,
    });
  };

  return (
    <DetailsCard
      title="Activité"
      description="Ce qui fait trouver la structure par les bons partenaires."
      icon={
        <Layers3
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
            variant="warning"
            size="md"
            icon={<span className="text-xl">●</span>}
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
      <div className="space-y-8">

        {/* SECTEURS D'ACTIVITÉ */}
        <MultiSelectField
          title="Secteurs d’activité"
          options={activitySectorOptions}
          value={value.sectors}
          onChange={(sectors) => updateField('sectors', sectors)}
          maxSelections={4}
          showCount={false}
          showLimit={false}
          note="Le premier secteur sélectionné est le secteur principal. Quatre secteurs apparaissent sur la carte du catalogue."
        />

        {/* DESCRIPTION */}
        <TextareaField
          id="activity-description"
          title="Description"
          value={value.description}
          onChange={(event) =>
            updateField('description', event.target.value)
          }
          maxLength={2000}
          showCount
          titleAction={
            <span className="flex items-center gap-2 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
              <span className="text-lg">◎</span>
              Toujours public
            </span>
          }
          textareaClassName="min-h-[145px]"
          placeholder="Présentez votre structure, son activité et ses particularités..."
        />

        {/* DESCRIPTION COURTE */}
        <TextareaField
          id="activity-short-description"
          title="Description courte"
          value={value.shortDescription}
          onChange={(event) =>
            updateField('shortDescription', event.target.value)
          }
          maxLength={150}
          showCount
          titleAction={
            <VisibilityControl
              value={value.shortDescriptionVisibility}
              onChange={(visibility) =>
                updateField('shortDescriptionVisibility', visibility)
              }
            />
          }
          textareaClassName="min-h-[120px]"
          placeholder="Une présentation courte de votre structure..."
        />

        {/* CE QUE NOUS PROPOSONS */}
        <TagInputField
          label="Ce que nous proposons"
          value={value.offers}
          onChange={(offers) => updateField('offers', offers)}
          visibility={value.offersVisibility}
          onVisibilityChange={(visibility) =>
            updateField('offersVisibility', visibility)
          }
          placeholder="Ajouter..."
          helperText="Tapez puis appuyez sur Entrée. Cliquez sur × pour retirer."
        />

        {/* CE QUE NOUS RECHERCHONS */}
        <TagInputField
          label="Ce que nous recherchons"
          value={value.seeks}
          onChange={(seeks) => updateField('seeks', seeks)}
          visibility={value.seeksVisibility}
          onVisibilityChange={(visibility) =>
            updateField('seeksVisibility', visibility)
          }
          placeholder="Ajouter..."
          helperText="Tapez puis appuyez sur Entrée. Cliquez sur × pour retirer."
        />

      </div>
    </DetailsCard>
  );
}