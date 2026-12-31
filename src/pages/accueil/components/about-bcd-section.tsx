
import { ArrowRight } from 'lucide-react';

import { cn } from '@/lib/utils';

import { PageHeader } from '../../../components/common/pageheader';
import { AppButton } from '../../../components/common/appbutton';
import { Container } from '../../../components/common/container';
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
        'bg-gradient-to-br from-[#111936] via-[#202A50] to-[#26345C]',
        'py-14 sm:py-16 lg:py-20',
        className,
      )}
    >
      {/* DECORATIVE BACKGROUND */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -right-10 -top-24',
          'size-[350px] rounded-full',
          'bg-[#8295B8]/10 blur-3xl',
        )}
      />

      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute right-[21%] top-7',
          'size-44 rounded-full',
          'bg-[#A9B9D5]/20 blur-[1px]',
        )}
      />

      {/* BOTTOM LIGHT EFFECT */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -bottom-48 left-[35%]',
          'h-[390px] w-[900px] rounded-[50%]',
          'bg-[#34729F]/30 blur-3xl',
        )}
      />

      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -bottom-56 right-[-10%]',
          'h-[350px] w-[850px] rounded-[50%]',
          'bg-[#34729F]/20 blur-3xl',
        )}
      />

      {/* CONTENT */}
      <Container width="fluid">
        <div
          className={cn(
            'relative z-10 mx-auto w-full max-w-[1520px]',
            'px-4 sm:px-6 lg:px-10 xl:px-12',
            contentClassName,
          )}
        >
          <div className="max-w-[900px]">

            {/* HEADER */}
            <PageHeader
              title={data.title}
              description={data.description}
              className="mb-0 gap-5"
              titleClassName={cn(
                '!max-w-[900px]',
                '!text-3xl sm:!text-4xl lg:!text-[48px]',
                '!font-bold !leading-[1.15]',
                '!tracking-tight !text-white',
              )}
              descriptionClassName={cn(
                '!mt-0',
                '!text-base sm:!text-lg',
                '!font-normal !leading-relaxed',
                '!text-blue-100',
              )}
            />

            {/* DESCRIPTION */}
            <p
              className={cn(
                'mt-5 max-w-[900px]',
                'text-base font-normal leading-relaxed',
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
                  'hover:!bg-gray-100',
                  'dark:!bg-white dark:!text-[#293B70]',
                )}
              >
                {data.buttonLabel}
              </AppButton>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
