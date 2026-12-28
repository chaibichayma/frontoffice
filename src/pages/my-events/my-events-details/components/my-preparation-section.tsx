import { ChevronRight, CircleCheck, Circle } from 'lucide-react';

import type { MyPreparationData } from '../types/my-preparation.types';
import { myPreparationData } from '../data/my-preparation.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { AppButton } from '../../../../components/common/appbutton';
import {
  HistoryItem,
  HistorySection,
} from '../../../../components/common/historysection';
import { ProgressField } from '../../../../components/common/progressfield';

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
      padding="md"
      className="border-[#E1E6F0] dark:border-gray-700"
      contentClassName="!pt-0"
      title={
        <div className="flex items-center gap-3">
          <CircleCheck
            size={25}
            className="shrink-0 text-[#29346F] dark:text-blue-400"
          />
          <span>{data.title}</span>
        </div>
      }
      action={
        <AppButton
          variant="link"
          size="lg"
          icon={<ChevronRight size={21} />}
          iconPosition="right"
          onClick={onViewAll}
          className="!text-lg sm:!text-xl"
        >
          Tout voir
        </AppButton>
      }
    >
      {/* PROGRESS */}
      <ProgressField
        value={completedCount}
        max={totalCount}
        title={`${completedCount} étapes sur ${totalCount}`}
        showPercentage
        color="success"
        size="md"
        className="mb-4"
        percentageClassName="!text-[#258675] dark:!text-emerald-400"
        barClassName="!h-3"
      />

      {/* PREPARATION HISTORY */}
      <HistorySection
        gap="none"
        divider
        className="!rounded-none !bg-transparent"
        headerClassName="hidden"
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
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#15936D] text-white sm:size-10">
                  <CircleCheck size={23} strokeWidth={2.2} />
                </div>
              ) : (
                <Circle
                  size={36}
                  strokeWidth={1.5}
                  className="shrink-0 text-[#CBD2D9] dark:text-gray-500"
                />
              )
            }
            action={
              !step.completed && step.actionLabel ? (
                <AppButton
                  variant="outline"
                  size="lg"
                  onClick={() => onCompleteStep?.(step.id)}
                  className="!min-h-[48px] !px-4 !text-base sm:!text-lg"
                >
                  {step.actionLabel}
                </AppButton>
              ) : undefined
            }
            className="!items-start !gap-3 !py-4 sm:!gap-4"
            contentClassName="!min-w-0"
          />
        ))}
      </HistorySection>
    </WhiteCard>
  );
}