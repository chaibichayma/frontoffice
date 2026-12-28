import { ArrowRight } from 'lucide-react';

import { cn } from '@/lib/utils';

import { PageHeader } from '../../../components/common/pageheader';
import { AppButton } from '../../../components/common/appbutton';
import { AboutBcdSectionProps } from '../types/accueil.types';


export function AboutBcdSection({
  data,
  className,
  contentClassName,
}: AboutBcdSectionProps) {
  return (
    <section
      className={cn(
        'relative isolate w-full overflow-hidden',
        'bg-gradient-to-br from-[#151B3D] via-[#20294F] to-[#174B6B]',
        'py-14 sm:py-16 lg:py-24',
        className,
      )}
    >
      {/* DECORATIVE BACKGROUND */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -right-20 -top-32',
          'size-[420px] rounded-full',
          'bg-[#6D86B5]/10 blur-3xl',
        )}
      />

      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute right-[18%] top-8',
          'size-36 rounded-full',
          'bg-[#A9B9D5]/20 blur-2xl',
        )}
      />

      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -bottom-40 left-1/3',
          'h-72 w-[700px] rounded-full',
          'bg-[#34729F]/20 blur-3xl',
        )}
      />

      {/* CONTENT */}
      <div
        className={cn(
          'relative z-10 mx-auto w-full max-w-[1520px]',
          'px-4 sm:px-6 lg:px-10 xl:px-12',
          contentClassName,
        )}
      >
        <div className="max-w-4xl">
          {/* HEADER */}
          <PageHeader
            title={data.title}
            description={data.description}
            titleClassName={cn(
              '!text-3xl sm:!text-4xl lg:!text-5xl',
              '!font-extrabold !leading-tight',
              '!tracking-tight !text-white',
            )}
            descriptionClassName={cn(
              '!mt-6 !text-base sm:!text-lg lg:!text-xl',
              '!font-medium !leading-relaxed',
              '!text-blue-100',
            )}
          />

          {/* DESCRIPTION */}
          <p
            className={cn(
              'mt-5 max-w-4xl',
              'text-base font-medium leading-8',
              'text-blue-100 sm:text-lg',
              'dark:text-blue-100',
            )}
          >
            {data.content}
          </p>

          {/* BUTTON */}
          <div className="mt-10">
            <AppButton
              to={data.buttonTo}
              variant="light"
              size="lg"
              icon={<ArrowRight size={20} />}
              iconPosition="right"
              className={cn(
                'min-h-[64px] rounded-lg px-8',
                'bg-white font-bold text-[#293B70]',
                'hover:bg-gray-100',
                'dark:bg-white dark:text-[#293B70]',
              )}
            >
              {data.buttonLabel}
            </AppButton>
          </div>
        </div>
      </div>
    </section>
  );
}