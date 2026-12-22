import { cn } from '@/lib/utils';
import { Spinner } from '../ui/spinners';

export function ContentLoader({ className }: { className?: string }) {
  return (
    <div
      className={cn('flex items-center justify-center grow w-full', className)}
    >
      <div className="flex items-center gap-2.5">
        <Spinner className="animate-spin text-muted-foreground opacity-50" />
        <span className="text-muted-foreground font-semibold text-base sm:text-lg">
          Loading...
        </span>
      </div>
    </div>
  );
}
