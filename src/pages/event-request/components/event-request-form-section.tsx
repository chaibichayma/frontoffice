import { useState, type FormEvent } from 'react';
import {
  CalendarDays,
  Clock3,
  Globe,
  Handshake,
  Mail,
  Phone,
  Send,
  Tag,
  Users,
  UserRound,
  Building2,
  Info,
} from 'lucide-react';

import { DetailsCard } from '../../../components/common/detailscard';
import { InputField } from '../../../components/common/inputfield';
import { SelectField } from '../../../components/common/selectfield';
import { TextareaField } from '../../../components/common/textareafield';
import { CategoryTabs } from '../../../components/common/categorytabs';
import { MultiSelectField } from '../../../components/common/multiselectfield';
import { InfoBanner } from '../../../components/common/infobanner';
import { AppButton } from '../../../components/common/appbutton';

import {
  eventFormatOptions,
  durationOptions,
  participantsOptions,
  sectorOptions,
  initialEventRequestFormData,
} from '../data/event-request-form.data';

import type {
  EventRequestFormData,
  EventRequestFormSectionProps,
} from '../types/event-request-form.types';

export function EventRequestFormSection({
  onSubmit,
}: EventRequestFormSectionProps) {
  const [formData, setFormData] = useState<EventRequestFormData>(
    initialEventRequestFormData,
  );

  const updateField = <K extends keyof EventRequestFormData>(
    field: K,
    value: EventRequestFormData[K],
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

  return (
    <DetailsCard
      title="Informations sur l’événement"
      description="Décrivez votre besoin afin que l’équipe BCD puisse étudier votre demande."
      icon={<Handshake size={22} />}
      footer={
        <div className="flex flex-col gap-4">
          <InfoBanner
            message="Réponse habituelle sous 15 jours."
            icon={<Info size={20} />}
          />

          <div className="flex justify-end">
            <AppButton
              type="submit"
              form="event-request-form"
              variant="primary"
              size="lg"
              icon={<Send size={20} />}
            >
              Envoyer ma demande
            </AppButton>
          </div>
        </div>
      }
    >
      <form
        id="event-request-form"
        onSubmit={handleSubmit}
        className="space-y-7"
      >
        {/* EVENT TITLE */}
        <InputField
          id="eventTitle"
          label="Intitulé de l’événement"
          placeholder="Ex. Rencontres oléicoles Tunisie–Italie"
          icon={<Tag size={21} />}
          required
          value={formData.eventTitle}
          onChange={(e) => updateField('eventTitle', e.target.value)}
        />

        {/* OBJECTIVE */}
        <TextareaField
          id="objective"
          title="Objectif"
          placeholder="Décrivez les objectifs de votre événement..."
          required
          rows={4}
          value={formData.objective}
          onChange={(e) => updateField('objective', e.target.value)}
        />

        {/* FORMAT */}
        <div className="space-y-3">
          <label className="text-xl font-bold text-[#344054] dark:text-gray-200">
            Format souhaité
            <span className="ml-1 text-red-600">*</span>
          </label>

          <CategoryTabs
            items={eventFormatOptions}
            value={formData.format}
            onChange={(value) => updateField('format', value)}
            fullWidth
          />
        </div>

        {/* PERIOD + DURATION */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InputField
            id="period"
            label="Période souhaitée"
            type="month"
            icon={<CalendarDays size={21} />}
            required
            value={formData.period}
            onChange={(e) => updateField('period', e.target.value)}
          />

          <SelectField
            id="duration"
            label="Durée"
            icon={<Clock3 size={21} />}
            options={durationOptions}
            placeholder="Choisir une durée"
            required
            value={formData.duration}
            onChange={(e) => updateField('duration', e.target.value)}
          />
        </div>

        {/* COUNTRIES + PARTICIPANTS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InputField
            id="countries"
            label="Pays visés"
            placeholder="Ex. Tunisie, Italie"
            icon={<Globe size={21} />}
            value={formData.countries}
            onChange={(e) => updateField('countries', e.target.value)}
          />

          <SelectField
            id="participants"
            label="Participants attendus"
            icon={<Users size={21} />}
            options={participantsOptions}
            placeholder="Choisir le nombre"
            value={formData.participants}
            onChange={(e) => updateField('participants', e.target.value)}
          />
        </div>

        {/* SECTORS */}
        <MultiSelectField
          title="Secteurs visés"
          options={sectorOptions}
          value={formData.sectors}
          onChange={(values) => updateField('sectors', values)}
          showCount={false}
          className="space-y-3"
        />

        {/* CONTACT INFORMATION */}
        <div className="space-y-5 border-t border-[#E4E7EC] pt-6 dark:border-gray-700">
          <h3 className="text-xl font-bold text-[#344054] dark:text-gray-200">
            Vos coordonnées pour l’instruction
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <InputField
              id="contactName"
              label="Nom"
              placeholder="Votre nom"
              icon={<UserRound size={21} />}
              required
              value={formData.contactName}
              onChange={(e) => updateField('contactName', e.target.value)}
            />

            <InputField
              id="structure"
              label="Structure"
              placeholder="Nom de votre structure"
              icon={<Building2 size={21} />}
              required
              value={formData.structure}
              onChange={(e) => updateField('structure', e.target.value)}
            />

            <InputField
              id="email"
              label="Email"
              type="email"
              placeholder="exemple@email.com"
              icon={<Mail size={21} />}
              required
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
            />

            <InputField
              id="phone"
              label="Téléphone"
              type="tel"
              placeholder="+216 XX XXX XXX"
              icon={<Phone size={21} />}
              required
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
            />
          </div>
        </div>
      </form>
    </DetailsCard>
  );
}