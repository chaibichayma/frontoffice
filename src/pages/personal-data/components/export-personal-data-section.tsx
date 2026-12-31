
import { Download } from 'lucide-react';

import { DetailsCard } from '../../../components/common/detailscard';
import {
  HistorySection,
  HistoryItem,
} from '../../../components/common/historysection';
import { ColoredText } from '../../../components/common/coloredtext';
import { AppButton } from '../../../components/common/appbutton';

import type {
  ExportPersonalDataSectionProps,
} from '../types/export-personal-data.types';

import { exportPersonalDataData } from '../data/export-personal-data.data';

export function ExportPersonalDataSection({
  data = exportPersonalDataData,
  onPrepareExport,
}: ExportPersonalDataSectionProps) {
  return (
    <DetailsCard
      title={data.title}
      description={data.description}
      icon={
        <Download
          size={24}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      padding="md"
      contentClassName="!pt-2 !pb-3"
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <ColoredText
            variant="muted"
            size="lg"
            text={data.footerMessage}
          />

          <AppButton
            variant="primary"
            label={data.buttonLabel}
            size="lg"
            icon={<Download size={19} />}
            onClick={onPrepareExport}
          />
        </div>
      }
    >
      <HistorySection
        divider={false}
        gap="none"
        className="!rounded-none !bg-transparent dark:!bg-transparent"
        headerClassName="hidden"
        contentClassName="!gap-0"
      >
        <HistoryItem
          title={data.lastExport.title}
          description={data.lastExport.description}
          avatar={
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#EAF0F6] text-[#29346F] dark:bg-gray-700 dark:text-blue-400 sm:size-11">
              {data.lastExport.icon}
            </div>
          }
          className="!items-center !gap-3 !py-2 sm:!gap-4"
          contentClassName="!min-w-0"
        />
      </HistorySection>
    </DetailsCard>
  );
}
