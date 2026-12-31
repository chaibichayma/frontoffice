import { ChevronRight, CircleCheck, Circle } from 'lucide-react';

import type { MyPreparationData } from '../types/my-preparation.types';
import { myPreparationData } from '../data/my-preparation.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { AppButton } from '../../../../components/common/appbutton';
import {
  HistoryItem,
  HistorySection,
} from '../../../../components/common/historysection';

interface MyPreparationSectionProps {
  data?: MyPreparationData;
  onViewAll?: () => void;
  onCompleteStep?: (stepId: number) => void;
}

export function MyPreparationSection({
  data = myPreparationData,
  onViewAll,
  onCompleteStep,
}: MyPreparationSectionProps) {
  const completedCount = data.steps.filter(
    (step) => step.completed,
  ).length;

  const totalCount = data.steps.length;

  return (
    <WhiteCard
      padding="sm"
      className="border-[#E1E6F0] dark:border-gray-700"
      headerClassName="!pb-2"
      contentClassName="!pt-0"
      title={data.title}
      icon={
        <CircleCheck
          size={22}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      action={
        <AppButton
          variant="link"
          label="Tout voir"
          size="lg"
          icon={<ChevronRight size={21} />}
          iconPosition="right"
          onClick={onViewAll}
        />
      }
    >
      {/* PREPARATION COUNTER */}
      <p className="mb-2 text-sm font-medium text-[#64748B] dark:text-gray-400 sm:text-base">
        {completedCount} étapes sur {totalCount}
      </p>

      {/* PREPARATION HISTORY */}
      <HistorySection
        gap="none"
        divider
        className="!rounded-none !bg-transparent"
        headerClassName="hidden"
        contentClassName="!gap-0 !p-0"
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
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#15936D] text-white sm:size-9">
                  <CircleCheck size={20} strokeWidth={2.2} />
                </div>
              ) : (
                <Circle
                  size={32}
                  strokeWidth={1.5}
                  className="shrink-0 text-[#CBD2D9] dark:text-gray-500"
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
            className="flex-wrap gap-2 py-2 sm:flex-nowrap"
          />
        ))}
      </HistorySection>
    </WhiteCard>
  );
}