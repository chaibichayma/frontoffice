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
            label={data.deleteButtonLabel}
            size="lg"
            icon={<X size={20} />}
            onClick={onDelete}
          />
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
          />
        ))}
      </div>

      {/* WARNING */}
      <InfoNote
        variant="warning"
        icon={<KeyRound size={26} />}
        title={data.warningTitle}
        description={data.warningDescription}
      />
    </DetailsCard>
  );
}