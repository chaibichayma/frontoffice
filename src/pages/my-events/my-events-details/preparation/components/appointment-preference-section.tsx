
import { useState } from 'react';
import { MonitorSmartphone } from 'lucide-react';

import type { AppointmentPreferenceData } from '../types/appointment-preference.types';
import { appointmentPreferenceData } from '../data/appointment-preference.data';

import { WhiteCard } from '../../../../../components/common/whitecard';
import { CategoryTabs } from '../../../../../components/common/categorytabs';
import { InfoBanner } from '../../../../../components/common/infobanner';

interface AppointmentPreferenceSectionProps {
  data?: AppointmentPreferenceData;
  onChange?: (value: string) => void;
}

export function AppointmentPreferenceSection({
  data = appointmentPreferenceData,
  onChange,
}: AppointmentPreferenceSectionProps) {
  const [selectedValue, setSelectedValue] = useState(data.defaultValue);

  const handleChange = (value: string) => {
    setSelectedValue(value);
    onChange?.(value);
  };

  const tabs = data.options.map((option) => ({
    value: option.value,
    label: option.label,
    icon: option.icon,
  }));

  return (
    <WhiteCard
      padding="lg"
      className="min-w-0"
      title={data.title}
      icon={
        <MonitorSmartphone
          size={25}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      headerClassName="!pb-3"
      contentClassName="!pt-0"
    >
      {/* APPOINTMENT PREFERENCES */}
      <CategoryTabs
        items={tabs}
        value={selectedValue}
        onChange={handleChange}
      />

      {/* INFORMATION */}
      <InfoBanner
        message={data.infoMessage}
        className="mt-3"
      />
    </WhiteCard>
  );
}
