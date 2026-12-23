import { PageHeader } from '../../../components/common/pageheader';
import { WhiteCard } from '../../../components/common/whitecard';
import { InfoBanner } from '../../../components/common/infobanner';

import { eventRequestData } from '../data/event-request.data';
import { ProcessStepCard } from '../../../components/common/processstepcard';
import { EventRequestFormSection } from './event-request-form-section';
import { MyEventRequestsSection } from './my-event-requests-section';

export function EventRequestSection() {
  const data = eventRequestData;

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Page Header */}
      <PageHeader
        title={data.title}
        description={data.description}
        className="mb-0"
      />

      {/* Process Steps */}
      <WhiteCard
        title={data.cardTitle}
        padding="lg"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {data.steps.map((step) => (
  <ProcessStepCard
    key={step.id}
    step={step.id}
    title={step.title}
    description={step.description}
    actor={step.actor}
    icon={step.icon}
    variant={step.variant}
  />
))}
        </div>
        <InfoBanner message={data.information} />
      </WhiteCard>

      {/* Information Banner */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.9fr)]">
  {/* À gauche : Formulaire */}
  <EventRequestFormSection
    onSubmit={(data) => {
      console.log('Demande envoyée :', data);
    }}
  />

  {/* À droite : Mes demandes */}
  <MyEventRequestsSection />
</div>
      
    </div>
    
  );
}