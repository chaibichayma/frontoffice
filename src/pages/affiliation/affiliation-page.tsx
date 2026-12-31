
import { PageHeader } from '../../components/common/pageheader';

import { AffiliationCurrentCard } from './components/affiliation-current-card';
import { AffiliationHistoryPanel } from './components/affiliation-history-panel';
import { AffiliationRulesPanel } from './components/affiliation-rules-panel';

import { currentAffiliation } from './data/affiliation.data';

export function AffiliationPage() {
  const handleLeaveAffiliation = () => {
    // Ajouter ici la confirmation et le traitement du retrait.
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* PAGE HEADER */}
      <PageHeader
        title="Mon affiliation"
        description="Votre rattachement à une structure : un seul à la fois."
      />

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.4fr_1fr]">

        {/* LEFT COLUMN */}
        <div className="min-w-0">
          <AffiliationCurrentCard
            affiliation={currentAffiliation}
            onLeave={handleLeaveAffiliation}
          />
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex min-w-0 flex-col gap-6">
          <AffiliationRulesPanel />

          <AffiliationHistoryPanel />
        </div>

      </div>
    </div>
  );
}
