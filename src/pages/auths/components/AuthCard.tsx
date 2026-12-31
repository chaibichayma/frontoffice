import type { ReactNode } from 'react';
import { WhiteCard } from '@/components/common/whitecard';

const LOGO = '/media/logo-bcd.png';

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthCard({
  title,
  subtitle,
  children,
}: AuthCardProps) {
  return (
    <WhiteCard
      padding="lg"
      className="rounded-xl border-[#E5E9E5] bg-white shadow-md dark:border-gray-700"
      contentClassName="!p-6 sm:!p-8"
    >
      <div className="mb-6 flex flex-col items-center text-center">
        <img
          src={LOGO}
          alt="UTSS"
          className="mb-3 size-[100px] object-contain"
        />

        <h2 className="mt-4 text-2xl font-bold text-[#202B24] dark:text-white sm:text-3xl">
          {title}
        </h2>

        <p className="mt-1 text-sm text-[#7B857E] dark:text-gray-400">
          {subtitle}
        </p>
      </div>

      {children}
    </WhiteCard>
  );
}