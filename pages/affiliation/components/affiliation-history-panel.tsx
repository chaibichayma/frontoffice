
import { Clock } from 'lucide-react';

import { InfoPanel } from '@/components/common/info-panel';

import { affiliationHistoryData } from '../data/affiliation-history.data';

export function AffiliationHistoryPanel() {
  return (
    <InfoPanel
      title={affiliationHistoryData.title}
      icon={<Clock size={25} />}
      variant="timeline"
      items={affiliationHistoryData.items}
      className="h-full"
    />
  );
}
