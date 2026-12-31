
import { useState } from 'react';

import {
  Phone,
  Globe,
  Mail,
  MapPin,
  FileText,
  Link2,
  CheckCircle2,
  Check,
} from 'lucide-react';

import type {
  SocialFormData,
  SocialSectionProps,
} from '../types/social.types';

import { InputField } from '../../../components/common/inputfield';
import { VisibilityControl } from '../../../components/common/visibilitycontrol';
import { DetailsCard } from '../../../components/common/detailscard';
import { ColoredText } from '../../../components/common/coloredtext';
import { AppButton } from '../../../components/common/appbutton';
import { PersonAppointmentRow } from '../../../components/common/person-appointment-row';

export function SocialSection({
  value,
  onChange,
  onSave,
}: SocialSectionProps) {
  const [savedMessage, setSavedMessage] = useState(
    'Enregistré le 28 octobre',
  );

  const updateField = <K extends keyof SocialFormData>(
    field: K,
    fieldValue: SocialFormData[K],
  ) => {
    onChange({
      ...value,
      [field]: fieldValue,
    });
  };

  const handleSave = () => {
    onSave?.(value);
    setSavedMessage('Modifications enregistrées');
  };

  return (
    <DetailsCard
      title="Coordonnées, documents et réseaux sociaux"
      description="Réservés aux membres connectés. Modifier le nom, le pays ou le numéro d’immatriculation suspend le badge « Vérifié » le temps d’un nouveau contrôle."
      icon={
        <Phone
          size={25}
          className="text-[#293B70] dark:text-white"
        />
      }
      padding="md"
      headerClassName="!pb-4"
      contentClassName="flex flex-col gap-6 sm:gap-7"
      footer={
        <ColoredText
          variant="success"
          icon={<CheckCircle2 size={20} />}
          size="md"
          text={savedMessage}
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
      {/* COORDONNÉES */}

      <div className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-6 lg:grid-cols-2">

        {/* SITE WEB */}
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="website"
              className="text-base font-semibold text-[#202B45] dark:text-gray-200 sm:text-lg"
            >
              Site web
            </label>

            <VisibilityControl
              value={value.websiteVisibility}
              onChange={(visibility) =>
                updateField('websiteVisibility', visibility)
              }
            />
          </div>

          <InputField
            id="website"
            type="url"
            value={value.website}
            onChange={(event) =>
              updateField('website', event.target.value)
            }
            icon={<Globe size={21} />}
            placeholder="https://..."
          />
        </div>

        {/* EMAIL */}
        <InputField
          id="email"
          label="Email de contact"
          type="email"
          value={value.email}
          onChange={(event) =>
            updateField('email', event.target.value)
          }
          icon={<Mail size={21} />}
          note="Jamais affiché : les membres connectés ont un bouton « Écrire un email ». Illisible pour les robots."
        />

        {/* TÉLÉPHONE */}
        <InputField
          id="phone"
          label="Téléphone"
          type="tel"
          required
          value={value.phone}
          onChange={(event) =>
            updateField('phone', event.target.value)
          }
          icon={<Phone size={21} />}
          visibilityLabel="Membres connectés"
        />

        {/* ADRESSE */}
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="address"
              className="text-base font-semibold text-[#202B45] dark:text-gray-200 sm:text-lg"
            >
              Adresse
            </label>

            <VisibilityControl
              value={value.addressVisibility}
              onChange={(visibility) =>
                updateField('addressVisibility', visibility)
              }
            />
          </div>

          <InputField
            id="address"
            value={value.address}
            onChange={(event) =>
              updateField('address', event.target.value)
            }
            icon={<MapPin size={21} />}
            placeholder="Adresse de la structure"
          />
        </div>

        {/* NUMÉRO D'IMMATRICULATION */}
        <InputField
          id="registrationNumber"
          label="Numéro d’immatriculation"
          value={value.registrationNumber}
          onChange={(event) =>
            updateField('registrationNumber', event.target.value)
          }
          icon={<FileText size={21} />}
          visibilityLabel="Privé · sert à la vérification"
          note="Jamais affiché. Le modifier suspend le badge « Vérifié » le temps d’un nouveau contrôle."
        />

      </div>

      {/* BROCHURE */}

      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-[#202B45] dark:text-gray-200 sm:text-lg">
            Brochure
          </h3>

          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#64748B] dark:text-gray-400 sm:text-sm">
            <Globe size={15} />
            Membres connectés
          </span>
        </div>

        <PersonAppointmentRow
          name={value.brochureName || 'Aucune brochure ajoutée'}
          initials="PDF"
          description={`${value.brochureSize} · ${value.brochureDate}`}
          actionLabel="Remplacer"
          onActionClick={() => {
            // À connecter avec le champ de téléversement.
          }}
          className="rounded-xl border-[#E1E6F0] px-3 py-3 sm:px-4 sm:py-3.5"
          avatarClassName="size-10 rounded-lg sm:size-11"
          actionClassName="text-sm font-semibold text-[#356A9A] sm:text-base"
        />
      </div>

      {/* RÉSEAUX SOCIAUX */}

      <div className="flex min-w-0 flex-col gap-4">
        <h3 className="text-base font-semibold text-[#202B45] dark:text-gray-200 sm:text-lg">
          Réseaux sociaux
        </h3>

        {/* FACEBOOK */}
        <InputField
          id="facebook"
          label="Facebook"
          type="url"
          value={value.facebook}
          onChange={(event) =>
            updateField('facebook', event.target.value)
          }
          icon={<Link2 size={21} />}
          visibilityLabel="Membres connectés"
          placeholder="https://www.facebook.com/..."
        />

        {/* LINKEDIN */}
        <InputField
          id="linkedin"
          label="LinkedIn"
          type="url"
          value={value.linkedin}
          onChange={(event) =>
            updateField('linkedin', event.target.value)
          }
          icon={<Link2 size={21} />}
          visibilityLabel="Membres connectés"
          placeholder="https://www.linkedin.com/..."
        />

        {/* X */}
        <InputField
          id="x"
          label="X"
          type="url"
          value={value.x}
          onChange={(event) =>
            updateField('x', event.target.value)
          }
          icon={<Link2 size={21} />}
          visibilityLabel="Membres connectés"
          placeholder="https://x.com/..."
        />
      </div>
    </DetailsCard>
  );
}
