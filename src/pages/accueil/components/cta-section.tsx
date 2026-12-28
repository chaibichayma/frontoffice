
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
        'w-full bg-[#202951] py-12 sm:py-14 lg:py-16',
        'dark:bg-[#151C35]',
        className,
      )}
    >
      <Container width="fluid">
        <PageHeader
          title={data.title}
          description={data.description}
          className="mb-0 gap-8 sm:items-center"
          titleClassName={cn(
            'max-w-[550px]',
            '!text-white',
            'text-3xl sm:text-4xl lg:text-[48px]',
          )}
          descriptionClassName={cn(
            'max-w-[660px]',
            '!text-blue-100',
            'text-base sm:text-lg',
            'leading-relaxed',
          )}
          actions={
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              {data.buttons.map((button) => (
                <AppButton
                  key={button.id}
                  to={button.to}
                  variant={button.variant}
                  size="lg"
                  className={cn(
                    '!min-h-[60px] w-full px-7',
                    'font-bold sm:w-auto',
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
          }
        />
      </Container>
    </section>
  );
}
