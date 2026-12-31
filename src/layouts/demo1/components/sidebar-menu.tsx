
import { Link, useLocation } from 'react-router-dom';

import {
  LayoutDashboard,
  UserRound,
  Link as LinkIcon,
  MessageSquare,
  Bell,
  Heart,
  Handshake,
  Sun,
  Box,
  CalendarDays,
  Flag,
  KeyRound,
  ShieldCheck,
  Eye,
  LogOut,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Container } from '@/components/common/container';

const menuSections = [
  {
    title: 'MON COMPTE',
    items: [
      { title: 'Tableau de bord', path: '/dashboard', icon: LayoutDashboard },
      { title: 'Mon profil', path: '/profile', icon: UserRound },
      { title: 'Mon affiliation', path: '/affiliation', icon: LinkIcon },
      { title: 'Messagerie', path: '/messages', icon: MessageSquare, badge: '2' },
      { title: 'Notifications', path: '/notifications', icon: Bell, badge: '3' },
      { title: 'Mes favoris', path: '/favorites', icon: Heart },
      { title: 'Mes événements B2B', path: '/my-events', icon: Handshake },
    ],
  },
 {
  title: 'MA STRUCTURE',
  subtitle: 'Sahel Agri Coop',
  items: [
    { title: 'Administration', path: '/administration', icon: Sun, badge: '2' },
    { title: 'Publications', path: '/publications', icon: Box },
    { title: "Publier dans l’Agenda", path: '/agenda/publish', icon: CalendarDays },
    { title: 'Demander un événement B2B', path: '/events/request', icon: Handshake },
    { title: 'Événements organisés', path: '/events/organized', icon: Flag, badge: '12' },
  ],
},
  {
  title: 'PARAMÈTRES',
  items: [
    { title: 'Sécurité', path: '/security', icon: KeyRound },
    { title: 'Mes données personnelles', path: '/personal-data', icon: ShieldCheck },
  ],
},
{
  title: '',
  items: [
    { title: 'Voir ma page membre', path: '/member', icon: Eye },
    { title: 'Se déconnecter', path: '/logout', icon: LogOut },
  ],
},
];

export function SidebarMenu() {
  const { pathname } = useLocation();

  const isActive = (path: string) =>
    pathname === path ||
    (path !== '/' && pathname.startsWith(`${path}/`));

  return (
    <Container
      width="fluid"
      className="!px-0 min-w-0 w-full"
    >
      <nav
        aria-label="Menu principal"
        className={cn(
          'w-full min-w-0',
          'px-2 py-3 pb-6',
          'sm:px-2.5 sm:py-4',
          'md:px-3',
          'lg:px-3.5 lg:py-4',
          'xl:px-4',
          '2xl:px-5',
          'bg-[#F0F3FA] dark:bg-[#111827]',
          'transition-colors duration-200',
        )}
      >
        {menuSections.map((section) => (
          <section
            key={section.title}
            className="mb-4 last:mb-0 sm:mb-5 lg:mb-6"
          >
            {/* SECTION TITLE */}
            <div
              className={cn(
                'mb-2 flex min-w-0 flex-wrap items-center',
                'gap-x-1.5 gap-y-1',
                'px-2 sm:px-2.5 lg:px-3',
              )}
            >
              <span
                className="
                  text-[11px] font-bold tracking-[1px]
                  text-[#64748B]
                  sm:text-xs sm:tracking-[1.1px]
                  lg:text-[13px]
                  dark:text-gray-400
                "
              >
                {section.title}
              </span>

              {section.subtitle && (
                <>
                  <span className="text-[#94A3B8] dark:text-gray-600">
                    ·
                  </span>

                  <span
                    className="
                      min-w-0 break-words
                      text-[11px] font-semibold
                      text-[#64748B]
                      sm:text-xs lg:text-[13px]
                      dark:text-gray-400
                    "
                  >
                    {section.subtitle}
                  </span>
                </>
              )}
            </div>

            {/* MENU ITEMS */}
            <div className="flex min-w-0 flex-col gap-1">
              {section.items.map((item) => {
                const active = isActive(item.path);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group flex w-full min-w-0 items-center',
                      'gap-2 sm:gap-2.5 lg:gap-3',
                      'min-h-[42px] sm:min-h-[44px] lg:min-h-[46px]',
                      'rounded-lg lg:rounded-xl',
                      'px-2 sm:px-2.5 lg:px-3',
                      'py-2',
                      'border transition-colors duration-200',
                      'text-[13px] font-semibold leading-snug',
                      'sm:text-sm lg:text-[15px] xl:text-base',

                      active
                        ? [
                            'border-[#DCE3EF] bg-white text-[#293B70] shadow-sm',
                            'dark:border-gray-700 dark:bg-[#1F2937] dark:text-blue-300',
                          ]
                        : [
                            'border-transparent text-[#52617D]',
                            'hover:border-[#E1E6F0] hover:bg-white/70',
                            'hover:text-[#293B70]',
                            'dark:text-gray-300 dark:hover:border-gray-700',
                            'dark:hover:bg-gray-800 dark:hover:text-blue-300',
                          ],
                    )}
                  >
                    {/* ICON */}
                    <Icon
                      className={cn(
                        'size-[17px] shrink-0',
                        'sm:size-[18px] lg:size-5',
                        active
                          ? 'text-[#293B70] dark:text-blue-300'
                          : 'text-[#64748B] dark:text-gray-400',
                      )}
                      strokeWidth={1.9}
                    />

                    {/* LABEL */}
                    <span className="min-w-0 flex-1 break-words">
                      {item.title}
                    </span>

                    {/* BADGE */}
                    {item.badge && (
                      <span
                        className="
                          flex size-5 shrink-0 items-center justify-center
                          rounded-full bg-[#258675]
                          text-[10px] font-bold text-white
                          sm:size-[22px] sm:text-xs
                          lg:size-6
                        "
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </nav>
    </Container>
  );
}
