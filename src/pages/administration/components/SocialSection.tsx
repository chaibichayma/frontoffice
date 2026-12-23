import {
  useState,
  type ReactNode,
} from 'react';

import {
  Phone,
  Globe,
  Mail,
  MapPin,
  FileText,
  Link2,
  CheckCircle2,
  Check,
  FileType,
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

  const field = (
    id: string,
    label: string,
    fieldName: keyof SocialFormData,
    icon: ReactNode,
    options?: {
      type?: string;
      required?: boolean;
      note?: string;
      placeholder?: string;
      visibility?: ReactNode;
    },
  ) => (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <label
          htmlFor={id}
          className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200"
        >
          {label}
          {options?.required && (
            <span className="ml-1 text-red-600">*</span>
          )}
        </label>

        {options?.visibility}
      </div>

      <InputField
        id={id}
        type={options?.type ?? 'text'}
        value={String(value[fieldName] ?? '')}
        onChange={(event) =>
          updateField(
            fieldName,
            event.target.value as SocialFormData[typeof fieldName],
          )
        }
        icon={icon}
        placeholder={options?.placeholder}
        note={options?.note}
        required={options?.required}
      />
    </div>
  );

  const visibility = (
    fieldName: 'websiteVisibility' | 'addressVisibility',
  ) => (
    <VisibilityControl
      value={value[fieldName]}
      onChange={(nextValue) =>
        updateField(fieldName, nextValue)
      }
      className="w-fit"
    />
  );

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
      contentClassName="flex flex-col gap-8"
      footer={
        <ColoredText
          variant="success"
          icon={<CheckCircle2 size={20} />}
          size="md"
          textClassName="font-semibold"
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

      <div className="grid grid-cols-1 gap-x-5 gap-y-7 lg:grid-cols-2">

        {field(
          'website',
          'Site web',
          'website',
          <Globe size={21} />,
          {
            type: 'url',
            visibility: visibility('websiteVisibility'),
            placeholder: 'https://...',
          },
        )}

        {field(
          'email',
          'Email de contact',
          'email',
          <Mail size={21} />,
          {
            type: 'email',
            note: 'Jamais affiché : les membres connectés ont un bouton « Écrire un email ». Illisible pour les robots.',
          },
        )}

        {field(
          'phone',
          'Téléphone',
          'phone',
          <Phone size={21} />,
          {
            type: 'tel',
            required: true,
            visibility: (
              <span className="text-base sm:text-lg font-bold text-[#64748B] dark:text-gray-400">
                <Globe size={18} className="mr-2 inline" />
                Membres connectés
              </span>
            ),
          },
        )}

        {field(
          'address',
          'Adresse',
          'address',
          <MapPin size={21} />,
          {
            visibility: visibility('addressVisibility'),
          },
        )}

        {field(
          'registrationNumber',
          'Numéro d’immatriculation',
          'registrationNumber',
          <FileText size={21} />,
          {
            note: 'Jamais affiché. Le modifier suspend le badge « Vérifié » le temps d’un nouveau contrôle.',
            visibility: (
              <span className="text-base sm:text-lg font-bold text-[#64748B] dark:text-gray-400">
                <Globe size={18} className="mr-2 inline" />
                Privé · sert à la vérification
              </span>
            ),
          },
        )}
      </div>

      {/* BROCHURE */}

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
            Brochure
          </h3>

          <span className="text-base sm:text-lg font-bold text-[#64748B] dark:text-gray-400">
            <span className="mr-2 inline-flex">
              <Globe size={18} />
            </span>
            Membres connectés
          </span>
        </div>

        <PersonAppointmentRow
          name={value.brochureName || 'Aucune brochure ajoutée'}
          initials="PDF"
          description={`${value.brochureSize} · ${value.brochureDate}`}
          actionLabel="Remplacer"
          onActionClick={() => {
            // À connecter avec ton champ de téléversement de fichier.
          }}
          className="rounded-xl border-[#E1E6F0] px-4 py-4"
          avatarClassName="size-12 rounded-lg"
          actionClassName="text-[#356A9A]"
        />
      </div>

      {/* RÉSEAUX SOCIAUX */}

      <div className="flex flex-col gap-6">
        <h3 className="text-xl sm:text-2xl font-bold text-[#344054] dark:text-gray-200">
          Réseaux sociaux
        </h3>

        {field(
          'facebook',
          'Facebook',
          'facebook',
          <Link2 size={21} />,
          {
            type: 'url',
            visibility: (
              <span className="text-base sm:text-lg font-bold text-[#64748B] dark:text-gray-400">
                <Globe size={18} className="mr-2 inline" />
                Membres connectés
              </span>
            ),
            placeholder: 'https://www.facebook.com/...',
          },
        )}

        {field(
          'linkedin',
          'LinkedIn',
          'linkedin',
          <Link2 size={21} />,
          {
            type: 'url',
            visibility: (
              <span className="text-base sm:text-lg font-bold text-[#64748B] dark:text-gray-400">
                <Globe size={18} className="mr-2 inline" />
                Membres connectés
              </span>
            ),
            placeholder: 'https://www.linkedin.com/...',
          },
        )}

        {field(
          'x',
          'X',
          'x',
          <Link2 size={21} />,
          {
            type: 'url',
            visibility: (
              <span className="text-base sm:text-lg font-bold text-[#64748B] dark:text-gray-400">
                <Globe size={18} className="mr-2 inline" />
                Membres connectés
              </span>
            ),
            placeholder: 'https://x.com/...',
          },
        )}
      </div>
    </DetailsCard>
  );
}