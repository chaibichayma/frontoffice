import { useRef } from 'react';

import {
  Phone,
  Globe,
  Mail,
  MapPin,
  FileText,
  Link as LinkIcon,
  Facebook,
  Linkedin,
  CheckCircle2,
  UsersRound,
} from 'lucide-react';

import { DetailsCard } from '@/components/common/detailscard';
import { ColoredText } from '@/components/common/coloredtext';
import { AppButton } from '@/components/common/appbutton';
import { VisibilityControl } from '@/components/common/visibilitycontrol';
import { InputField } from '@/components/common/inputfield';
import { PersonAppointmentRow } from '@/components/common/personappointmentrow';

import type {
  ContactSectionProps,
  ContactFormData,
} from '../types/contact.types';

export function ContactSection({
  value,
  onChange,
  onSave,
  isSaving = false,
  savedLabel = 'Enregistré le 28 octobre',
}: ContactSectionProps) {
  const brochureInputRef = useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof ContactFormData>(
    field: K,
    fieldValue: ContactFormData[K],
  ) => {
    onChange({
      ...value,
      [field]: fieldValue,
    });
  };

  const updateContact = (
    field: 'website' | 'email' | 'phone' | 'address',
    property: 'value' | 'visibility',
    fieldValue: string,
  ) => {
    onChange({
      ...value,
      [field]: {
        ...value[field],
        [property]: fieldValue,
      },
    });
  };

  const handleBrochureChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    updateField('brochureFile', file);
    updateField('brochureName', file.name);
    updateField(
      'brochureDescription',
      `PDF · ${(file.size / (1024 * 1024)).toFixed(2)} Mo · nouveau document`,
    );
  };

  return (
    <DetailsCard
      title="Coordonnées, documents et réseaux sociaux"
      description="Réservés aux membres connectés. Modifier le nom, le pays ou le numéro d’immatriculation suspend le badge « Vérifié » le temps d’un nouveau contrôle."
      icon={
        <Phone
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
      <div className="space-y-8">

        {/* CONTACT DETAILS */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-7 md:grid-cols-2">

          {/* WEBSITE */}
          <div className="min-w-0 space-y-3">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <label className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
                Site web
              </label>

              <VisibilityControl
                value={value.website.visibility}
                onChange={(visibility) =>
                  updateContact('website', 'visibility', visibility)
                }
              />
            </div>

            <InputField
              id="contact-website"
              value={value.website.value}
              onChange={(event) =>
                updateContact('website', 'value', event.target.value)
              }
              icon={<Globe size={21} />}
              placeholder="https://www.exemple.tn"
            />
          </div>

          {/* EMAIL */}
          <div className="min-w-0 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
                Email de contact
              </label>

              <span className="flex items-center gap-2 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
                <Globe size={17} />
                Membres connectés · bouton
              </span>
            </div>

            <InputField
              id="contact-email"
              value={value.email.value}
              onChange={(event) =>
                updateContact('email', 'value', event.target.value)
              }
              icon={<Mail size={21} />}
              placeholder="contact@exemple.tn"
              note="Jamais affiché : les membres connectés ont un bouton « Écrire un email ». Illisible pour les robots."
            />
          </div>

          {/* PHONE */}
          <div className="min-w-0 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
                Téléphone <span className="text-red-600">*</span>
              </label>

              <span className="flex items-center gap-2 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
                <Globe size={17} />
                Membres connectés
              </span>
            </div>

            <InputField
              id="contact-phone"
              value={value.phone.value}
              onChange={(event) =>
                updateContact('phone', 'value', event.target.value)
              }
              icon={<Phone size={21} />}
              placeholder="+216 XX XXX XXX"
            />
          </div>

          {/* ADDRESS */}
          <div className="min-w-0 space-y-3">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <label className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
                Adresse
              </label>

              <VisibilityControl
                value={value.address.visibility}
                onChange={(visibility) =>
                  updateContact('address', 'visibility', visibility)
                }
              />
            </div>

            <InputField
              id="contact-address"
              value={value.address.value}
              onChange={(event) =>
                updateContact('address', 'value', event.target.value)
              }
              icon={<MapPin size={21} />}
              placeholder="Adresse de la structure"
            />
          </div>

          {/* REGISTRATION NUMBER */}
          <div className="min-w-0 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
                Numéro d’immatriculation
              </label>

              <span className="flex items-center gap-2 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
                <Globe size={17} />
                Privé · sert à la vérification
              </span>
            </div>

            <InputField
              id="contact-registration-number"
              value={value.registrationNumber}
              onChange={(event) =>
                updateField('registrationNumber', event.target.value)
              }
              icon={<FileText size={21} />}
              placeholder="Numéro d'immatriculation"
              note="Jamais affiché. Le modifier suspend le badge « Vérifié » le temps d’un nouveau contrôle."
            />
          </div>
        </div>

        {/* BROCHURE */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
              Brochure
            </label>

            <span className="flex items-center gap-2 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
              <UsersRound size={17} />
              Membres connectés
            </span>
          </div>

          <PersonAppointmentRow
            name={value.brochureName || 'Aucune brochure ajoutée'}
            initials="PDF"
            description={value.brochureDescription}
            actionLabel="Remplacer"
            onActionClick={() => brochureInputRef.current?.click()}
            className="rounded-xl"
            avatarClassName="rounded-lg"
          />

          <input
            ref={brochureInputRef}
            type="file"
            accept=".pdf,application/pdf"
            className="hidden"
            onChange={handleBrochureChange}
          />
        </div>

        {/* SOCIAL NETWORKS */}
        <div className="space-y-5">
          <h3 className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
            Réseaux sociaux
          </h3>

          {/* FACEBOOK */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
                Facebook
              </label>

              <span className="flex items-center gap-2 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
                <Globe size={17} />
                Membres connectés
              </span>
            </div>

            <InputField
              id="contact-facebook"
              value={value.facebook}
              onChange={(event) =>
                updateField('facebook', event.target.value)
              }
              icon={<LinkIcon size={21} />}
              placeholder="https://www.facebook.com/..."
            />
          </div>

          {/* LINKEDIN */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
                LinkedIn
              </label>

              <span className="flex items-center gap-2 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
                <Globe size={17} />
                Membres connectés
              </span>
            </div>

            <InputField
              id="contact-linkedin"
              value={value.linkedin}
              onChange={(event) =>
                updateField('linkedin', event.target.value)
              }
              icon={<LinkIcon size={21} />}
              placeholder="https://www.linkedin.com/company/..."
            />
          </div>

          {/* X */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
                X
              </label>

              <span className="flex items-center gap-2 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
                <Globe size={17} />
                Membres connectés
              </span>
            </div>

            <InputField
              id="contact-x"
              value={value.x}
              onChange={(event) =>
                updateField('x', event.target.value)
              }
              icon={<LinkIcon size={21} />}
              placeholder="https://x.com/..."
            />
          </div>
        </div>

      </div>
    </DetailsCard>
  );
}