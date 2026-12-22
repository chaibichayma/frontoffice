
import { cn } from '@/lib/utils';
import { Container } from '@/components/common/container';

import { SidebarHeader } from './sidebar-header';
import { SidebarMenu } from './sidebar-menu';

export function Sidebar() {
  return (
    <aside
      className={cn(
        'sidebar relative z-20 shrink-0',
        'flex flex-col items-stretch',
        'w-full sm:w-[280px] lg:w-[300px] xl:w-[320px]',
        'min-h-full',
        'bg-[#F0F3FA] dark:bg-[#111827]',
        'border-r border-[#E1E6F0] dark:border-gray-800',
        'transition-colors duration-200',
      )}
    >
      <Container
        width="fluid"
        className="!px-0 flex min-h-full flex-col"
      >
        <SidebarHeader />

        <div className="flex flex-1 flex-col min-w-0">
          <SidebarMenu />
        </div>
      </Container>
    </aside>
  );
}
