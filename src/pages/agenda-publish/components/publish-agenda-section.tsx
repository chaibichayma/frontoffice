import { useState, type FormEvent } from 'react';

import {
  CalendarDays,
  Globe,
  ImagePlus,
  Layers3,
  Leaf,
  Link,
  MapPin,
  Eye,
  Send,
  Tag,
} from 'lucide-react';

import { PageHeader } from '../../../components/common/pageheader';
import { DetailsCard } from '../../../components/common/detailscard';
import { OrganizationSelector } from '../../../components/common/organizationselector';
import { ImageUploadField } from '../../../components/common/imageuploadfield';
import { InputField } from '../../../components/common/inputfield';
import { SelectField } from '../../../components/common/selectfield';
import { TextareaField } from '../../../components/common/textareafield';
import { DateField } from '../../../components/common/datefield';
import { MultiSelectField } from '../../../components/common/multiselectfield';
import { InfoBanner } from '../../../components/common/infobanner';
import { StatusBadge } from '../../../components/common/statusbadge';
import { AppButton } from '../../../components/common/appbutton';

import {
  initialPublishAgendaData,
  publishAgendaData,
} from '../data/publish-agenda.data';

import type {
  PublishAgendaFormData,
  PublishAgendaSectionProps,
} from '../types/publish-agenda.types';

export function PublishAgendaSection({
  onSubmit,
  onPreview,
}: PublishAgendaSectionProps) {
  const [formData, setFormData] = useState<PublishAgendaFormData>(
    initialPublishAgendaData,
  );

  const updateField = <K extends keyof PublishAgendaFormData>(
    field: K,
    value: PublishAgendaFormData[K],
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(formData);
  };

  const handlePreview = () => {
    onPreview?.(formData);
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* PAGE HEADER */}

      {/* EVENT FORM */}
      <form onSubmit={handleSubmit}>
        <DetailsCard
          title={publishAgendaData.formTitle}
          icon={<CalendarDays size={23} />}
          className="overflow-hidden"
          contentClassName="space-y-7"
          footerClassName="flex flex-col gap-4 border-t border-[#E1E6F0] bg-[#F8FAFD] px-5 py-5 dark:border-gray-700 dark:bg-gray-800/60 sm:px-7"
          footer={
            <>
              <InfoBanner
                icon={<Globe size={18} />}
                message={publishAgendaData.reviewMessage}
                className="text-base sm:text-lg"
              />

              <div className="flex flex-wrap items-center gap-3">
                <AppButton
                  label="Aperçu"
                  variant="outline"
                  icon={<Eye size={19} />}
                  type="button"
                  onClick={handlePreview}
                />

                <AppButton
                  label="Soumettre à la validation"
                  variant="primary"
                  icon={<Send size={19} />}
                  type="submit"
                />
              </div>
            </>
          }
        >

          {/* BANNER */}
          <div className="space-y-2">
            <ImageUploadField
              label="Bannière *"
              description="Photo sans texte, tout en haut de la fiche et sur la carte du catalogue. 1 920 × 720 px au moins (format 8:3)."
              optional={false}
              maxSizeMB={8}
              onFileChange={(file) => updateField('banner', file)}
              className="sm:flex-col sm:items-stretch"
            />
            <StatusBadge variant="warning" size="sm">
              Image obligatoire
            </StatusBadge>
          </div>

          {/* POSTER */}
          <ImageUploadField
            label="Photo au-dessus de la description"
            description="Affichée sur la fiche seulement, à la largeur de la description ; hauteur libre. Elle peut contenir du texte."
            optional
            maxSizeMB={5}
            onFileChange={(file) => updateField('poster', file)}
          />
                    {/* ORGANIZATION */}
          <OrganizationSelector
            name={publishAgendaData.organizationName}
            description={publishAgendaData.organizationDescription}
            icon={<Leaf size={25} />}
          />

          {/* TITLE */}
          <InputField
            id="event-title"
            label="Titre"
            required
            value={formData.title}
            onChange={(event) => updateField('title', event.target.value)}
            placeholder="Titre de votre événement"
            icon={<Tag size={21} />}
          />

          {/* EVENT TYPE */}
          <SelectField
            id="event-type"
            label="Type d’événement"
            required
            value={formData.eventType}
            onChange={(event) => updateField('eventType', event.target.value)}
            options={publishAgendaData.eventTypes}
            icon={<Layers3 size={21} />}
            note="Liste gérée par l’équipe BCD ; sert au filtre de l’Agenda."
          />

          {/* DESCRIPTION */}
          <TextareaField
            id="event-description"
            title="Description"
            required
            value={formData.description}
            onChange={(event) =>
              updateField('description', event.target.value)
            }
            maxLength={3000}
            showCount
            placeholder="Présentez votre événement..."
          />

          {/* DATES */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <DateField
              id="event-start-date"
              label="Début"
              required
              value={formData.startDate}
              onChange={(event) =>
                updateField('startDate', event.target.value)
              }
            />

            <DateField
              id="event-end-date"
              label="Fin"
              required
              min={formData.startDate}
              value={formData.endDate}
              onChange={(event) =>
                updateField('endDate', event.target.value)
              }
            />
          </div>

          {/* ONLINE EVENT */}
          <label className="flex cursor-pointer items-start gap-3 text-base sm:text-lg font-semibold text-[#52617D] dark:text-gray-300">
            <input
              type="checkbox"
              checked={formData.isOnline}
              onChange={(event) =>
                updateField('isOnline', event.target.checked)
              }
              className="mt-1 size-5 shrink-0 accent-[#29346F]"
            />
            <span>
              <strong className="text-[#344054] dark:text-white">
                Événement en ligne
              </strong>
              {' '} : le lieu devient facultatif et la fiche affiche
              « En ligne ».
            </span>
          </label>

          {/* LOCATION AND COUNTRY */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <InputField
              id="event-location"
              label="Lieu"
              required={!formData.isOnline}
              disabled={formData.isOnline}
              value={formData.location}
              onChange={(event) =>
                updateField('location', event.target.value)
              }
              placeholder="Adresse ou lieu de l’événement"
              icon={<MapPin size={21} />}
            />

            <SelectField
              id="event-country"
              label="Pays"
              required
              value={formData.country}
              onChange={(event) =>
                updateField('country', event.target.value)
              }
              options={publishAgendaData.countries}
              icon={<Globe size={21} />}
            />
          </div>

          {/* SECTORS */}
          <MultiSelectField
            title="Secteurs"
            required
            options={publishAgendaData.sectors}
            value={formData.sectors}
            onChange={(values) => updateField('sectors', values)}
            maxSelections={3}
            minSelections={1}
            showCount
            showLimit
          />

          {/* EXTERNAL LINK */}
          <InputField
            id="event-external-link"
            label="Lien externe"
            value={formData.externalLink}
            onChange={(event) =>
              updateField('externalLink', event.target.value)
            }
            placeholder="https://"
            icon={<Link size={21} />}
            note="Programme ou inscription chez l’organisateur."
          />
        </DetailsCard>
      </form>
    </div>
  );
}