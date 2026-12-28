
import { Compass } from 'lucide-react';

import type { QuickAccessData } from '../types/quick-access.types';
import { quickAccessData } from '../data/quick-access.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { HistoryItem, HistorySection } from '../../../../components/common/historysection';


interface QuickAccessSectionProps {
  data?: QuickAccessData;
  onNavigate?: (tab: string) => void;
}

export function QuickAccessSection({
  data = quickAccessData,
  onNavigate,
}: QuickAccessSectionProps) {
  return (
    <WhiteCard
      padding="md"
      className="border-[#E1E6F0] dark:border-gray-700"
      contentClassName="!pt-0"
      title={
        <div className="flex items-center gap-3">
          <Compass
            size={25}
            className="shrink-0 text-[#29346F] dark:text-blue-400"
          />
          <span>{data.title}</span>
        </div>
      }
    >
      {/* QUICK ACCESS ITEMS */}
      <HistorySection
        divider
        gap="none"
        headerClassName="hidden"
        className="!rounded-none !bg-transparent"
        contentClassName="!gap-0"
      >
        {data.items.map((item) => (
          <HistoryItem
            key={item.id}
            title={item.title}
            description={item.description}
            avatar={
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#EEF1F6] text-[#29346F] dark:bg-gray-700 dark:text-blue-400">
                {item.icon}
              </div>
            }
            onClick={() => onNavigate?.(item.tab)}
            className="
              !py-4
              !gap-3 sm:!gap-4
              !cursor-pointer
              !transition-colors
              hover:!bg-[#F8FAFC]
              dark:hover:!bg-gray-800/60
              !rounded-lg
            "
            contentClassName="!min-w-0"
          />
        ))}
      </HistorySection>
    </WhiteCard>
  );
}
