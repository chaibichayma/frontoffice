import {
  AlertTriangle,
  KeyRound,
  X,
} from 'lucide-react';

import type { DeleteAccountSectionProps } from '../types/delete-account.types';
import { deleteAccountData } from '../data/delete-account.data';
import { DetailsCard } from '../../../components/common/detailscard';
import { ColoredText } from '../../../components/common/coloredtext';
import { AppButton } from '../../../components/common/appbutton';
import { InfoBanner } from '../../../components/common/infobanner';
import { InfoNote } from '../../../components/common/infonote';


export function DeleteAccountSection({
  data = deleteAccountData,
  onDelete,
}: DeleteAccountSectionProps) {
  return (
    <DetailsCard
      title={data.title}
      description={data.description}
      icon={
        <AlertTriangle
          size={26}
          className="text-[#293B70] dark:text-amber-400"
        />
      }
      padding="lg"
      headerClassName="!pb-2"
      contentClassName="!pt-0 space-y-2"
      footer={
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <ColoredText
            text={data.footerMessage}
            variant="muted"
            size="lg"
          />

          <AppButton
            variant="outline"
            size="lg"
            icon={<X size={20} />}
            onClick={onDelete}
            className="!border-[#E3B6BC] !text-[#A12B3A] hover:!bg-red-50 dark:!border-red-800 dark:!text-red-400 dark:hover:!bg-red-950/30"
          >
            {data.deleteButtonLabel}
          </AppButton>
        </div>
      }
    >
      {/* INFORMATIONS */}
      <div className="space-y-2">
        {data.items.map((item) => (
          <InfoBanner
            key={item.id}
            icon={item.icon}
            message={item.message}
            className="items-start"
            iconClassName="mt-1 text-[#356A9A]"
          />
        ))}
      </div>

      {/* WARNING */}
      <InfoNote
        variant="warning"
        icon={<KeyRound size={26} />}
        title={data.warningTitle}
        description={data.warningDescription}
        className="mt-5"
      />
    </DetailsCard>
  );
}