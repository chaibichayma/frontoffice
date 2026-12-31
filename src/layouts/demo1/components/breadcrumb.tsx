import { Fragment } from 'react';
import { ChevronRight, House } from 'lucide-react';
import { Link, useLocation } from 'react-router';

import { MENU_SIDEBAR } from '@/config/menu.config';
import type { MenuItem } from '@/config/types';
import { cn } from '@/lib/utils';
import { useMenu } from '@/hooks/use-menu';

export interface BreadcrumbItem {
  title: string;
  path?: string;
}

interface BreadcrumbProps {
  items?: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  const { pathname } = useLocation();
  const { getBreadcrumb, isActive } = useMenu(pathname);

  const menuItems: MenuItem[] = getBreadcrumb(MENU_SIDEBAR);

  // Breadcrumb personnalisé
  if (items) {
    return (
      <nav
        aria-label="Fil d'Ariane"
        className={cn(
          'mb-2.5 flex flex-wrap items-center gap-2 text-sm font-medium sm:text-base',
          className,
        )}
      >
        {items.map((item, index) => {
          const last = index === items.length - 1;

          return (
            <Fragment key={`${item.title}-${index}`}>
              {index === 0 ? (
                item.path ? (
                  <Link
                    to={item.path}
                    className="text-[#64748B] transition-colors hover:text-[#293B70] dark:text-gray-400 dark:hover:text-white"
                  >
                    <House size={17} />
                  </Link>
                ) : (
                  <House size={17} className="text-white/70" />
                )
              ) : item.path && !last ? (
                <Link
                  to={item.path}
                  className="text-[#64748B] transition-colors hover:text-[#293B70] dark:text-gray-400 dark:hover:text-white"
                >
                  {item.title}
                </Link>
              ) : (
                <span
                  className={cn(
                    last
  ? 'font-medium text-[#293B70] dark:text-white'
  : 'text-[#64748B] dark:text-gray-400',
                  )}
                >
                  {item.title}
                </span>
              )}

              {!last && (
                <ChevronRight
                  size={15}
                  className="shrink-0 text-[#94A3B8] dark:text-gray-500"
                />
              )}
            </Fragment>
          );
        })}
      </nav>
    );
  }

  // Comportement initial basé sur MENU_SIDEBAR
  if (menuItems.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        'mb-2.5 flex items-center gap-1.5 text-xs font-medium lg:mb-0 lg:text-sm',
        className,
      )}
    >
      {menuItems.map((item, index) => {
        const last = index === menuItems.length - 1;
        const active = item.path ? isActive(item.path) : false;

        return (
          <Fragment key={`root-${index}`}>
            <span
              className={cn(
                active ? 'text-mono' : 'text-secondary-foreground',
              )}
            >
              {item.title}
            </span>

            {!last && (
              <ChevronRight
                size={14}
                className="text-muted-foreground"
              />
            )}
          </Fragment>
        );
      })}
    </div>
  );
}