
import { Link } from 'react-router-dom';
import { UserRound, ShieldCheck } from 'lucide-react';

import { Container } from '@/components/common/container';

export function SidebarHeader() {
  return (
    <Container width="fluid" className="!px-0 min-w-0">
      <div className="bg-[#F0F3FA] px-3 pt-4 pb-4 transition-colors duration-200 dark:bg-[#111827] sm:px-4 sm:pt-5 sm:pb-5 lg:px-5">

        <Link
          to="/profile"
          className="flex min-w-0 items-center gap-3 sm:gap-3.5 lg:gap-4"
        >
          {/* AVATAR */}
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#293B70] text-lg font-bold text-white sm:size-14 sm:text-xl lg:size-[60px]">
            JJ
          </div>

          {/* INFORMATIONS UTILISATEUR */}
          <div className="flex min-w-0 flex-1 flex-col gap-1">

            {/* NOM */}
            <span className="truncate text-lg font-bold leading-tight text-[#293B70] dark:text-white sm:text-xl lg:text-[22px]">
              Janice Joplin
            </span>

            {/* RÔLE */}
            <div className="flex min-w-0 items-center gap-1.5 text-sm font-semibold text-[#293B70] dark:text-blue-300 sm:gap-2 sm:text-base">
              <ShieldCheck
                className="size-3.5 shrink-0 sm:size-4"
                strokeWidth={2}
              />
              <span className="truncate">
                Administratrice
              </span>
            </div>

            {/* STATUT */}
            <div className="flex min-w-0 items-center gap-1.5 text-sm font-medium text-[#52617D] dark:text-gray-400 sm:gap-2 sm:text-base">
              <UserRound
                className="size-3.5 shrink-0 sm:size-4"
                strokeWidth={2}
              />
              <span className="truncate">
                Membre
              </span>
            </div>

          </div>
        </Link>

        {/* SÉPARATEUR */}
        <div className="mt-4 border-b border-[#D9DFEA] dark:border-gray-700 sm:mt-5" />

      </div>
    </Container>
  );
}
