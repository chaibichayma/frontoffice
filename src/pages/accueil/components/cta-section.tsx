
import { cn } from '@/lib/utils';
import { CTASectionData } from '../types/accueil.types';
import { Container } from '../../../components/common/container';
import { PageHeader } from '../../../components/common/pageheader';
import { AppButton } from '../../../components/common/appbutton';

interface CTASectionProps {
  data: CTASectionData;
  className?: string;
}

export function CTASection({
  data,
  className,
}: CTASectionProps) {
  return (
    <section
      className={cn(
        'w-full bg-[#202951]',
        'py-12 sm:py-14 lg:py-16',
        'dark:bg-[#151C35]',
        className,
      )}
    >
      <Container width="fluid">
        <div
          className="
            mx-auto flex w-full max-w-[1536px]
            flex-col justify-between gap-8
            lg:flex-row lg:items-center lg:gap-12
            xl:gap-16
            px-4 sm:px-6 lg:px-8
          "
        >
          {/* TEXT */}
          <div className="min-w-0 flex-1">
            <PageHeader
              title={data.title}
              description={data.description}
              className="mb-0 gap-4"
              titleClassName={cn(
                'max-w-[550px]',
                '!text-white',
                'text-3xl sm:text-4xl lg:text-[48px]',
                'font-bold leading-[1.15] tracking-tight',
              )}
              descriptionClassName={cn(
                'max-w-[660px]',
                '!text-blue-100',
                'text-base sm:text-lg',
                'leading-relaxed',
              )}
            />
          </div>

          {/* BUTTONS */}
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center lg:justify-end">
            {data.buttons.map((button) => (
              <AppButton
                key={button.id}
                to={button.to}
                variant={button.variant}
                size="lg"
                className={cn(
                  button.variant === 'primary' &&
                    '!border-[#21877D] !bg-[#21877D] !text-white hover:!bg-[#19756D]',
                  button.variant === 'outline' &&
                    '!border-white/40 !bg-transparent !text-white hover:!bg-white/10',
                )}
              >
                {button.label}
              </AppButton>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
