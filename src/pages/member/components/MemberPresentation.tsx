
import { UserRound } from 'lucide-react';

import { WhiteCard } from '@/components/common/whitecard';
import { MemberPresentationData } from '../types/member.types';
import { cn } from '@/lib/utils';

interface MemberPresentationProps {
  presentation: MemberPresentationData;
  className?: string;
}

export function MemberPresentation({
  presentation,
  className,
}: MemberPresentationProps) {
  return (
    <WhiteCard
      title={presentation.title}
      icon={<UserRound />}
      padding="md"
      showHeader
      className={cn(
  'rounded-2xl border border-[#E1E6F0] shadow-sm dark:border-gray-700',
  className,
)}
      headerClassName="!px-6 !pt-5 !pb-2 sm:!px-8"
      contentClassName="!px-6 !pt-2 !pb-5 sm:!px-8 sm:!pb-6"
    >
      <p className="text-sm font-normal leading-7 text-[#52617D] dark:text-gray-300 sm:text-base lg:text-lg">
        {presentation.description}
      </p>
    </WhiteCard>
  );
}
