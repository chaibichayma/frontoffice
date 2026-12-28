import { useState } from 'react';
import { CalendarDays, Check } from 'lucide-react';

import type { AvailabilityData } from '../types/availability.types';
import { availabilityData } from '../data/availability.data';
import { DetailsCard } from '../../../../../components/common/detailscard';
import { ColoredText } from '../../../../../components/common/coloredtext';
import { AppButton } from '../../../../../components/common/appbutton';
import { MultiSelectField } from '../../../../../components/common/multiselectfield';


interface AvailabilitySectionProps {
  data?: AvailabilityData;
  onSave?: (selectedValues: string[]) => void;
}

export function AvailabilitySection({
  data = availabilityData,
  onSave,
}: AvailabilitySectionProps) {
  const [selectedValues, setSelectedValues] = useState<string[]>(
    data.defaultSelected,
  );

  const handleSave = () => {
    onSave?.(selectedValues);
  };

  return (
    <DetailsCard
      title={data.title}
      description={data.description}
      icon={
        <CalendarDays
          size={26}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      padding="lg"
      contentClassName="!pt-2"
      footer={
        <ColoredText
          icon={<Check size={19} />}
          variant="secondary"
          size="lg"
          className="!items-start"
          iconClassName="!text-[#64748B] dark:!text-gray-400"
          textClassName="!font-medium"
        >
          {data.footerMessage}
        </ColoredText>
      }
      footerAction={
        <AppButton
          variant="primary"
          size="lg"
          icon={<Check size={20} />}
          onClick={handleSave}
          className="!min-h-14 !px-6 !text-lg"
        >
          {data.saveLabel}
        </AppButton>
      }
      footerClassName="!gap-4"
    >
      <MultiSelectField
        options={data.options}
        value={selectedValues}
        onChange={setSelectedValues}
        showCount={false}
        showLimit={false}
        className="!gap-3"
        optionsClassName="!gap-2.5"
      />
    </DetailsCard>
  );
}