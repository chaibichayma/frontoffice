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
      className="border-[#E1E6F0] dark:border-gray-700"
      headerClassName="!pb-3"
      contentClassName="!pt-0"
      title="Documents"
      icon={
        <Download
          size={27}
          strokeWidth={2}
          className="text-[#356A9A] dark:text-blue-400"
        />
      }
    >
      {/* DOCUMENTS LIST */}
      {documents.length === 0 ? (
        <p className="text-sm font-medium text-[#64748B] dark:text-gray-400">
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
            />
          ))}
        </div>
      )}
    </WhiteCard>
  );
}