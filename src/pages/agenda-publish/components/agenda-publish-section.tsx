import { Handshake } from 'lucide-react';

import type { AgendaPublishSectionProps } from '../types/agenda-publish.types';
import { agendaPublishData } from '../data/agenda-publish.data';

import { PageHeader } from '../../../components/common/pageheader';
import { InfoNote } from '../../../components/common/infonote';
import { AppButton } from '../../../components/common/appbutton';
import { PublishAgendaSection } from './publish-agenda-section';
import { PublishedEventsSection } from './published-events-section';


export function AgendaPublishSection({
  data = agendaPublishData,
  onRequestB2B,
}: AgendaPublishSectionProps) {
  return (
    <div className="w-full min-w-0 space-y-6">
      {/* PAGE HEADER */}
      <PageHeader
        title={data.title}
        description={data.description}
        className="mb-0"
      />

      {/* INFORMATION NOTE */}
      <InfoNote
        variant="danger"
        title={data.noteTitle}
        description={data.noteDescription}
        action={
          <AppButton
            variant="outline"
            size="lg"
            icon={<Handshake size={20} />}
            onClick={onRequestB2B}
          >
            {data.actionLabel}
          </AppButton>
        }
        className="!gap-4"
      />

{/* PUBLICATION FORM + PUBLISHED EVENTS */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
  <PublishAgendaSection />
  <PublishedEventsSection />
</div>
    </div>
  );
}