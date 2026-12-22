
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
      {/* Dropdown Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={cn(
          'flex items-center gap-2 px-4 py-3 rounded-lg',
          'text-xl sm:text-2xl font-bold whitespace-nowrap',
          'transition-all duration-200',
          isOpen
            ? 'bg-[#EAF1FA] text-[#293B70]'
            : 'text-[#344054] hover:bg-[#EAF1FA]',
        )}
      >
        {title}

        <ChevronDown
          size={21}
          className={cn(
            'transition-transform duration-200',
            isOpen && 'rotate-180',
          )}
        />
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div
          className={cn(
            'absolute top-full left-0 z-50',
            'w-[400px] max-w-[calc(100vw-24px)]',
            'pt-3',
          )}
        >
          <div className="bg-white rounded-[20px] border border-[#E5EAF1] p-2.5 shadow-[0_8px_30px_rgba(15,23,42,0.12)]">

            {items.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'group flex items-center gap-4',
                    'p-3.5 rounded-[15px]',
                    'transition-all duration-200',
                    'hover:bg-[#EAF1FA]',
                  )}
                >
                  {/* Icon */}
                  <div
                    className={cn(
                      'flex items-center justify-center',
                      'size-[48px] shrink-0 rounded-[13px]',
                      'bg-[#EAF1FA] text-[#293B70]',
                      'transition-all duration-200',
                      'group-hover:bg-[#293B70]',
                      'group-hover:text-white',
                    )}
                  >
                    <Icon size={25} strokeWidth={2} />
                  </div>

                  {/* Information */}
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-xl sm:text-2xl font-bold text-[#202B45]">
                      {item.title}
                    </span>

                    <span className="text-lg sm:text-xl font-semibold text-[#7B8494] leading-snug">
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
