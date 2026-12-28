import { useState } from 'react';
import { ShieldCheck, LockKeyhole } from 'lucide-react';

import { WhiteCard } from '../../../components/common/whitecard';
import { ToggleField } from '../../../components/common/togglefield';
import { MemberCard } from '../../../components/common/membercard';

import { twoFactorAuthenticationData } from '../data/two-factor-authentication.data';

import type {
  TwoFactorAuthenticationSectionProps,
} from '../types/two-factor-authentication.types';

export function TwoFactorAuthenticationSection({
  data = twoFactorAuthenticationData,
  defaultEnabled = false,
  onToggle,
  onActivate,
}: TwoFactorAuthenticationSectionProps) {
  const [isEnabled, setIsEnabled] = useState(defaultEnabled);

  const handleToggle = (enabled: boolean) => {
    setIsEnabled(enabled);
    onToggle?.(enabled);
  };

  return (
    <WhiteCard
      title={data.title}
      icon={
        <ShieldCheck
          size={26}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      padding="lg"
      contentClassName="space-y-5"
    >
      {/* TOGGLE */}
      <ToggleField
        id="two-factor-authentication"
        title={isEnabled ? data.enabledTitle : data.disabledTitle}
        description={data.description}
        checked={isEnabled}
        onChange={handleToggle}
      />

      {/* AUTHENTICATION APPLICATION */}
      <MemberCard
        title={
          <div className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF1FA] text-[#356A9A] dark:bg-blue-950/50 dark:text-blue-300">
              <LockKeyhole size={24} />
            </div>

            <span>{data.applicationTitle}</span>
          </div>
        }
        description={data.applicationDescription}
        actionLabel={isEnabled ? 'Gérer' : data.actionLabel}
        actionVariant="primary"
        actionSize="lg"
        onAction={onActivate}
        className="!min-h-0 !rounded-2xl !border-dashed !border-[#C8CED9] !p-5 sm:!p-6"
        actionClassName="!w-fit"
      />
    </WhiteCard>
  );
}