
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
          size={24}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      padding="md"
      headerClassName="!pb-3"
      contentClassName="!pt-0"
    >
      <div className="space-y-2.5">
        {data.items.map((item) => (
          <ToggleField
            key={item.id}
            id={`consent-${item.id}`}
            title={item.title}
            description={item.description}
            checked={consents[item.id] ?? false}
            onChange={(enabled) => handleToggle(item.id, enabled)}
          />
        ))}
      </div>

      <div className="mt-3">
        <AppButton
          variant="link"
          label={data.manageCookiesLabel}
          size="md"
          icon={<Cookie size={19} />}
          onClick={onManageCookies}
        />
      </div>
    </WhiteCard>
  );
}
