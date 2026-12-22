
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
      {/* HEADER */}
      <div className="mb-5 flex items-center gap-3">
        {icon && (
          <span className="shrink-0 text-[#293B70] dark:text-blue-300">
            {icon}
          </span>
        )}

        <h3 className="text-xl sm:text-2xl font-bold text-[#293B70] dark:text-white">
          {title}
        </h3>
      </div>

      {/* LIST */}
      {variant === 'list' && (
        <div className="flex flex-col gap-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex min-w-0 items-start gap-3"
            >
              {item.icon && (
                <span className="mt-1 shrink-0 text-[#293B70] dark:text-blue-300">
                  {item.icon}
                </span>
              )}

              <div className="min-w-0 flex-1">
                <p className="text-lg sm:text-xl font-bold leading-relaxed text-[#52617D] dark:text-gray-200">
                  {item.title}
                </p>

                {item.description && (
                  <div className="text-base sm:text-lg font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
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
              className="relative flex gap-4 pb-6 last:pb-0"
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
                <p className="text-lg sm:text-xl font-bold leading-relaxed text-[#293B70] dark:text-white">
                  {item.title}
                </p>

                {item.description && (
                  <div className="mt-1 text-base sm:text-lg font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
                    {item.description}
                  </div>
                )}

                {item.date && (
                  <div className="mt-1 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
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
