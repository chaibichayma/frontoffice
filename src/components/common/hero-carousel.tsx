
import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

import { cn } from '@/lib/utils';
import { AppButton } from './appbutton';
import { PageHeader } from './pageheader';

export interface HeroCarouselAction {
  label: string;
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline';
}

export interface HeroCarouselSlide {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  primaryAction?: HeroCarouselAction;
  secondaryAction?: HeroCarouselAction;
}

interface HeroCarouselProps {
  slides: HeroCarouselSlide[];
  duration?: number;
  autoPlay?: boolean;
  className?: string;
  contentClassName?: string;
  overlayClassName?: string;
}

export function HeroCarousel({
  slides,
  duration = 6000,
  autoPlay = true,
  className,
  contentClassName,
  overlayClassName,
}: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(!autoPlay);
  const [progress, setProgress] = useState(0);

  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (!autoPlay || isPaused || slides.length <= 1 || duration <= 0) {
      return;
    }

    const interval = 50;
    const increment = (interval / duration) * 100;

    const timer = window.setInterval(() => {
      setProgress((current) => {
        if (current + increment >= 100) {
          setActiveIndex((index) => (index + 1) % slides.length);
          return 0;
        }

        return current + increment;
      });
    }, interval);

    return () => window.clearInterval(timer);
  }, [autoPlay, isPaused, duration, slides.length, activeIndex]);

  useEffect(() => {
    setProgress(0);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex >= slides.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, slides.length]);

  if (!activeSlide) return null;

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    setProgress(0);
  };

  const renderAction = (
    action: HeroCarouselAction | undefined,
    defaultVariant: 'primary' | 'outline',
  ) => {
    if (!action) return null;

    const variant = action.variant ?? defaultVariant;

    return (
      <AppButton
        to={action.to}
        onClick={action.onClick}
        variant={variant === 'primary' ? 'success' : 'outline'}
        size="lg"
        className={cn(
          'min-h-12 w-full rounded-lg px-5 text-sm sm:min-h-[58px]',
          'sm:w-auto sm:px-8 sm:text-base',
          variant === 'primary' &&
            '!border-transparent !bg-[#258675] !text-white hover:!bg-[#1D6F61]',
          variant === 'outline' &&
            '!border-white/50 !bg-white/5 !text-white hover:!bg-white/15',
        )}
      >
        {action.label}
      </AppButton>
    );
  };

  return (
    <section
      className={cn(
        'relative isolate w-full overflow-hidden',
        'min-h-[560px] bg-[#141D3D] sm:min-h-[580px] lg:min-h-[640px]',
        className,
      )}
      aria-roledescription="carousel"
      aria-label="Présentation"
    >
      {/* BACKGROUND IMAGE */}
      <div
        key={activeSlide.id}
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("${activeSlide.image}")`,
        }}
      />

      {/* OVERLAY */}
      <div
        className={cn(
          'absolute inset-0 -z-10',
          'bg-gradient-to-r from-[#111936]/95 via-[#142044]/85 to-[#142044]/45',
          overlayClassName,
        )}
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#111936]/40 via-transparent to-[#111936]/10" />

      {/* DECORATIVE LIGHT */}
      <div className="pointer-events-none absolute right-[12%] top-[12%] -z-10 hidden size-48 rounded-full bg-white/10 blur-3xl lg:block" />

      {/* CONTENT */}
      <div
        className={cn(
          'mx-auto flex min-h-[560px] w-full max-w-[1440px]',
          'flex-col justify-center px-5 pb-28 pt-20',
          'sm:min-h-[580px] sm:px-8 sm:pb-32',
          'lg:min-h-[640px] lg:px-10 lg:pb-36',
          contentClassName,
        )}
      >
        <div className="w-full max-w-5xl">
          <div className="mb-5">
  {activeSlide.eyebrow && (
    <p className="mb-5 text-xs font-bold uppercase tracking-wider text-blue-100 sm:text-sm">
      {activeSlide.eyebrow}
    </p>
  )}

  <PageHeader
    title={activeSlide.title}
    description={activeSlide.description}
    className="!mb-0 !flex-col !gap-0"
    titleClassName="!max-w-4xl !whitespace-pre-line !text-4xl !font-extrabold !leading-[1.08] !tracking-tight !text-white sm:!text-5xl lg:!text-7xl"
    descriptionClassName="!mt-6 !max-w-4xl !text-base !font-normal !leading-relaxed !text-slate-200 sm:!text-xl lg:!text-[28px]"
  />
</div>

          {/* ACTIONS */}
          {(activeSlide.primaryAction || activeSlide.secondaryAction) && (
            <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
              {renderAction(activeSlide.primaryAction, 'primary')}
              {renderAction(activeSlide.secondaryAction, 'outline')}
            </div>
          )}
        </div>
      </div>

      {/* CONTROLS */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-5 flex items-center gap-3 sm:bottom-8 sm:left-8 lg:left-[max(40px,calc((100vw-1360px)/2))]">
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? 'Reprendre le carrousel' : 'Mettre en pause'}
            className={cn(
              'flex size-11 shrink-0 items-center justify-center',
              'rounded-full border border-white/40 text-white',
              'transition-colors hover:bg-white/15 sm:size-14',
            )}
          >
            {isPaused ? <Play size={19} /> : <Pause size={19} />}
          </button>

          <div className="flex items-center gap-2.5">
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Afficher la slide ${index + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="flex h-8 items-center"
                >
                  <span
                    className={cn(
                      'relative block h-2 overflow-hidden rounded-full',
                      'bg-white/30 transition-all duration-300',
                      isActive ? 'w-16 sm:w-20' : 'w-8 sm:w-10',
                    )}
                  >
                    {isActive && (
                      <span
                        className="absolute inset-y-0 left-0 rounded-full bg-white"
                        style={{ width: `${progress}%` }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
