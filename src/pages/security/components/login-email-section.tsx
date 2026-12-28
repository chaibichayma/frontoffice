import { Mail, Pencil, Info } from 'lucide-react';

import { WhiteCard } from '../../../components/common/whitecard';
import { HistorySection } from '../../../components/common/historysection';
import { AppButton } from '../../../components/common/appbutton';
import { InfoBanner } from '../../../components/common/infobanner';

import { loginEmailData } from '../data/login-email.data';

import type { LoginEmailSectionProps } from '../types/login-email.types';

export function LoginEmailSection({
  data = loginEmailData,
  onChangeEmail,
}: LoginEmailSectionProps) {
  return (
    <WhiteCard
      showHeader={false}
      padding="lg"
      contentClassName="!pt-5"
    >
      <HistorySection
        title={
          <div className="flex items-center gap-3">
            <Mail
              size={25}
              className="shrink-0 text-[#29346F] dark:text-blue-400"
            />
            <span>{data.title}</span>
          </div>
        }
        description={
          <span className="text-lg sm:text-xl font-medium">
            <span className="font-bold text-[#29346F] dark:text-blue-400">
  {data.email}
</span>
            <span className="block mt-1 text-[#64748B] dark:text-gray-400">
              {data.description}
            </span>
          </span>
        }
        action={
          <AppButton
            variant="outline"
            size="lg"
            icon={<Pencil size={19} />}
            onClick={onChangeEmail}
          >
            {data.buttonLabel}
          </AppButton>
        }
        divider={false}
        gap="none"
        headerClassName="pb-5"
      >
        <InfoBanner
          message={data.info}
          icon={<Info size={20} />}
          className="items-start"
        />
      </HistorySection>
    </WhiteCard>
  );
}