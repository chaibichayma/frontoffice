
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { StoreClientTopbar } from '@/pages/store-client/components/common/topbar';
import { ChatSheet } from '@/partials/topbar/chat-sheet';
import { NotificationsSheet } from '@/partials/topbar/notifications-sheet';
import { UserDropdownMenu } from '@/partials/topbar/user-dropdown-menu';

import {
  Menu,
  MessageCircleMore,
  Bell,
  Globe,
  ChevronDown,
  Check,
} from 'lucide-react';

import { toAbsoluteUrl } from '@/lib/helpers';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { useScrollPosition } from '@/hooks/use-scroll-position';

import { Button } from '@/components/ui/button';
import { Container } from '@/components/common/container';

import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/components/ui/sheet';

import { SidebarMenu } from './sidebar-menu';

type Language = 'FR' | 'EN';

const languages: { code: Language; label: string }[] = [
  { code: 'FR', label: 'Français' },
  { code: 'EN', label: 'English' },
];

export function Header() {
  const [isSidebarSheetOpen, setIsSidebarSheetOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('FR');

  const languageRef = useRef<HTMLDivElement>(null);

  const { pathname } = useLocation();
  const mobileMode = useIsMobile();

  const scrollPosition = useScrollPosition();
  const headerSticky = scrollPosition > 0;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        languageRef.current &&
        !languageRef.current.contains(event.target as Node)
      ) {
        setIsLanguageOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setIsSidebarSheetOpen(false);
    setIsLanguageOpen(false);
  }, [pathname]);

  const handleLanguageChange = (language: Language) => {
    setSelectedLanguage(language);
    setIsLanguageOpen(false);
  };

  return (
    <header
      className={cn(
        'relative z-20 w-full shrink-0',
        'bg-[#171F45] text-white',
        'border-b border-white/10',
        headerSticky && 'shadow-md',
      )}
    >
      <Container width="fixed" className="!px-3 sm:!px-5 lg:!px-6">
        <div className="flex min-h-[64px] flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2 sm:min-h-[70px] sm:flex-nowrap sm:py-0">

          {/* MENU MOBILE */}
          {mobileMode && (
            <Sheet
              open={isSidebarSheetOpen}
              onOpenChange={setIsSidebarSheetOpen}
            >
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  mode="icon"
                  aria-label="Ouvrir le menu"
                  className="size-9 shrink-0 text-white hover:bg-white/10 hover:text-white"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="left"
                close={false}
                className="w-[min(85vw,320px)] gap-0 overflow-hidden p-0"
              >
                <SheetHeader className="p-0 space-y-0" />
                <SheetBody className="h-full overflow-y-auto p-0">
                  <SidebarMenu />
                </SheetBody>
              </SheetContent>
            </Sheet>
          )}

          {/* RÉSEAUX SOCIAUX : TOUJOURS VISIBLES */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4 lg:gap-6">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="text-xl sm:text-2xl font-bold text-white/90 transition hover:text-white"
            >
              f
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-base sm:text-lg font-bold text-white/90 transition hover:text-white"
            >
              in
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="text-xl sm:text-2xl font-bold text-white/90 transition hover:text-white"
            >
              𝕏
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="text-lg sm:text-xl font-bold text-white/90 transition hover:text-white"
            >
              ▶
            </a>
          </div>

          {/* ACTIONS À DROITE */}
          <div className="ml-auto flex shrink-0 items-center justify-end gap-1.5 sm:gap-3 lg:gap-5">

            {/* À PROPOS : TOUJOURS VISIBLE */}
            <Link
              to="/about"
              className="whitespace-nowrap text-sm sm:text-base lg:text-lg font-bold text-white transition hover:text-white/70"
            >
              À propos
            </Link>

            {/* CONTACT : TOUJOURS VISIBLE */}
            <Link
              to="/contact"
              className="whitespace-nowrap text-sm sm:text-base lg:text-lg font-bold text-white transition hover:text-white/70"
            >
              Contact
            </Link>

            {/* LANGUE */}
            <div className="relative shrink-0" ref={languageRef}>
              <button
                type="button"
                onClick={() => setIsLanguageOpen((prev) => !prev)}
                aria-expanded={isLanguageOpen}
                aria-haspopup="true"
                aria-label="Choisir la langue"
                className={cn(
                  'flex h-8 items-center gap-1 rounded-lg',
                  'border border-white/20 px-2',
                  'text-white transition hover:bg-white/10',
                  'sm:h-10 sm:gap-2 sm:px-3 lg:h-[46px] lg:px-4',
                )}
              >
                <Globe className="size-3.5 sm:size-4 lg:size-[19px]" />

                <span className="text-sm sm:text-base font-bold">
                  {selectedLanguage}
                </span>

                <ChevronDown
                  className={cn(
                    'size-3 transition-transform duration-200 sm:size-3.5',
                    isLanguageOpen && 'rotate-180',
                  )}
                />
              </button>

              {isLanguageOpen && (
                <div
                  className={cn(
                    'absolute right-0 top-full z-[100] mt-2',
                    'w-[190px] sm:w-[210px]',
                    'rounded-xl border border-[#E5E7EB]',
                    'bg-white p-2',
                    'shadow-[0_8px_30px_rgba(15,23,42,0.15)]',
                  )}
                >
                  {languages.map((language) => {
                    const isSelected =
                      selectedLanguage === language.code;

                    return (
                      <button
                        key={language.code}
                        type="button"
                        onClick={() => handleLanguageChange(language.code)}
                        className={cn(
                          'flex w-full items-center justify-between',
                          'rounded-lg px-3 py-3',
                          'transition-colors hover:bg-[#F0F3FA]',
                          isSelected && 'bg-[#F8FAFC]',
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              'text-base sm:text-lg font-bold',
                              isSelected
                                ? 'text-[#293B70]'
                                : 'text-[#7B8494]',
                            )}
                          >
                            {language.code}
                          </span>

                          <span
                            className={cn(
                              'text-base sm:text-lg',
                              isSelected
  ? 'font-bold text-[#293B70]'
  : 'font-semibold text-[#344054]',
                            )}
                          >
                            {language.label}
                          </span>
                        </div>

                        {isSelected && (
                          <Check className="size-4 text-[#258675]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* TOPBAR STORE CLIENT */}
            {pathname.startsWith('/store-client') ? (
              <StoreClientTopbar />
            ) : (
              <>
                {/* MESSAGES */}
                <ChatSheet
                  trigger={
                    <Button
                      variant="ghost"
                      mode="icon"
                      shape="circle"
                      aria-label="Messages"
                      className="relative size-8 shrink-0 text-white hover:bg-white/10 hover:text-white sm:size-10"
                    >
                      <MessageCircleMore className="size-5 sm:size-6" />

                      <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-[#258675] text-xs font-bold text-white sm:size-6 sm:text-sm">
                        2
                      </span>
                    </Button>
                  }
                />

                {/* NOTIFICATIONS */}
                <NotificationsSheet
                  trigger={
                    <Button
                      variant="ghost"
                      mode="icon"
                      shape="circle"
                      aria-label="Notifications"
                      className="relative size-8 shrink-0 text-white hover:bg-white/10 hover:text-white sm:size-10"
                    >
                      <Bell className="size-5 sm:size-6" />

                      <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-[#258675] text-xs font-bold text-white sm:size-6 sm:text-sm">
                        3
                      </span>
                    </Button>
                  }
                />

                {/* PROFIL */}
                <UserDropdownMenu
                  trigger={
                    <img
                      className="size-8 shrink-0 cursor-pointer rounded-full border-2 border-success sm:size-9"
                      src={toAbsoluteUrl('/media/avatars/300-2.png')}
                      alt="User Avatar"
                    />
                  }
                />
              </>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
}
