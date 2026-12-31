
import { Share2, LockKeyhole, Linkedin } from 'lucide-react';

import { WhiteCard } from '@/components/common/whitecard';


import { cn } from '@/lib/utils';
import { MemberSocialPrivacySection } from '../types/member.types';

interface MemberSocialPrivacyProps {
  data: MemberSocialPrivacySection;
  className?: string;
}

export function MemberSocialPrivacy({
  data,
  className,
}: MemberSocialPrivacyProps) {
  return (
    <div className={cn('flex min-w-0 flex-col gap-5', className)}>

      {/* SOCIAL NETWORKS CARD */}
      <WhiteCard
        title={data.socialTitle}
        icon={<Share2 />}
        padding="md"
        className="rounded-2xl border border-[#E1E6F0] shadow-sm dark:border-gray-700"
        headerClassName="!px-6 !pt-5 !pb-3"
        contentClassName="!px-6 !pt-0 !pb-6"
      >
        <div className="flex flex-wrap items-center gap-3">

          {data.socialLinks.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visiter ${social.platform}`}
              title={social.platform}
              className={cn(
                'flex size-12 items-center justify-center',
                'rounded-full bg-[#EAF1FA]',
                'text-[#293B70]',
                'transition-colors duration-200',
                'hover:bg-[#DCE7F5] hover:text-[#1B2454]',
                'focus-visible:outline-none focus-visible:ring-2',
                'focus-visible:ring-[#34749C]',
                'dark:bg-gray-700 dark:text-blue-300',
                'dark:hover:bg-gray-600',
              )}
            >
              {social.icon === 'linkedin' && (
                <Linkedin size={19} strokeWidth={2.2} />
              )}
            </a>
          ))}

        </div>
      </WhiteCard>

      {/* PRIVACY CARD */}
      <WhiteCard
        title={data.privacy.title}
        icon={<LockKeyhole />}
        padding="md"
        className="rounded-2xl border border-[#E1E6F0] shadow-sm dark:border-gray-700"
        headerClassName="!px-6 !pt-5 !pb-3"
        contentClassName="!px-6 !pt-0 !pb-6"
      >
        <p className="text-sm font-normal leading-7 text-[#52617D] dark:text-gray-300 sm:text-base lg:text-lg">
          {data.privacy.description}
        </p>
      </WhiteCard>

    </div>
  );
}
