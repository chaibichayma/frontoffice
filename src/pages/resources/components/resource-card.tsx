
import { FileText, Lock, Video } from 'lucide-react';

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

  const isVideo = format.toLowerCase().includes('vidéo');

  return (
    <WhiteCard
      padding="lg"
      showHeader={false}
      className={cn(
        'w-full min-w-0 overflow-hidden',
        'rounded-2xl border border-[#DCE3ED]',
        'bg-white shadow-sm',
        'transition-shadow duration-200 hover:shadow-md',
        'dark:border-gray-700 dark:bg-[#1F2937]',
        className,
      )}
      contentClassName="!p-5 sm:!p-6"
    >
      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:gap-6">

        {/* IMAGE */}
        <div
          className={cn(
            'relative h-44 w-full shrink-0 overflow-hidden',
            'rounded-xl bg-[#EAF1FA]',
            'sm:size-[170px]',
          )}
        >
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
              icon={
                isVideo
                  ? <Video size={15} />
                  : <FileText size={15} />
              }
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
          <h3
            className={cn(
              'mt-3 break-words',
              'text-lg font-bold leading-snug',
              'text-[#171F45] dark:text-white',
              'sm:text-xl',
            )}
          >
            {title}
          </h3>

          {/* DESCRIPTION */}
          <p
            className={cn(
              'mt-2 break-words',
              'text-base font-normal leading-relaxed',
              'text-[#596579] dark:text-gray-300',
            )}
          >
            {description}
          </p>

          {/* METADATA */}
          <div
            className={cn(
              'mt-4 flex min-w-0 flex-wrap items-center',
              'gap-x-5 gap-y-2',
              'text-base text-[#596579] dark:text-gray-300',
              '[&>*]:inline-flex [&>*]:min-w-0',
              '[&>*]:items-center [&>*]:gap-2',
            )}
          >
            <InlineMeta
              items={metaItems}
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            />
          </div>

          {/* ACTION */}
          <div className="mt-4 flex justify-start sm:mt-auto sm:justify-end">
            <AppButton
              variant="link"
              size="md"
              to={to}
              onClick={onClick}
              icon={isLocked ? <Lock size={17} /> : undefined}
              className={cn(
                '!h-auto !min-h-0 !px-0 !py-1',
                'text-base font-bold',
                'text-[#34729F] hover:text-[#234B6D]',
                'dark:text-blue-300 dark:hover:text-blue-200',
              )}
            >
              {buttonLabel}
            </AppButton>
          </div>
        </div>
      </div>
    </WhiteCard>
  );
}
