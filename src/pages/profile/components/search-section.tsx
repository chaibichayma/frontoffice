import { useState } from 'react';
import { Target, CheckCircle2, Check } from 'lucide-react';

import { DetailsCard } from '@/components/common/detailscard';
import { MultiSelectField } from '@/components/common/multiselectfield';
import { TextareaField } from '@/components/common/textareafield';
import { VisibilityControl } from '@/components/common/visibilitycontrol';
import { AppButton } from '@/components/common/appbutton';

import type { VisibilityValue } from '@/components/common/visibilitycontrol';
import type { MultiSelectOption } from '@/components/common/multiselectfield';

import { ColoredText } from '../../../components/common/coloredtext';

interface SearchSectionProps {
  onSave?: (data: SearchFormData) => void;
}

interface SearchFormData {
  objectives: string[];
  countries: string[];
  description: string;
}

const objectiveOptions: MultiSelectOption[] = [
  { label: 'Distributeur', value: 'distributor' },
  { label: 'Fournisseur', value: 'supplier' },
  { label: 'Client', value: 'client' },
  { label: 'Partenaire technique', value: 'technical_partner' },
  { label: 'Financement', value: 'funding' },
  { label: 'Expertise ou conseil', value: 'expertise' },
  { label: 'Export', value: 'export' },
  { label: 'Investissement', value: 'investment' },
];

const countryOptions: MultiSelectOption[] = [
  { value: 'algeria', label: <><span className="fi fi-dz" /> Algérie</> },
  { value: 'egypt', label: <><span className="fi fi-eg" /> Égypte</> },
  { value: 'spain', label: <><span className="fi fi-es" /> Espagne</> },
  { value: 'france', label: <><span className="fi fi-fr" /> France</> },
  { value: 'greece', label: <><span className="fi fi-gr" /> Grèce</> },
  { value: 'italy', label: <><span className="fi fi-it" /> Italie</> },
  { value: 'lebanon', label: <><span className="fi fi-lb" /> Liban</> },
  { value: 'morocco', label: <><span className="fi fi-ma" /> Maroc</> },
  { value: 'tunisia', label: <><span className="fi fi-tn" /> Tunisie</> },
];

export function SearchSection({ onSave }: SearchSectionProps) {
  const [formData, setFormData] = useState<SearchFormData>({
    objectives: ['distributor', 'funding'],
    countries: ['spain', 'italy'],
    description:
      'Des distributeurs en Italie et en Espagne pour notre huile d’olive biologique, et un financement pour une seconde ligne de conditionnement.',
  });

  const [objectivesVisibility, setObjectivesVisibility] =
    useState<VisibilityValue>('members');

  const [countriesVisibility, setCountriesVisibility] =
    useState<VisibilityValue>('members');

  const [descriptionVisibility, setDescriptionVisibility] =
    useState<VisibilityValue>('members');

  const updateField = <K extends keyof SearchFormData>(
    field: K,
    value: SearchFormData[K],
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
      title="Ce que je cherche"
      description="La recherche, les filtres et les suggestions de contacts s’appuient sur ces choix. Aucun score, aucun classement."
      icon={
        <Target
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
      {/* OBJECTIVES */}
      <MultiSelectField
        title="Objectifs"
        titleAction={
          <VisibilityControl
            value={objectivesVisibility}
            onChange={setObjectivesVisibility}
          />
        }
        options={objectiveOptions}
        value={formData.objectives}
        onChange={(values) => updateField('objectives', values)}
        showCount={false}
        showLimit={false}
        optionsClassName="gap-2.5"
        className="gap-3"
        note="Liste fermée gérée par BCD. Elle sert à la recherche, aux filtres et aux suggestions."
      />

      {/* TARGET COUNTRIES */}
      <MultiSelectField
        title="Pays cibles"
        titleAction={
          <VisibilityControl
            value={countriesVisibility}
            onChange={setCountriesVisibility}
          />
        }
        options={countryOptions}
        value={formData.countries}
        onChange={(values) => updateField('countries', values)}
        showCount={false}
        showLimit={false}
        optionsClassName="gap-2.5"
        className="gap-3"
        note="Les pays où vous cherchez des partenaires."
      />

      {/* DESCRIPTION */}
      <TextareaField
        title="En deux lignes"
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
        maxLength={220}
        showCount
        className="min-h-[145px]"
        textareaClassName="min-h-[145px]"
      />
    </DetailsCard>
  );
}