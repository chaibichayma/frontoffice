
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
        'grid min-w-0 grid-cols-1 md:grid-cols-2 xl:grid-cols-3',
        'divide-y divide-[#D9E1EC]',
        'md:divide-y-0 md:divide-x',
        'dark:divide-gray-700',
        'bg-[#EAF2FC] dark:bg-[#1F2937]',
        className,
      )}
    >
      {items.map((item) => {
        const isMaroon = item.accentColor === 'maroon';

        const accentColor = isMaroon
          ? 'bg-[#781D1D]'
          : 'bg-[#29346F]';

        const linkColor = isMaroon
          ? 'text-[#781D1D] hover:text-[#641717]'
          : 'text-[#34729F] hover:text-[#29346F]';

        return (
          <article
            key={item.id}
            className={cn(
              'flex min-w-0 flex-col items-start',
              'px-5 py-7 sm:px-8 sm:py-8',
              'xl:px-10 xl:py-9',
              itemClassName,
            )}
          >
            {/* ICON */}
            <div
              className={cn(
                'mb-7 flex shrink-0 items-center justify-center',
                '[&>svg]:size-12 sm:[&>svg]:size-14',
                '[&>svg]:stroke-[1.7]',
                'text-[#29346F] dark:text-blue-300',
                iconClassName,
              )}
            >
              {item.icon}
            </div>

            {/* TITLE */}
            <h3
              className={cn(
                'text-2xl font-bold leading-tight tracking-tight',
                'text-[#171F45] dark:text-white',
                'sm:text-3xl',
                titleClassName,
              )}
            >
              {item.title}
            </h3>

            {/* DECORATIVE LINE */}
            <div className="my-4 flex items-center gap-1">
              <span className={cn('h-1.5 w-2 rounded-[1px]', accentColor)} />
              <span className={cn('h-1.5 w-2 rounded-[1px]', accentColor)} />
              <span className={cn('h-1.5 w-2 rounded-[1px]', accentColor)} />
              <span className="h-1.5 w-2 rounded-[1px] bg-[#AAB4C5]" />
            </div>

            {/* DESCRIPTION */}
            <p
              className={cn(
                'text-base font-normal leading-relaxed',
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
              
            >
              {item.linkLabel}
            </AppButton>
          </article>
        );
      })}
    </div>
  );
}
