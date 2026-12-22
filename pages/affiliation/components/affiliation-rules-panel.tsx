
import { InfoPanel } from '@/components/common/info-panel';

import {
  affiliationRulesData,
  affiliationRulesHeaderIcon,
} from '../data/affiliation-rules.data';

export function AffiliationRulesPanel() {
  return (
    <InfoPanel
      title={affiliationRulesData.title}
      icon={affiliationRulesHeaderIcon}
      variant="list"
      items={affiliationRulesData.rules}
      className="h-full"
    />
  );
}
