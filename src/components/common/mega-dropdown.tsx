
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface MegaDropdownItem {
  title: string;
  description: string;
  path: string;
  icon: LucideIcon;
}

interface MegaDropdownProps {
  title: string;
  items: MegaDropdownItem[];
  className?: string;
}

export function MegaDropdown({
  title,
  items,
  className,
}: MegaDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={cn('relative inline-block', className)}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* DROPDOWN TRIGGER */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={cn(
          'flex items-center gap-2 rounded-lg px-4 py-3',
          'text-base sm:text-lg font-medium whitespace-nowrap',
          'transition-all duration-200',
          isOpen
            ? 'bg-[#EAF1FA] text-[#293B70]'
            : 'text-[#52617D] hover:bg-[#EAF1FA]',
        )}
      >
        {title}

        <ChevronDown
          size={18}
          strokeWidth={1.8}
          className={cn(
            'transition-transform duration-200',
            isOpen && 'rotate-180',
          )}
        />
      </button>

      {/* DROPDOWN PANEL */}
      {isOpen && (
        <div
          className={cn(
            'absolute left-0 top-full z-50',
            'w-[400px] max-w-[calc(100vw-24px)]',
            'pt-3',
          )}
        >
          <div
            className={cn(
              'rounded-[18px] border border-[#E5EAF1]',
              'bg-white p-2.5',
              'shadow-[0_8px_30px_rgba(15,23,42,0.12)]',
              'dark:border-gray-700 dark:bg-[#1F2937]',
            )}
          >
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'group flex items-center gap-3',
                    'rounded-xl p-3',
                    'transition-colors duration-200',
                    'hover:bg-[#F0F4FA]',
                    'dark:hover:bg-gray-800',
                  )}
                >
                  {/* ICON */}
                  <div
                    className={cn(
                      'flex size-12 shrink-0 items-center justify-center',
                      'rounded-xl',
                      'bg-[#EEF4FC] text-[#293B70]',
                      'transition-colors duration-200',
                      'group-hover:bg-[#293B70] group-hover:text-white',
                      'dark:bg-[#293B70] dark:text-blue-200',
                    )}
                  >
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  {/* INFORMATION */}
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-base sm:text-lg font-semibold leading-relaxed text-[#202B45] dark:text-white">
                      {item.title}
                    </span>

                    <span className="text-base sm:text-lg font-normal leading-relaxed text-[#64748B] dark:text-gray-400">
                      {item.description}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
