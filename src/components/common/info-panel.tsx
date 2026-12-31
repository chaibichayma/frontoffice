
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type InfoPanelItem = {
  title: string;
  description?: ReactNode;
  icon?: ReactNode;
  date?: ReactNode;
};

interface InfoPanelProps {
  title: string;
  icon?: ReactNode;
  items: InfoPanelItem[];
  variant?: 'list' | 'timeline';
  className?: string;
}

export function InfoPanel({
  title,
  icon,
  items,
  variant = 'list',
  className,
}: InfoPanelProps) {
  return (
    <section
      className={cn(
        'w-full min-w-0 rounded-2xl',
        'border border-[#DCE3EF]',
        'bg-white/90 dark:bg-[#1F2937]',
        'p-5 sm:p-6 lg:p-7',
        'shadow-sm transition-colors duration-200',
        className,
      )}
    >
      <div className="mb-5 flex items-center gap-3">
  {icon && (
    <span className="flex shrink-0 items-center text-[#293B70] dark:text-blue-300 [&>svg]:size-4">
      {icon}
    </span>
  )}

  <h3 className="text-lg sm:text-xl font-bold leading-none text-[#293B70] dark:text-white">
    {title}
  </h3>
</div>

      {/* LIST */}
      {variant === 'list' && (
        <div className="flex flex-col gap-4">
  {items.map((item, index) => (
    <div key={index} className="flex min-w-0 items-start gap-3">
      {item.icon && (
        <span className="mt-1 shrink-0 text-[#293B70] dark:text-blue-300 [&>svg]:size-5">
          {item.icon}
        </span>
      )}

      <div className="min-w-0 flex-1">
        <p className="text-[15px] sm:text-base font-bold leading-relaxed text-[#46566F] dark:text-gray-200">
          {item.title}
        </p>

        {item.description && (
          <div className="text-[15px] sm:text-base font-normal leading-relaxed text-[#52617D] dark:text-gray-300">
            {item.description}
          </div>
        )}
      </div>
    </div>
  ))}
</div>
      )}

      {/* TIMELINE */}
{variant === 'timeline' && (
  <div className="relative ml-1 flex flex-col">
    {items.map((item, index) => (
      <div
        key={index}
        className="relative flex gap-3 pb-6 last:pb-0"
      >
        {/* TIMELINE MARKER */}
        <div className="relative flex w-4 shrink-0 justify-center">
          {index !== items.length - 1 && (
            <span className="absolute top-3 h-full w-px bg-[#D9DFEA] dark:bg-gray-600" />
          )}

          <span className="relative z-10 mt-1.5 size-3.5 rounded-full border-2 border-[#258675] bg-[#258675]" />
        </div>

        {/* CONTENT */}
        <div className="min-w-0 flex-1">
          <p className="text-[15px] sm:text-base font-bold leading-relaxed text-[#202B45] dark:text-white">
            {item.title}
          </p>

          {item.description && (
            <div className="text-[17px] sm:text-base font-normal leading-relaxed text-[#64748B] dark:text-gray-400">
              {item.description}
            </div>
          )}

          {item.date && (
           <div className="text-sm sm:text-[17px] font-normal leading-relaxed text-[#64748B] dark:text-gray-400">
              {item.date}
            </div>
          )}
        </div>
      </div>
    ))}
  </div>
)}
    </section>
  );
}
