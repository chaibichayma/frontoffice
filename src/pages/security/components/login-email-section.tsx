
import { Mail, Pencil, Info } from 'lucide-react';

import { WhiteCard } from '../../../components/common/whitecard';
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
      title={data.title}
      icon={
        <Mail
          size={24}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      padding="md"
      headerClassName="!pb-3"
      contentClassName="!pt-0"
    >
      <div className="flex min-w-0 flex-col gap-4">
        {/* EMAIL AND DESCRIPTION */}
        <div className="min-w-0">
          <p className="break-words text-base font-bold leading-relaxed text-[#29346F] dark:text-blue-400 sm:text-lg">
            {data.email}
          </p>

          <p className="mt-1 text-base font-normal leading-relaxed text-[#64748B] dark:text-gray-400 sm:text-lg">
            {data.description}
          </p>
        </div>

        {/* CHANGE EMAIL BUTTON */}
        <div>
          <AppButton
            variant="outline"
            label={data.buttonLabel}
            size="lg"
            icon={<Pencil size={19} />}
            onClick={onChangeEmail}
          />
        </div>

        {/* INFORMATION */}
        <InfoBanner
          message={data.info}
          icon={<Info size={18} />}
        />
      </div>
    </WhiteCard>
  );
}
