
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
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Container } from '@/components/common/container';

const menuSections = [
  {
    title: 'MON COMPTE',
    items: [
      {
        title: 'Tableau de bord',
        path: '/dashboard',
        icon: LayoutDashboard,
      },
      {
        title: 'Mon profil',
        path: '/profile',
        icon: UserRound,
      },
      {
        title: 'Mon affiliation',
        path: '/affiliation',
        icon: LinkIcon,
      },
      {
        title: 'Messagerie',
        path: '/messages',
        icon: MessageSquare,
        badge: '2',
      },
      {
        title: 'Notifications',
        path: '/notifications',
        icon: Bell,
        badge: '3',
      },
      {
        title: 'Mes favoris',
        path: '/favorites',
        icon: Heart,
      },
      {
        title: 'Mes événements B2B',
        path: '/my-events',
        icon: Handshake,
      },
    ],
  },
  {
    title: 'MA STRUCTURE',
    subtitle: 'Sahel Agri Coop',
    items: [
      {
        title: 'Administration',
        path: '/administration',
        icon: Sun,
        badge: '2',
      },
      {
        title: 'Publications',
        path: '/publications',
        icon: Box,
      },
      {
        title: "Publier dans l’Agenda",
        path: '/agenda/publish',
        icon: CalendarDays,
      },
      {
        title: 'Demander un événement B2B',
        path: '/events/request',
        icon: Handshake,
      },
      {
        title: 'Événements organisés',
        path: '/events/organized',
        icon: Flag,
        badge: '12',
      },
    ],
  },
  {
    title: 'PARAMÈTRES',
    items: [
      {
        title: 'Sécurité',
        path: '/security',
        icon: KeyRound,
      },
      {
        title: 'Mes données personnelles',
        path: '/personal-data',
        icon: ShieldCheck,
      },
    ],
  },
];

export function SidebarMenu() {
  const { pathname } = useLocation();

  const isActive = (path: string) => {
    return (
      pathname === path ||
      (path !== '/' && pathname.startsWith(path + '/'))
    );
  };

  return (
    <Container
      width="fluid"
      className="!px-0 min-w-0"
    >
      <nav
        aria-label="Menu principal"
        className={cn(
          'w-full min-w-0',
          'px-3 sm:px-4 lg:px-5',
          'py-3 pb-8',
          'bg-[#F0F3FA] dark:bg-[#111827]',
          'transition-colors duration-200',
        )}
      >
        {menuSections.map((section) => (
          <div key={section.title} className="mb-5 last:mb-0">

            {/* TITRE DE SECTION */}
            <div className="mb-2 flex flex-wrap items-center gap-x-2 px-3">
              <span className="text-sm sm:text-base lg:text-lg font-bold tracking-[1.2px] text-[#64748B] dark:text-gray-400">
                {section.title}
              </span>

              {section.subtitle && (
                <>
                  <span className="text-[#94A3B8] dark:text-gray-600">
                    ·
                  </span>

                  <span className="text-sm sm:text-base font-semibold text-[#64748B] dark:text-gray-400">
                    {section.subtitle}
                  </span>
                </>
              )}
            </div>

            {/* ÉLÉMENTS DU MENU */}
            <div className="space-y-1">
              {section.items.map((item) => {
                const active = isActive(item.path);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group flex min-w-0 items-center',
                      'gap-3 sm:gap-3.5 lg:gap-4',
                      'min-h-[52px] sm:min-h-[58px] lg:min-h-[62px]',
                      'rounded-xl sm:rounded-[15px]',
                      'px-3 sm:px-3.5 lg:px-4 py-2',
                      'border transition-all duration-200',
                      'text-base sm:text-lg lg:text-xl font-bold',

                      active
                        ? [
                            'bg-white text-[#293B70]',
                            'border-[#DCE3EF] shadow-sm',
                            'dark:bg-[#1F2937]',
                            'dark:text-blue-300',
                            'dark:border-gray-700',
                          ]
                        : [
                            'border-transparent',
                            'text-[#52617D]',
                            'hover:bg-white/70 hover:text-[#293B70]',
                            'dark:text-gray-300',
                            'dark:hover:bg-gray-800',
                            'dark:hover:text-blue-300',
                          ],
                    )}
                  >
                    <Icon
                      size={24}
strokeWidth={2.2}
className={cn(
  'shrink-0 sm:size-6 lg:size-7',
                        active
                          ? 'text-[#293B70] dark:text-blue-300'
                          : 'text-current',
                      )}
                    />

                    <span className="min-w-0 flex-1 break-words leading-[1.4]">
                      {item.title}
                    </span>

                    {item.badge && (
                      <span
                        className={cn(
                          'flex shrink-0 items-center justify-center',
                          'min-w-[28px] sm:min-w-[32px]',
                          'h-7 sm:h-8',
                          'rounded-full px-1.5',
                          'bg-[#258675] text-white',
                          'text-sm sm:text-base font-bold',
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </Container>
  );
}
