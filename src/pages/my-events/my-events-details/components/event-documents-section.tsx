
import { FileText, Download } from 'lucide-react';

import type { EventDocumentsData } from '../types/event-documents.types';
import { eventDocumentsData } from '../data/event-documents.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { MemberCard } from '../../../../components/common/membercard';

interface EventDocumentsSectionProps {
  data?: EventDocumentsData;
  onDownload?: (documentId: number) => void;
}

export function EventDocumentsSection({
  data = eventDocumentsData,
  onDownload,
}: EventDocumentsSectionProps) {
  return (
    <WhiteCard
      padding="md"
      className="border-[#E1E6F0] dark:border-gray-700"
      contentClassName="!pt-0"
      title={
        <div className="flex items-center gap-3">
          <FileText
            size={25}
            className="shrink-0 text-[#29346F] dark:text-blue-400"
          />
          <span>{data.title}</span>
        </div>
      }
    >
      {/* DOCUMENTS LIST */}
      <div className="flex min-w-0 flex-col gap-3">

        {data.documents.map((document) => (
          <MemberCard
            key={document.id}
            title={
              <div className="flex min-w-0 items-center gap-3">
                <FileText
                  size={23}
                  className="shrink-0 text-[#29346F] dark:text-blue-400"
                />

                <span className="min-w-0 break-words">
                  {document.name}
                </span>
              </div>
            }
            subtitle={
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{document.format}</span>
                <span>·</span>
                <span>{document.size}</span>

                {document.updatedAt && (
                  <>
                    <span>·</span>
                    <span>{document.updatedAt}</span>
                  </>
                )}
              </div>
            }
            actionLabel="Télécharger"
            actionIcon={<Download size={21} />}
            actionVariant="link"
            actionSize="lg"
            onAction={() => onDownload?.(document.id)}
            className="
              !min-h-0 !flex-row !items-center !gap-3
              !rounded-xl !p-3 sm:!p-4
              [&>div:first-child]:flex-1
              [&>div:first-child]:min-w-0
            "
            titleClassName="!text-lg sm:!text-xl"
            subtitleClassName="!text-base sm:!text-lg"
            actionClassName="!mt-0 !shrink-0 !text-base sm:!text-lg"
          />
        ))}

      </div>
    </WhiteCard>
  );
}
