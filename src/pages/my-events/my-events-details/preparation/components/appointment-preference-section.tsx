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
      showHeader={false}
      className="min-w-0"
      contentClassName="!pt-0"
    >
      {/* HEADER */}
      <div className="mb-6">
        <h2 className="mt-5 flex items-center gap-3 text-xl font-bold text-[#171F45] dark:text-white sm:text-2xl">
          <MonitorSmartphone
            size={25}
            className="shrink-0 text-[#29346F] dark:text-blue-400"
          />

          {data.title}
        </h2>
      </div>

      {/* APPOINTMENT PREFERENCES */}
      <CategoryTabs
        items={tabs}
        value={selectedValue}
        onChange={handleChange}
      />

      {/* INFORMATION */}
      <InfoBanner
        message={data.infoMessage}
        className="mt-4 !items-start !bg-transparent !p-0"
        iconClassName="!hidden"
        textClassName="!text-base !leading-relaxed !text-[#64748B] dark:!text-gray-400 sm:!text-lg"
      />
    </WhiteCard>
  );
}