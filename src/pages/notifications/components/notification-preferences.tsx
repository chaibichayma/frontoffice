import { useState } from 'react';
import { Bell, Sun } from 'lucide-react';

import { WhiteCard } from '@/components/common/whitecard';
import { ToggleField } from '@/components/common/togglefield';
import { SelectField } from '@/components/common/selectfield';
import { InfoBanner } from '@/components/common/infobanner';

import { preferencesData } from '../data/preferences.data';

import type { NotificationPreferencesData } from '../types/preferences.types';

interface NotificationPreferencesProps {
  data?: NotificationPreferencesData;
  onPreferencesChange?: (preferences: {
    emailNotifications: boolean;
    newsletter: boolean;
    frequencies: Record<string, string>;
  }) => void;
  className?: string;
}

export function NotificationPreferences({
  data = preferencesData,
  onPreferencesChange,
  className,
}: NotificationPreferencesProps) {
  const [emailNotifications, setEmailNotifications] = useState(
    data.emailNotifications.defaultChecked,
  );

  const [newsletter, setNewsletter] = useState(
    data.newsletter.defaultChecked,
  );

  const [frequencies, setFrequencies] = useState<Record<string, string>>(
    () =>
      Object.fromEntries(
        data.selectPreferences.map((item) => [
          item.id,
          item.defaultValue,
        ]),
      ),
  );

  const updatePreferences = (
    updates: Partial<{
      emailNotifications: boolean;
      newsletter: boolean;
      frequencies: Record<string, string>;
    }>,
  ) => {
    onPreferencesChange?.({
      emailNotifications,
      newsletter,
      frequencies,
      ...updates,
    });
  };

  const handleEmailChange = (checked: boolean) => {
    setEmailNotifications(checked);
    updatePreferences({ emailNotifications: checked });
  };

  const handleNewsletterChange = (checked: boolean) => {
    setNewsletter(checked);
    updatePreferences({ newsletter: checked });
  };

  const handleFrequencyChange = (id: string, value: string) => {
    const updatedFrequencies = {
      ...frequencies,
      [id]: value,
    };

    setFrequencies(updatedFrequencies);
    updatePreferences({ frequencies: updatedFrequencies });
  };

  return (
    <WhiteCard
      title="Préférences"
      icon={<Sun size={25} strokeWidth={2} />}
      padding="lg"
      className={className}
      contentClassName="!pt-0"
    >
      <div className="flex min-w-0 flex-col gap-5">

        {/* EMAIL NOTIFICATIONS */}
        <ToggleField
          id={data.emailNotifications.id}
          title={data.emailNotifications.title}
          description={data.emailNotifications.description}
          checked={emailNotifications}
          onChange={handleEmailChange}
        />

        {/* FREQUENCIES */}
        <div className="flex flex-col gap-5">
          {data.selectPreferences.map((preference) => (
            <SelectField
              key={preference.id}
              id={preference.id}
              label={preference.label}
              icon={preference.icon}
              options={preference.options}
              value={frequencies[preference.id] ?? ''}
              onChange={(event) =>
                handleFrequencyChange(
                  preference.id,
                  event.target.value,
                )
              }
              containerClassName="gap-2"
              labelClassName="!text-lg sm:!text-xl"
            />
          ))}
        </div>

        {/* NEWSLETTER */}
        <ToggleField
          id={data.newsletter.id}
          title={data.newsletter.title}
          description={data.newsletter.description}
          checked={newsletter}
          onChange={handleNewsletterChange}
        />

        {/* INFORMATION */}
        <InfoBanner
          icon={<Bell size={21} />}
          message={data.infoMessage}
          className="items-start"
          iconClassName="mt-1"
          textClassName="font-medium"
        />

      </div>
    </WhiteCard>
  );
}