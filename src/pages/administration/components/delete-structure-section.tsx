
import {
  AlertTriangle,
  UsersRound,
  Package,
  MessageSquare,
  X,
} from 'lucide-react';

import { DetailsCard } from '@/components/common/detailscard';
import { InfoBanner } from '@/components/common/infobanner';
import { ColoredText } from '@/components/common/coloredtext';
import { AppButton } from '@/components/common/appbutton';

import { deleteStructureData } from '../data/delete-structure.data';

import type { DeleteStructureSectionProps } from '../types/delete-structure.types';

const consequenceIcons = {
  members: UsersRound,
  products: Package,
  messaging: MessageSquare,
};

export function DeleteStructureSection({
  data = deleteStructureData,
  onDelete,
}: DeleteStructureSectionProps) {
  return (
    <DetailsCard
      title={data.title}
      icon={<AlertTriangle size={23} />}
      contentClassName="!pt-0"
      footer={
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <ColoredText>
            {data.footerMessage}
          </ColoredText>

          <AppButton
            variant="danger"
            onClick={onDelete}
            icon={<X size={19} />}
          >
            {data.buttonLabel}
          </AppButton>
        </div>
      }
    >
      <div className="flex flex-col gap-3">
        {/* DESCRIPTION */}
        <p className="text-sm font-medium leading-relaxed text-[#52617D] dark:text-gray-300 sm:text-base">
          {data.description}
        </p>

        {/* CONSEQUENCES */}
        <div className="flex flex-col gap-2">
          {data.consequences.map((item) => {
            const Icon =
              consequenceIcons[item.id as keyof typeof consequenceIcons];

            return (
              <InfoBanner
                key={item.id}
                message={item.message}
                icon={<Icon size={18} />}
              />
            );
          })}
        </div>
      </div>
    </DetailsCard>
  );
}
