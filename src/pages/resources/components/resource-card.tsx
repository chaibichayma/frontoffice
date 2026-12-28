import { FileText, Lock } from 'lucide-react';

import { cn } from '@/lib/utils';

import { WhiteCard } from '../../../components/common/whitecard';
import { StatusBadge } from '../../../components/common/statusbadge';
import { AppButton } from '../../../components/common/appbutton';
import { InlineMeta } from '../../../components/common/inline-meta';

import type { Resource } from '../types/resource.types';

interface ResourceCardProps {
  resource: Resource;
  className?: string;
}

export function ResourceCard({
  resource,
  className,
}: ResourceCardProps) {
  const {
    image,
    imageAlt,
    type,
    typeVariant = 'info',
    format,
    formatVariant = 'neutral',
    title,
    description,
    metaItems,
    buttonLabel = 'Voir la ressource',
    to,
    onClick,
    isLocked = true,
  } = resource;

  return (
    <WhiteCard
      padding="md"
      className={cn(
        'w-full min-w-0 overflow-hidden',
        'border border-[#DCE3ED] bg-white',
        'shadow-sm transition-all duration-200',
        'hover:-translate-y-0.5 hover:shadow-md',
        'dark:border-gray-700 dark:bg-[#1F2937]',
        className,
      )}
      contentClassName="w-full min-w-0"
      showHeader={false}
    >
      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:gap-5">
        {/* IMAGE */}
        <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-xl bg-[#EAF1FA] sm:h-[170px] sm:w-[170px]">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="size-full object-cover"
          />

          {/* FORMAT BADGE */}
          <div className="absolute bottom-3 left-3">
            <StatusBadge
              variant={formatVariant}
              size="sm"
              icon={<FileText size={15} />}
              className="!rounded-lg !bg-white !text-[#293B70] shadow-sm"
            >
              {format.split(' · ')[0]}
            </StatusBadge>
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* BADGES */}
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge variant={typeVariant} size="sm">
              {type}
            </StatusBadge>

            <StatusBadge variant={formatVariant} size="sm">
              {format}
            </StatusBadge>
          </div>

          {/* TITLE */}
          <h3 className="mt-3 break-words text-lg font-extrabold leading-snug text-[#171F45] dark:text-white sm:text-xl">
            {title}
          </h3>

          {/* DESCRIPTION */}
          <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-gray-300 sm:text-base">
            {description}
          </p>

          {/* METADATA */}
          <InlineMeta
            items={metaItems}
            className="mt-3 gap-x-3 gap-y-2 text-sm sm:text-base"
          />

          {/* ACTION */}
          <div className="mt-4 flex justify-start sm:mt-auto sm:justify-end">
            <AppButton
              variant="link"
              size="md"
              to={to}
              onClick={onClick}
              icon={
                isLocked
                  ? <Lock size={17} />
                  : undefined
              }
              className="!px-0 font-bold text-[#34729F] dark:text-blue-300"
            >
              {buttonLabel}
            </AppButton>
          </div>
        </div>
      </div>
    </WhiteCard>
  );
}