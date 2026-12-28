import {
  UsersRound,
  MessageSquare,
  Pencil,
  Download,
  UserRound,
} from 'lucide-react';

import { InfoBanner } from '../../../../components/common/infobanner';
import { AppButton } from '../../../../components/common/appbutton';
import { PastEventContact, PastEventContactsData } from '../types/past-event-detail.types';
import { DetailsCard } from '../../../../components/common/detailscard';
import { HistorySection } from '../../../../components/common/historysection';


interface PastEventContactsSectionProps {
  data: PastEventContactsData;
  onWriteContact?: (contact: PastEventContact) => void;
  onEditNote?: (contact: PastEventContact) => void;
}

export function PastEventContactsSection({
  data,
  onWriteContact,
  onEditNote,
}: PastEventContactsSectionProps) {
  const handleExport = () => {
    const headers = [
      'Nom',
      'Organisation',
      'Date de rencontre',
      'Mode de rencontre',
      'Note privée',
    ];

    const rows = data.contacts.map((contact) => [
      contact.name,
      contact.company,
      contact.meetingDate,
      contact.meetingMode,
      contact.privateNote,
    ]);

    const escapeCSV = (value: string) =>
      `"${String(value).replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(escapeCSV).join(';'),
      ...rows.map((row) => row.map(escapeCSV).join(';')),
    ].join('\n');

    // BOM pour assurer une bonne lecture des accents dans Excel
    const blob = new Blob(
      ['\uFEFF' + csvContent],
      { type: 'text/csv;charset=utf-8;' },
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'mes-contacts.csv';
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <DetailsCard
      title="Mes contacts"
      description="Les personnes rencontrées, avec votre note privée."
      icon={
        <UsersRound
          size={24}
          className="text-[#293B70] dark:text-blue-400"
        />
      }
      padding="md"
      className="max-w-full"
      headerClassName="!px-5 !pt-5 !pb-3 sm:!px-6"
      contentClassName="!px-5 !pt-0 !pb-5 sm:!px-6"
      showFooter
      footer={
        <div className="flex flex-col gap-4">
          <InfoBanner
            message="Vos notes ne sont visibles que de vous."
            className="!items-center !gap-2 !text-base sm:!text-lg"
            iconClassName="!hidden"
            textClassName="!font-medium !text-[#64748B] dark:!text-gray-300"
          />

          <div>
            <AppButton
              variant="outline"
              size="lg"
              icon={<Download size={19} />}
              onClick={handleExport}
              className="!min-h-[52px]"
            >
              Exporter (Excel)
            </AppButton>
          </div>
        </div>
      }
      footerClassName="!px-5 !py-5 sm:!px-6"
    >
      <HistorySection
        divider
        gap="none"
        contentClassName="!gap-0"
      >
        {data.contacts.map((contact) => (
          <div
            key={contact.id}
            data-history-item
            className="flex min-w-0 items-start gap-3 border-b border-[#E1E6F0] py-4 last:border-b-0 dark:border-gray-700"
          >
            {/* AVATAR */}
            <div className="mt-1 flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#EEF1F6] dark:bg-gray-700">
              <UserRound
                size={27}
                className="text-[#AAB3C2] dark:text-gray-400"
                fill="currentColor"
                strokeWidth={1.5}
              />
            </div>

            {/* CONTACT INFORMATION */}
            <div className="min-w-0 flex-1">
              <h3 className="break-words text-lg sm:text-xl font-bold text-[#171F45] dark:text-white">
                {contact.name}
              </h3>

              <p className="mt-0.5 text-base sm:text-lg font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
                {contact.company} · {contact.meetingDate}
              </p>

              {/* PRIVATE NOTE */}
              <div className="mt-2 rounded-xl bg-[#F0F3FA] px-4 py-4 dark:bg-gray-800">
                <p className="text-base sm:text-lg italic font-medium leading-relaxed text-[#52617D] dark:text-gray-300">
                  {contact.privateNote}
                </p>
              </div>

              {/* ACTIONS */}
              <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-3">
                <AppButton
                  variant="link"
                  size="md"
                  icon={<MessageSquare size={19} />}
                  onClick={() => onWriteContact?.(contact)}
                  className="!px-0 !text-base sm:!text-lg"
                >
                  Écrire
                </AppButton>

                <AppButton
                  variant="link"
                  size="md"
                  icon={<Pencil size={19} />}
                  onClick={() => onEditNote?.(contact)}
                  className="!px-0 !text-base sm:!text-lg"
                >
                  Note
                </AppButton>
              </div>
            </div>
          </div>
        ))}
      </HistorySection>
    </DetailsCard>
  );
}