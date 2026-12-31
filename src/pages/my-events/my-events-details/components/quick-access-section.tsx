import { Compass } from 'lucide-react';

import type { QuickAccessData } from '../types/quick-access.types';
import { quickAccessData } from '../data/quick-access.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { HistoryItem } from '../../../../components/common/historysection';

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
      headerClassName="!pb-2"
      contentClassName="!pt-0 divide-y divide-[#E1E6F0] dark:divide-gray-700"
      title={data.title}
      icon={
        <Compass
          size={25}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
    >
      {/* QUICK ACCESS ITEMS */}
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
        />
      ))}
    </WhiteCard>
  );
}