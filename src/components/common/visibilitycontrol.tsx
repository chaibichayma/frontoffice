
import { Globe, UsersRound, Lock } from 'lucide-react';

import { cn } from '@/lib/utils';

export type VisibilityValue = 'public' | 'members' | 'private';

interface VisibilityControlProps {
  value: VisibilityValue;
  onChange: (value: VisibilityValue) => void;
  className?: string;
  required?: boolean;
}

const visibilityOptions = [
  {
    value: 'public' as const,
    label: 'Public',
    icon: Globe,
  },
  {
    value: 'members' as const,
    label: 'Membres connectés',
    icon: UsersRound,
  },
  {
    value: 'private' as const,
    label: 'Privé',
    icon: Lock,
  },
];

export function VisibilityControl({
  value,
  onChange,
  className,
  required = false,
}: VisibilityControlProps) {
  return (
    <div
      role="group"
      aria-label="Visibilité"
      aria-required={required}
      className={cn(
        'inline-flex w-fit max-w-full items-center gap-0.5',
        'rounded-xl border border-[#E1E4EA]',
        'bg-[#F3F4F7] p-0.5',
        'dark:border-gray-700 dark:bg-gray-800',
        className,
      )}
    >
      {visibilityOptions.map((option) => {
        const Icon = option.icon;
        const isSelected = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex min-h-[34px] min-w-0 items-center justify-center',
              'gap-1 rounded-lg px-2 sm:px-2.5',
              'text-xs font-semibold sm:text-sm',
              'whitespace-nowrap transition-all duration-200',
              'focus-visible:outline-none focus-visible:ring-2',
              'focus-visible:ring-[#29346F] focus-visible:ring-offset-1',
              isSelected
                ? [
                    'border border-[#E1E4EA] bg-white',
                    'text-[#293B70] shadow-sm',
                    'dark:border-gray-600 dark:bg-gray-700',
                    'dark:text-white',
                  ]
                : [
                    'border border-transparent bg-transparent',
                    'text-[#64748B] hover:text-[#293B70]',
                    'dark:text-gray-400 dark:hover:text-white',
                  ],
            )}
          >
            <Icon
              size={13}
              strokeWidth={2}
              className="shrink-0"
            />

            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
