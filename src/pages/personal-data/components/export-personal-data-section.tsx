import { Download } from 'lucide-react';

import { DetailsCard } from '../../../components/common/detailscard';
import { HistorySection, HistoryItem } from '../../../components/common/historysection';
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
          size={25}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      padding="lg"
      contentClassName="pt-2"
      footer={
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <ColoredText
            variant="muted"
            size="lg"
            text={data.footerMessage}
          />

          <AppButton
            variant="primary"
            size="lg"
            icon={<Download size={20} />}
            onClick={onPrepareExport}
            className="w-full sm:w-auto"
          >
            {data.buttonLabel}
          </AppButton>
        </div>
      }
    >
      <HistorySection
        divider={false}
        gap="none"
        headerClassName="hidden"
      >
        <HistoryItem
          title={data.lastExport.title}
          description={data.lastExport.description}
          avatar={
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#EAF0F6] text-[#29346F] dark:bg-gray-700 dark:text-blue-400">
              {data.lastExport.icon}
            </div>
          }
          className="!py-2"
        />
      </HistorySection>
    </DetailsCard>
  );
}