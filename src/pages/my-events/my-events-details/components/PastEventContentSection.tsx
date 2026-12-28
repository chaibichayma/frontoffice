
import {
  Info,
  FileText,
  Download,
  ExternalLink,
} from 'lucide-react';

import { WhiteCard } from '../../../../components/common/whitecard';
import { NumberTitle } from '../../../../components/common/number-title';
import { InfoBanner } from '../../../../components/common/infobanner';
import { PersonAppointmentRow } from '../../../../components/common/person-appointment-row';
import { AppButton } from '../../../../components/common/appbutton';

import type {
  PastEventDetailData,
  PastEventDocument,
} from '../types/past-event-detail.types';

interface PastEventContentSectionProps {
  data: PastEventDetailData;
}

export function PastEventContentSection({
  data,
}: PastEventContentSectionProps) {
  const handleDownload = (document: PastEventDocument) => {
    window.open(
      document.downloadUrl,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <div className="w-full min-w-0 space-y-6">

      {/* CE QUI S'EST PASSÉ */}
      <WhiteCard
        padding="lg"
        showHeader={false}
        contentClassName="!p-0"
      >
        <div className="space-y-6 px-5 py-6 sm:px-7 sm:py-7">

          {/* HEADER */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex min-w-0 items-center gap-3">
              <Info
                size={25}
                className="shrink-0 text-[#293B70] dark:text-blue-400"
              />

              <h2 className="text-xl font-bold text-[#171F45] dark:text-white sm:text-2xl">
                Ce qui s'est passé
              </h2>
            </div>

            <AppButton
              variant="link"
              size="md"
              icon={<ExternalLink size={19} />}
              iconPosition="right"
              to={data.eventPageUrl}
              className="!justify-start !text-base sm:!justify-center sm:!text-lg"
            >
              Page de l’événement
            </AppButton>

          </div>

          {/* STATISTICS */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">

            {data.statistics.map((statistic) => (
              <NumberTitle
                key={statistic.label}
                number={statistic.number}
                title={statistic.label}
                className="!gap-x-1"
                numberClassName="!text-2xl sm:!text-3xl"
                titleClassName="!text-base sm:!text-lg !font-medium"
              />
            ))}

          </div>

          {/* DESCRIPTION */}
          <InfoBanner
            icon={<Info size={19} />}
            message={data.description}
            className="!items-start !gap-2 !bg-transparent !p-0"
            iconClassName="!hidden"
            textClassName="!text-base !font-medium !leading-relaxed !text-[#52617D] sm:!text-lg dark:!text-gray-300"
          />

        </div>
      </WhiteCard>

      {/* DOCUMENTS */}
      <WhiteCard
        padding="lg"
        showHeader={false}
        contentClassName="!p-0"
      >
        <div className="space-y-5 px-5 py-6 sm:px-7 sm:py-7">

          {/* HEADER */}
          <div className="flex items-center gap-3">

            <FileText
              size={25}
              className="shrink-0 text-[#293B70] dark:text-blue-400"
            />

            <h2 className="text-xl font-bold text-[#171F45] dark:text-white sm:text-2xl">
              Documents
            </h2>

          </div>

          {/* DOCUMENT LIST */}
          {data.documents.length === 0 ? (
            <p className="py-3 text-base font-medium text-[#64748B] dark:text-gray-400">
              Aucun document disponible pour cet événement.
            </p>
          ) : (
            <div className="flex flex-col gap-3">

              {data.documents.map((document) => (
                <PersonAppointmentRow
                  key={document.id}
                  name={document.name}
                  description={`${document.format} · ${document.size}`}
                  initials="PDF"
                  avatarClassName="!size-11 !rounded-lg !bg-[#F0F3FA] dark:!bg-gray-700"
                  nameClassName="!text-base sm:!text-lg"
                  descriptionClassName="!text-sm sm:!text-base !font-medium"
                  className="!rounded-xl !px-3 !py-3 sm:!px-4"
                  action={
                    <AppButton
                      variant="link"
                      size="md"
                      icon={<Download size={20} />}
                      onClick={() => handleDownload(document)}
                      className="!px-1 !text-sm sm:!text-base"
                    >
                      Télécharger
                    </AppButton>
                  }
                />
              ))}

            </div>
          )}

        </div>
      </WhiteCard>

    </div>
  );
}
