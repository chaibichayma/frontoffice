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
          size={24}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      padding="lg"
      contentClassName="pt-2"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {data.items.map((item) => (
          <MemberCard
            key={item.id}
            title={
              <div className="flex items-center gap-3">
                <span className="shrink-0 text-[#29346F] dark:text-blue-400">
                  {item.icon}
                </span>
                <span>{item.title}</span>
              </div>
            }
            description={item.description}
            className="!min-h-0 !justify-start !rounded-xl !p-4 sm:!p-5"
            titleClassName="text-lg sm:text-xl"
          />
        ))}
      </div>

      <div className="mt-4">
        <AppButton
          variant="link"
          size="md"
          onClick={onOpenPrivacyPolicy}
          className="!h-auto !whitespace-normal !text-left"
        >
          {data.privacyPolicyLabel}
        </AppButton>
      </div>
    </WhiteCard>
  );
}