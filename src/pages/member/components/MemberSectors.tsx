
import { Layers3 } from 'lucide-react';

import { WhiteCard } from '@/components/common/whitecard';
import { StatusBadge } from '@/components/common/statusbadge';


import { cn } from '@/lib/utils';
import { MemberSectorsData } from '../types/member.types';

interface MemberSectorsProps {
  sectors: MemberSectorsData;
  className?: string;
}

export function MemberSectors({
  sectors,
  className,
}: MemberSectorsProps) {
  return (
    <WhiteCard
      title={sectors.title}
      icon={<Layers3 />}
      padding="md"
      className={cn(
        'rounded-2xl border border-[#E1E6F0] shadow-sm',
        'dark:border-gray-700',
        className,
      )}
      headerClassName="!px-6 !pt-5 !pb-2 sm:!px-8"
      contentClassName="!px-6 !pt-2 !pb-6 sm:!px-8 sm:!pb-7"
    >
      <div className="flex flex-wrap items-center gap-2.5">
        {sectors.sectors.map((sector) => (
          <StatusBadge
            key={sector.name}
            variant={sector.isPrimary ? 'primary' : 'neutral'}
            size="lg"
            className={cn(
              sector.isPrimary,
            )}
          >
            <span>{sector.name}</span>

            {sector.isPrimary && (
              <span className="ml-1 rounded-full bg-white/20 px-2 py-1 text-[11px] font-bold">
                Principal
              </span>
            )}
          </StatusBadge>
        ))}
      </div>
    </WhiteCard>
  );
}
