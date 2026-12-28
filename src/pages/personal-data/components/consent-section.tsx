import { useState } from 'react';
import { CheckCircle2, Cookie } from 'lucide-react';

import { WhiteCard } from '../../../components/common/whitecard';
import { ToggleField } from '../../../components/common/togglefield';
import { AppButton } from '../../../components/common/appbutton';

import type {
  ConsentSectionProps,
} from '../types/consent.types';

import { consentData } from '../data/consent.data';

export function ConsentSection({
  data = consentData,
  onConsentChange,
  onManageCookies,
}: ConsentSectionProps) {
  const [consents, setConsents] = useState(
    () =>
      Object.fromEntries(
        data.items.map((item) => [item.id, item.enabled]),
      ) as Record<string, boolean>,
  );

  const handleToggle = (id: string, enabled: boolean) => {
    setConsents((previous) => ({
      ...previous,
      [id]: enabled,
    }));

    onConsentChange?.(id, enabled);
  };

  return (
    <WhiteCard
      title={data.title}
      description={data.description}
      icon={
        <CheckCircle2
          size={25}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      padding="lg"
      contentClassName="pt-2"
    >
      <div className="space-y-3">
        {data.items.map((item) => (
          <ToggleField
            key={item.id}
            id={`consent-${item.id}`}
            title={item.title}
            description={item.description}
            checked={consents[item.id] ?? false}
            onChange={(enabled) => handleToggle(item.id, enabled)}
            className="!rounded-2xl !p-4 sm:!p-5"
            switchClassName="!h-[34px] !w-[60px]"
          />
        ))}
      </div>

      <div className="mt-5">
        <AppButton
          variant="link"
          size="md"
          icon={<Cookie size={20} />}
          onClick={onManageCookies}
          className="!h-auto !whitespace-normal !text-left"
        >
          {data.manageCookiesLabel}
        </AppButton>
      </div>
    </WhiteCard>
  );
}