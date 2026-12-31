
import { useEffect, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { WhiteCard } from './whitecard';

interface NumberCardProps {
  value: number;
  label: string;
  icon: ReactNode;
  duration?: number;
  className?: string;
  iconClassName?: string;
  valueClassName?: string;
  labelClassName?: string;
}

export function NumberCard({
  value,
  label,
  icon,
  duration = 1800,
  className,
  iconClassName,
  valueClassName,
  labelClassName,
}: NumberCardProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrame: number;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1,
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easedProgress * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    if (duration <= 0) {
      setCount(value);
      return;
    }

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);

  return (
    <WhiteCard
      padding="md"
      className={cn(
        'flex h-full min-h-[125px] items-center justify-center',
        'rounded-2xl border border-[#E1E6F0]',
        'shadow-sm transition-all duration-200',
        'hover:-translate-y-0.5 hover:shadow-md',
        className,
      )}
    >
      <div className="flex w-full min-w-0 items-center gap-5 sm:gap-6">

        {/* ICON */}
        <div
          className={cn(
            'flex shrink-0 items-center justify-center',
            'text-[#34729F] dark:text-blue-400',
            '[&>svg]:size-12 sm:[&>svg]:size-14',
            '[&>svg]:stroke-[1.7]',
            iconClassName,
          )}
        >
          {icon}
        </div>

        {/* NUMBER + LABEL */}
        <div className="min-w-0">
          <p
            className={cn(
              'text-3xl font-bold leading-none tracking-tight',
              'text-[#29346F] dark:text-white',
              'sm:text-4xl lg:text-[50px]',
              valueClassName,
            )}
          >
            {count.toLocaleString('fr-FR')}
          </p>

          <p
            className={cn(
              'mt-2 text-sm font-normal leading-snug',
              'text-[#52617D] dark:text-gray-300',
              'sm:text-base',
              labelClassName,
            )}
          >
            {label}
          </p>
        </div>

      </div>
    </WhiteCard>
  );
}
