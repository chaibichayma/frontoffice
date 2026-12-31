
import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Building2,
  UserRound,
  Newspaper,
  CalendarDays,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';

import { toAbsoluteUrl } from '@/lib/helpers';
import { cn } from '@/lib/utils';

import { Container } from '@/components/common/container';
import { MegaDropdown } from '@/components/common/mega-dropdown';
import { Button } from '@/components/ui/button';
import { AppButton } from '../../../components/common/appbutton';

import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/components/ui/sheet';

// TROUVER UN PARTENAIRE
const partnerItems = [
  {
    title: 'Structures',
    description: '2 847 structures référencées',
    path: '/partners/structures',
    icon: Building2,
  },
  {
    title: 'Experts',
    description: '1 204 experts actifs',
    path: '/partners/experts',
    icon: UserRound,
  },
];

// ACTUALITÉ
const newsItems = [
  {
    title: 'Actualités',
    description: "Ce qui bouge dans l'écosystème",
    path: '/news',
    icon: Newspaper,
  },
  {
    title: 'Agenda',
    description: 'Salons, forums et conférences',
    path: '/agenda',
    icon: CalendarDays,
  },
];

const navigationLinks = [
  { title: 'Accueil', path: '/' },
  { title: 'Marché B2B', path: '/marketplace' },
  { title: 'Opportunités', path: '/opportunities' },
  { title: 'Ressources', path: '/resources' },
];

export function MainNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const linkClasses = cn(
    'whitespace-nowrap',
    'text-sm xl:text-[15px] 2xl:text-base',
    'font-medium',
    'text-[#344054] dark:text-gray-200',
    'transition-colors duration-200',
    'hover:text-[#781D1D] dark:hover:text-red-300',
  );

  const mobileLinkClasses = cn(
    'flex min-h-12 w-full items-center justify-between',
    'rounded-lg px-3 py-3',
    'text-sm font-semibold sm:text-base',
    'text-[#344054] dark:text-gray-200',
    'hover:bg-[#F0F3FA] dark:hover:bg-gray-800',
    'transition-colors duration-200',
  );

  return (
    <nav
      className={cn(
        'relative z-30 w-full',
        'bg-white dark:bg-[#111827]',
        'border-b border-[#E5E7EB] dark:border-gray-800',
        'transition-colors duration-200',
      )}
    >
      <Container
        width="fixed"
        className={cn(
          'w-full min-w-0',
          '!px-3 sm:!px-5',
          'lg:!px-6 xl:!px-8 2xl:!px-10',
        )}
      >
        <div
          className={cn(
            'flex w-full min-w-0 items-center justify-between',
            'gap-2 sm:gap-4 lg:gap-5',
            'min-h-[64px] sm:min-h-[76px]',
            'lg:min-h-[86px] xl:min-h-[96px] 2xl:min-h-[104px]',
          )}
        >
          {/* LOGO */}
          <Link
            to="/dashboard"
            className="flex shrink-0 items-center"
            onClick={closeMenu}
          >
            <img
              src={toAbsoluteUrl('/media/app/logobcd.png')}
              alt="Business Country Desk"
              className={cn(
                'h-[36px] w-auto max-w-[145px] object-contain',
                'sm:h-[44px] sm:max-w-[175px]',
                'lg:h-[50px] lg:max-w-[195px]',
                'xl:h-[55px] xl:max-w-[210px]',
                '2xl:h-[62px] 2xl:max-w-[230px]',
              )}
            />
          </Link>

          {/* NAVIGATION DESKTOP */}
          <div
            className={cn(
              'hidden xl:flex',
              'ml-8 2xl:ml-14',
              'mr-4 2xl:mr-6',
              'min-w-0 flex-1 items-center justify-between',
              'gap-3 2xl:gap-5',
            )}
          >
            <Link to="/" className={linkClasses}>
              Accueil
            </Link>

            <MegaDropdown
              title="Trouver un partenaire"
              items={partnerItems}
            />

            {navigationLinks.slice(1).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={linkClasses}
              >
                {item.title}
              </Link>
            ))}

            <MegaDropdown
              title="Actualité"
              items={newsItems}
            />
          </div>

          {/* BOUTON ÉVÉNEMENTS DESKTOP */}
          <div
            className={cn(
              'hidden shrink-0 xl:block',
              'xl:ml-5 2xl:ml-8',
              'xl:translate-x-2 2xl:translate-x-4',
            )}
          >
            <AppButton
              to="/networking-events"
              label="Événements de réseautage"
              variant="maroon"
              size="lg"
              className={cn(
                '!min-h-[44px] !rounded-lg !px-3',
                '!text-xs xl:!text-sm',
                '2xl:!min-h-[52px] 2xl:!px-5 2xl:!text-base',
              )}
            />
          </div>

          {/* MENU MOBILE ET TABLETTE */}
          <div className="flex shrink-0 xl:hidden">
            <Sheet
              open={isMenuOpen}
              onOpenChange={setIsMenuOpen}
            >
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  mode="icon"
                  aria-label="Ouvrir le menu"
                  className={cn(
                    'size-10 sm:size-11',
                    'text-[#293B70] dark:text-gray-200',
                    'hover:bg-[#F0F3FA] dark:hover:bg-gray-800',
                  )}
                >
                  <Menu className="size-6 sm:size-7" />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                close={false}
                className={cn(
                  'flex w-[min(88vw,380px)] max-w-full',
                  'flex-col gap-0 overflow-hidden p-0',
                  'bg-white dark:bg-[#111827]',
                  'border-l border-[#E5E7EB] dark:border-gray-800',
                )}
              >
                {/* EN-TÊTE MOBILE */}
                <SheetHeader
                  className={cn(
                    'flex shrink-0 flex-row items-center justify-between',
                    'space-y-0 border-b px-4 py-4',
                    'sm:px-5 sm:py-5',
                    'border-[#E5E7EB] dark:border-gray-800',
                  )}
                >
                  <Link to="/dashboard" onClick={closeMenu}>
                    <img
                      src={toAbsoluteUrl('/media/app/logobcd.png')}
                      alt="Business Country Desk"
                      className="h-[40px] w-auto max-w-[170px] object-contain sm:h-[48px]"
                    />
                  </Link>

                  <Button
                    variant="ghost"
                    mode="icon"
                    aria-label="Fermer le menu"
                    onClick={closeMenu}
                    className={cn(
                      'shrink-0 text-[#293B70]',
                      'hover:bg-[#F0F3FA]',
                      'dark:text-gray-200 dark:hover:bg-gray-800',
                    )}
                  >
                    <X className="size-6" />
                  </Button>
                </SheetHeader>

                {/* NAVIGATION MOBILE */}
                <SheetBody
                  className={cn(
                    'min-h-0 flex-1 overflow-y-auto',
                    'p-3 sm:p-5',
                  )}
                >
                  <div className="flex min-w-0 flex-col gap-2">

                    {/* ACCUEIL */}
                    <Link
                      to="/"
                      onClick={closeMenu}
                      className={mobileLinkClasses}
                    >
                      Accueil
                      <ChevronRight size={20} className="shrink-0" />
                    </Link>

                    {/* PARTENAIRES */}
                    <div className="min-w-0 border-b border-[#E5E7EB] pb-2 dark:border-gray-800">
                      <MegaDropdown
                        title="Trouver un partenaire"
                        items={partnerItems}
                        className="w-full [&>button]:w-full [&>button]:justify-between"
                      />
                    </div>

                    {/* AUTRES LIENS */}
                    {navigationLinks.slice(1).map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={closeMenu}
                        className={mobileLinkClasses}
                      >
                        {item.title}
                        <ChevronRight size={20} className="shrink-0" />
                      </Link>
                    ))}

                    {/* ACTUALITÉ */}
                    <div className="min-w-0 border-b border-[#E5E7EB] pb-2 dark:border-gray-800">
                      <MegaDropdown
                        title="Actualité"
                        items={newsItems}
                        className="w-full [&>button]:w-full [&>button]:justify-between"
                      />
                    </div>

                    {/* BOUTON ÉVÉNEMENTS */}
                    <div className="pt-3">
                      <AppButton
                        to="/networking-events"
                        label="Événements de réseautage"
                        onClick={closeMenu}
                        variant="maroon"
                        size="lg"
                        fullWidth
                        className="!min-h-[48px] !w-full !text-sm sm:!text-base"
                      />
                    </div>
                  </div>
                </SheetBody>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </nav>
  );
}
