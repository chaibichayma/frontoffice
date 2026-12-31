
import { ShieldCheck } from 'lucide-react';

import { WhiteCard } from '../../../components/common/whitecard';
import { MemberCard } from '../../../components/common/membercard';
import { AppButton } from '../../../components/common/appbutton';

import type {
  PersonalDataInfoSectionProps,
} from '../types/personal-data-info.types';

import { personalDataInfoData } from '../data/personal-data-info.data';

export function PersonalDataInfoSection({
  data = personalDataInfoData,
  onOpenPrivacyPolicy,
}: PersonalDataInfoSectionProps) {
  return (
    <WhiteCard
      title={data.title}
      icon={
        <ShieldCheck
          size={23}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      padding="md"
      headerClassName="!pb-3"
      contentClassName="!pt-0"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {data.items.map((item) => (
          <MemberCard
            key={item.id}
            title={
              <div className="flex items-center gap-2.5">
                <span className="shrink-0 text-[#29346F] dark:text-blue-400">
                  {item.icon}
                </span>
                <span>{item.title}</span>
              </div>
            }
            description={item.description}
          />
        ))}
      </div>

      <div className="mt-3">
        <AppButton
          variant="link"
          label={data.privacyPolicyLabel}
          size="md"
          onClick={onOpenPrivacyPolicy}
        />
      </div>
    </WhiteCard>
  );
}
