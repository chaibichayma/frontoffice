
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

export function MainNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const navigationLinks = [
    { title: 'Accueil', path: '/' },
    { title: 'Marché B2B', path: '/marketplace' },
    { title: 'Opportunités', path: '/opportunities' },
    { title: 'Ressources', path: '/resources' },
  ];

  const linkClasses = cn(
    'whitespace-nowrap',
    'text-base xl:text-lg',
    'font-bold',
    'text-[#344054] dark:text-gray-200',
    'hover:text-[#293B70] dark:hover:text-blue-300',
    'transition-colors duration-200',
  );

  const mobileLinkClasses = cn(
    'flex items-center justify-between',
    'rounded-lg p-3',
    'text-lg sm:text-xl font-bold',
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
        className="!px-4 sm:!px-5 lg:!px-6"
      >
        <div className="flex min-h-[75px] items-center justify-between gap-3 sm:min-h-[90px] lg:min-h-[110px] xl:min-h-[125px]">

          {/* LOGO */}
          <Link
            to="/"
            className="shrink-0"
            onClick={closeMenu}
          >
            <img
              src={toAbsoluteUrl('/media/app/logobcd.png')}
              alt="Business Country Desk"
              className="h-[45px] w-auto object-contain sm:h-[55px] lg:h-[65px]"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden flex-1 items-center justify-center gap-2 lg:flex xl:gap-4">

            {/* ACCUEIL */}
            <Link to="/" className={linkClasses}>
              Accueil
            </Link>

            {/* PARTNERS */}
            <MegaDropdown
              title="Trouver un partenaire"
              items={partnerItems}
            />

            {/* OTHER LINKS */}
            {navigationLinks.slice(1).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={linkClasses}
              >
                {item.title}
              </Link>
            ))}

            {/* NEWS */}
            <MegaDropdown
              title="Actualité"
              items={newsItems}
            />
          </div>

          {/* DESKTOP EVENTS BUTTON */}
          <Link
            to="/networking-events"
            className={cn(
              'hidden xl:flex shrink-0',
              'items-center justify-center',
              'whitespace-nowrap rounded-lg',
              'bg-[#781D1D] px-4 py-3',
              'text-base xl:text-lg font-bold text-white',
              'transition-colors duration-200',
              'hover:bg-[#641717]',
            )}
          >
            Événements de réseautage
          </Link>

          {/* MOBILE / TABLET MENU */}
          <div className="flex shrink-0 lg:hidden">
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
                  <Menu className="size-7 sm:size-8" />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                close={false}
                className={cn(
                  'flex w-[min(90vw,380px)] flex-col gap-0 p-0',
                  'bg-white dark:bg-[#111827]',
                  'border-l border-[#E5E7EB] dark:border-gray-800',
                )}
              >
                {/* MOBILE HEADER */}
                <SheetHeader
                  className={cn(
                    'flex flex-row items-center justify-between',
                    'space-y-0 border-b px-5 py-5',
                    'border-[#E5E7EB] dark:border-gray-800',
                  )}
                >
                  <Link to="/" onClick={closeMenu}>
                    <img
                      src={toAbsoluteUrl('/media/app/bcd-logo.svg')}
                      alt="Business Country Desk"
                      className="h-[45px] w-auto object-contain"
                    />
                  </Link>

                  <Button
                    variant="ghost"
                    mode="icon"
                    aria-label="Fermer le menu"
                    onClick={closeMenu}
                    className="text-[#293B70] hover:bg-[#F0F3FA] dark:text-gray-200 dark:hover:bg-gray-800"
                  >
                    <X className="size-6 sm:size-7" />
                  </Button>
                </SheetHeader>

                {/* MOBILE NAVIGATION */}
                <SheetBody className="min-h-0 flex-1 overflow-y-auto p-5">
                  <div className="flex flex-col gap-2">

                    {/* HOME */}
                    <Link
                      to="/"
                      onClick={closeMenu}
                      className={mobileLinkClasses}
                    >
                      Accueil
                      <ChevronRight size={22} strokeWidth={2.5} />
                    </Link>

                    {/* PARTNERS */}
                    <div className="border-b border-[#E5E7EB] pb-2 dark:border-gray-800">
                      <MegaDropdown
                        title="Trouver un partenaire"
                        items={partnerItems}
                        className="w-full [&>button]:w-full [&>button]:justify-between"
                      />
                    </div>

                    {/* OTHER LINKS */}
                    {navigationLinks.slice(1).map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={closeMenu}
                        className={mobileLinkClasses}
                      >
                        {item.title}
                        <ChevronRight size={22} strokeWidth={2.5} />
                      </Link>
                    ))}

                    {/* NEWS */}
                    <div className="border-b border-[#E5E7EB] pb-2 dark:border-gray-800">
                      <MegaDropdown
                        title="Actualité"
                        items={newsItems}
                        className="w-full [&>button]:w-full [&>button]:justify-between"
                      />
                    </div>

                    {/* EVENTS BUTTON */}
                    <Link
                      to="/networking-events"
                      onClick={closeMenu}
                      className={cn(
                        'mt-4 flex items-center justify-center',
                        'rounded-lg px-4 py-4',
                        'bg-[#781D1D] text-center',
                        'text-lg sm:text-xl font-bold text-white',
                        'transition-colors hover:bg-[#641717]',
                      )}
                    >
                      Événements de réseautage
                    </Link>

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
