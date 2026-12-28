
import { Download, FileText } from 'lucide-react';

import type { EventDocument } from '../types/event-detail.types';
import { eventDocuments } from '../data/event-detail.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { MemberCard } from '../../../../components/common/membercard';

interface EventDocumentsSectionProps {
  documents?: EventDocument[];
}

export function EventDocumentsSection({
  documents = eventDocuments,
}: EventDocumentsSectionProps) {
  return (
    <WhiteCard
      padding="lg"
      showHeader={false}
      contentClassName="!px-5 !pb-6 !pt-8 sm:!px-6 sm:!pb-7 sm:!pt-9 lg:!px-7"
    >
      {/* HEADER */}
      <div className="mb-6 flex items-center gap-3">
        <Download
          size={27}
          strokeWidth={2}
          className="shrink-0 text-[#356A9A] dark:text-blue-400"
        />

        <h2 className="text-2xl font-bold text-[#293B70] dark:text-white sm:text-3xl">
          Documents
        </h2>
      </div>

      {/* DOCUMENTS LIST */}
      {documents.length === 0 ? (
        <p className="text-base font-medium text-[#64748B] dark:text-gray-400">
          Aucun document disponible pour le moment.
        </p>
      ) : (
        <div className="flex min-w-0 flex-col gap-3">
          {documents.map((document) => (
            <MemberCard
              key={document.id}
              title={document.title}
              subtitle={`${document.format} · ${document.pages} pages · ${document.size}`}
              leading={
                <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#EDF3FA] dark:bg-gray-700">
                  <FileText
                    size={26}
                    className="text-[#29346F] dark:text-blue-300"
                  />
                </div>
              }
              actionLabel="Télécharger"
              actionIcon={<Download size={19} />}
              actionVariant="outline"
              actionSize="lg"
              onAction={() => {
                window.open(document.fileUrl, '_blank');
              }}
              className="!min-h-0 !flex-row !items-center !gap-3 !rounded-2xl !p-3 sm:!gap-4 sm:!p-4"
              titleClassName="!text-lg sm:!text-xl"
              subtitleClassName="!mt-1 !text-base sm:!text-lg"
              actionClassName="!min-h-[52px] !px-4 sm:!px-5"
            />
          ))}
        </div>
      )}
    </WhiteCard>
  );
}
