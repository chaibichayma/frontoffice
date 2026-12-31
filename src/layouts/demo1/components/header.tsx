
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
        'relative z-50 w-full min-w-0 max-w-full shrink-0',
        'overflow-visible',
        'bg-[#171F45] text-white',
        'border-b border-white/10',
        'transition-shadow duration-200',
        headerSticky && 'shadow-md',
      )}
    >
      <Container
        width="fixed"
        className="
          mx-auto w-full min-w-0 max-w-full
          !px-2
          sm:!px-4
          md:!px-5
          lg:!px-8
          xl:!px-10
          2xl:!px-12
        "
      >
        <div
          className={cn(
            'flex w-full min-w-0 items-center justify-between',
            'gap-1.5 sm:gap-2 md:gap-3 lg:gap-4',
            'min-h-[54px]',
            'sm:min-h-[60px]',
            'lg:min-h-[66px]',
          )}
        >
          {/* MENU MOBILE */}
          {mobileMode && (
            <div className="flex shrink-0 items-center">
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
                    className="
                      size-8 sm:size-9
                      text-white
                      hover:bg-white/10 hover:text-white
                    "
                  >
                    <Menu className="size-5 sm:size-[22px]" />
                  </Button>
                </SheetTrigger>

                <SheetContent
                  side="left"
                  close={false}
                  className="
                    flex w-[min(85vw,320px)] max-w-[320px]
                    flex-col gap-0 overflow-hidden p-0
                    bg-[#F0F3FA] dark:bg-[#111827]
                  "
                >
                  <SheetHeader className="space-y-0 p-0" />

                  <SheetBody className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-0">
                    <SidebarMenu />
                  </SheetBody>
                </SheetContent>
              </Sheet>
            </div>
          )}

          {/* RÉSEAUX SOCIAUX */}
          <div className="hidden shrink-0 items-center gap-4 lg:flex xl:gap-6">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="text-white/85 transition hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="size-[19px] fill-current">
                <path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5v3.1h2.7v8h3.2Z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-white/85 transition hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="size-[19px] fill-current">
                <path d="M5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM3.6 8.8h3.2V20H3.6V8.8Zm5.2 0h3.1v1.5h.1c.4-.8 1.5-1.8 3.1-1.8 3.3 0 3.9 2.1 3.9 4.8V20h-3.2v-5.9c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1V20H8.8V8.8Z" />
              </svg>
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="text-white/85 transition hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="size-5 fill-current">
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
              </svg>
            </a>

            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="text-white/85 transition hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="size-[22px] fill-current">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
              </svg>
            </a>
          </div>

          {/* ACTIONS À DROITE */}
          <div
            className={cn(
              'ml-auto flex min-w-0 shrink-0 items-center justify-end',
              'gap-0.5',
              'sm:gap-1',
              'md:gap-2',
              'lg:gap-3',
              'xl:gap-4',
            )}
          >
            {/* À PROPOS */}
            <Link
              to="/about"
              className="
                hidden whitespace-nowrap
                text-sm font-medium text-white
                transition hover:text-white/70
                md:block lg:text-base
              "
            >
              À propos
            </Link>

            {/* CONTACT */}
            <Link
              to="/contact"
              className="
                hidden whitespace-nowrap
                text-sm font-medium text-white
                transition hover:text-white/70
                md:block lg:text-base
              "
            >
              Contact
            </Link>

            {/* LANGUE */}
            <div className="relative z-[60] shrink-0" ref={languageRef}>
              <button
                type="button"
                onClick={() => setIsLanguageOpen((prev) => !prev)}
                aria-expanded={isLanguageOpen}
                aria-haspopup="true"
                aria-label="Choisir la langue"
                className={cn(
                  'flex h-8 items-center gap-1 rounded-lg px-1.5',
                  'border border-white/20 text-white',
                  'transition hover:bg-white/10',
                  'sm:h-9 sm:gap-1.5 sm:px-2',
                  'lg:h-10 lg:gap-2 lg:px-3',
                )}
              >
                <Globe className="size-3.5 sm:size-4" />

                <span className="text-xs font-semibold sm:text-sm">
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
                    'w-[180px] sm:w-[200px]',
                    'rounded-xl border border-[#E5E7EB]',
                    'bg-white p-2 text-[#344054]',
                    'shadow-[0_8px_30px_rgba(15,23,42,0.15)]',
                  )}
                >
                  {languages.map((language) => {
                    const isSelected = selectedLanguage === language.code;

                    return (
                      <button
                        key={language.code}
                        type="button"
                        onClick={() => handleLanguageChange(language.code)}
                        className={cn(
                          'flex w-full items-center justify-between',
                          'rounded-lg px-3 py-2.5',
                          'transition-colors hover:bg-[#F0F3FA]',
                          isSelected && 'bg-[#F8FAFC]',
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              'text-sm font-bold',
                              isSelected
                                ? 'text-[#293B70]'
                                : 'text-[#7B8494]',
                            )}
                          >
                            {language.code}
                          </span>

                          <span
                            className={cn(
                              'text-sm',
                              isSelected
                                ? 'font-bold text-[#293B70]'
                                : 'font-medium text-[#344054]',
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
              <div className="min-w-0 shrink-0">
                <StoreClientTopbar />
              </div>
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
                      className="
                        relative size-8 shrink-0
                        text-white hover:bg-white/10 hover:text-white
                        sm:size-9 lg:size-10
                      "
                    >
                      <MessageCircleMore className="size-[17px] sm:size-5" />

                      <span
                        className="
                          absolute -right-0.5 -top-0.5
                          flex size-[16px] items-center justify-center
                          rounded-full bg-[#258675]
                          text-[9px] font-bold text-white
                          sm:size-5 sm:text-xs
                        "
                      >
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
                      className="
                        relative size-8 shrink-0
                        text-white hover:bg-white/10 hover:text-white
                        sm:size-9 lg:size-10
                      "
                    >
                      <Bell className="size-[17px] sm:size-5" />

                      <span
                        className="
                          absolute -right-0.5 -top-0.5
                          flex size-[16px] items-center justify-center
                          rounded-full bg-[#258675]
                          text-[9px] font-bold text-white
                          sm:size-5 sm:text-xs
                        "
                      >
                        3
                      </span>
                    </Button>
                  }
                />

                {/* PROFIL */}
                <UserDropdownMenu
                  trigger={
                    <img
                      className="
                        size-8 shrink-0 cursor-pointer
                        rounded-full border-2 border-success
                        object-cover
                        sm:size-9
                        lg:size-10
                      "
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
