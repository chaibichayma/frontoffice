import { useState } from 'react';
import { Eye } from 'lucide-react';

import { WhiteCard } from '../../../components/common/whitecard';
import { ToggleField } from '../../../components/common/togglefield';

import { discreetNavigationData } from '../data/discreet-navigation.data';

import type {
  DiscreetNavigationSectionProps,
} from '../types/discreet-navigation.types';

export function DiscreetNavigationSection({
  data = discreetNavigationData,
  defaultEnabled = false,
  onToggle,
}: DiscreetNavigationSectionProps) {
  const [isEnabled, setIsEnabled] = useState(defaultEnabled);

  const handleToggle = (enabled: boolean) => {
    setIsEnabled(enabled);
    onToggle?.(enabled);
  };

  return (
    <WhiteCard
      title={data.title}
      icon={
        <Eye
          size={26}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      padding="lg"
      contentClassName="space-y-4"
    >
      <ToggleField
        id="discreet-navigation"
        title={isEnabled ? data.enabledTitle : data.disabledTitle}
        description={data.description}
        checked={isEnabled}
        onChange={handleToggle}
      />
    </WhiteCard>
  );
}