
import { cn } from '@/lib/utils';
import { Container } from '@/components/common/container';

import { SidebarHeader } from './sidebar-header';
import { SidebarMenu } from './sidebar-menu';

export function Sidebar() {
  return (
    <aside
      className={cn(
        'sidebar relative z-20 shrink-0',
        'hidden lg:flex',
        'min-h-full flex-col items-stretch',
        'w-[260px]',
        'lg:w-[260px]',
        'xl:w-[280px]',
        '2xl:w-[300px]',
        'overflow-x-hidden',

        // Appearance
        'bg-[#F0F3FA] dark:bg-[#111827]',
        'border-r border-[#E1E6F0] dark:border-gray-800',
        'transition-colors duration-200',
      )}
    >
      <Container
        width="fluid"
        className={cn(
          '!px-0',
          'flex min-h-full min-w-0 flex-1 flex-col',
        )}
      >
        {/* SIDEBAR HEADER */}
        <div className="w-full min-w-0 shrink-0">
          <SidebarHeader />
        </div>

        {/* SIDEBAR MENU */}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <SidebarMenu />
        </div>
      </Container>
    </aside>
  );
}

