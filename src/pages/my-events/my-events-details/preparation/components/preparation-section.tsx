import { Check, Circle, CircleCheck } from 'lucide-react';

import type { PreparationData } from '../types/preparation.types';
import { preparationData } from '../data/preparation.data';
import { remindersData } from '../data/reminders.data';

import { WhiteCard } from '../../../../../components/common/whitecard';
import { ProgressField } from '../../../../../components/common/progressfield';
import {
  HistoryItem,
  HistorySection,
} from '../../../../../components/common/historysection';
import { AppButton } from '../../../../../components/common/appbutton';

import { AvailabilitySection } from './availability-section';
import { AppointmentPreferenceSection } from './appointment-preference-section';
import { RemindersSection } from './reminders-section';

interface PreparationSectionProps {
  data?: PreparationData;
  onCompleteStep?: (stepId: string) => void;
  onSaveAvailability?: (selectedValues: string[]) => void;
  onAppointmentPreferenceChange?: (value: string) => void;
}

export function PreparationSection({
  data = preparationData,
  onCompleteStep,
  onSaveAvailability,
  onAppointmentPreferenceChange,
}: PreparationSectionProps) {
  const completedCount = data.steps.filter(
    (step) => step.completed,
  ).length;

  const totalCount = data.steps.length;

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-2">

      {/* LEFT COLUMN */}
      <div className="flex min-w-0 flex-col gap-6">

        {/* PREPARATION */}
        <WhiteCard
  padding="lg"
  className="min-w-0"
  title={data.title}
  icon={
  <CircleCheck
    size={25}
   className="text-[#356A9A] dark:text-blue-400"
  />
}
  description={data.description}
  headerClassName="!pb-3"
  contentClassName="!pt-0"
>

          {/* PROGRESS */}
         <ProgressField
  value={completedCount}
  max={totalCount}
  title={`${completedCount} étapes sur ${totalCount}`}
  showPercentage
  color="success"
  size="lg"
  className="!gap-2"
  percentageClassName="[&>span:first-child]:!text-3xl [&>span:last-child]:!text-lg"
  titleClassName="!text-base"
  barClassName="!h-2.5"
/>

          {/* PREPARATION STEPS */}
          <HistorySection
            divider
            gap="sm"
            contentClassName="!gap-0"
          >
            {data.steps.map((step) => (
              <HistoryItem
                key={step.id}
                title={
                  <span
                    className={
                      step.completed
                        ? 'text-[#64748B] line-through dark:text-gray-400'
                        : 'text-[#171F45] dark:text-white'
                    }
                  >
                    {step.title}
                  </span>
                }
                description={step.description}
                avatar={
                  step.completed ? (
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#15936D] text-white sm:size-10">
                      <Check size={21} />
                    </span>
                  ) : (
                    <Circle
                      size={36}
                      strokeWidth={1.5}
                      className="shrink-0 text-[#C5CBD5] dark:text-gray-500"
                    />
                  )
                }
                action={
                  !step.completed && step.actionLabel ? (
                    <AppButton
                      variant="outline"
                      label={step.actionLabel}
                      size="md"
                      onClick={() => onCompleteStep?.(step.id)}
                    />
                  ) : undefined
                }
              />
            ))}
          </HistorySection>
        </WhiteCard>

        {/* AVAILABILITY */}
        <AvailabilitySection
          onSave={onSaveAvailability}
        />

      </div>

      {/* RIGHT COLUMN */}
      <div className="flex min-w-0 flex-col gap-6">

        {/* APPOINTMENT PREFERENCE */}
        <AppointmentPreferenceSection
          onChange={onAppointmentPreferenceChange}
        />

        {/* REMINDERS */}
        <RemindersSection
          data={remindersData}
        />

      </div>
    </div>
  );
}