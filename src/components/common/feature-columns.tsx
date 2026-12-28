
import type { ReactNode } from 'react';

import { ArrowRight } from 'lucide-react';

import { cn } from '@/lib/utils';
import { AppButton } from './appbutton';

export interface FeatureColumnItem {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
  linkLabel: string;
  to?: string;
  onClick?: () => void;
  accentColor?: 'blue' | 'maroon';
}

interface FeatureColumnsProps {
  items: FeatureColumnItem[];
  className?: string;
  itemClassName?: string;
  iconClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  linkClassName?: string;
}

export function FeatureColumns({
  items,
  className,
  itemClassName,
  iconClassName,
  titleClassName,
  descriptionClassName,
  linkClassName,
}: FeatureColumnsProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3',
        'divide-y divide-[#D9E1EC]',
        'md:divide-y-0 md:divide-x',
        'dark:divide-gray-700',
        className,
      )}
    >
      {items.map((item) => {
        const accent =
          item.accentColor === 'maroon'
            ? 'bg-[#781D1D]'
            : 'bg-[#29346F]';

        const linkColor =
          item.accentColor === 'maroon'
            ? 'text-[#781D1D] hover:text-[#641717]'
            : 'text-[#34729F] hover:text-[#29346F]';

        return (
          <article
            key={item.id}
            className={cn(
              'flex min-w-0 flex-col items-start',
              'px-6 py-8 sm:px-8 sm:py-10',
              itemClassName,
            )}
          >
            {/* ICON */}
            <div
              className={cn(
                'mb-8 flex items-center',
                'text-[#29346F] dark:text-blue-300',
                iconClassName,
              )}
            >
              {item.icon}
            </div>

            {/* TITLE */}
            <h3
              className={cn(
                'text-2xl font-bold leading-tight',
                'text-[#171F45] dark:text-white',
                titleClassName,
              )}
            >
              {item.title}
            </h3>

            {/* DECORATIVE LINE */}
            <div className="my-4 flex items-center gap-1">
              <span className={cn('h-2 w-2 rounded-sm', accent)} />
              <span className={cn('h-2 w-2 rounded-sm', accent)} />
              <span className="h-2 w-2 rounded-sm bg-[#AAB4C5]" />
            </div>

            {/* DESCRIPTION */}
            <p
              className={cn(
                'text-base leading-relaxed',
                'text-[#52617D] dark:text-gray-300',
                'sm:text-lg',
                descriptionClassName,
              )}
            >
              {item.description}
            </p>

            {/* ACTION */}
            <AppButton
              to={item.to}
              onClick={item.onClick}
              variant="link"
              size="md"
              icon={<ArrowRight size={19} />}
              iconPosition="right"
              className={cn(
                'mt-5 !h-auto !min-h-0 !px-0 !py-1',
                'justify-start whitespace-normal text-left',
                'font-bold',
                linkColor,
                linkClassName,
              )}
            >
              {item.linkLabel}
            </AppButton>
          </article>
        );
      })}
    </div>
  );
}
