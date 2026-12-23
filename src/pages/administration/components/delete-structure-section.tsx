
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
      footer={
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
      <div className="space-y-5">

        {/* DESCRIPTION */}
        <p className="text-base font-medium leading-relaxed text-[#52617D] dark:text-gray-300 sm:text-lg">
          {data.description}
        </p>

        {/* CONSEQUENCES */}
        <div className="space-y-3">
          {data.consequences.map((item) => {
            const Icon = consequenceIcons[item.id as keyof typeof consequenceIcons];

            return (
              <InfoBanner
                key={item.id}
                message={item.message}
                icon={<Icon size={19} />}
                className="items-start text-base sm:text-lg"
                iconClassName="text-[#36749A] dark:text-blue-400"
                textClassName="font-medium"
              />
            );
          })}
        </div>

      </div>
    </DetailsCard>
  );
}
