
import { Link } from 'react-router-dom';

import { UserRound, ShieldCheck } from 'lucide-react';

import { Container } from '@/components/common/container';

export function SidebarHeader() {
  return (
    <Container
      width="fluid"
      className="!px-0"
    >
      <div className="shrink-0 bg-[#F0F3FA] px-4 sm:px-5 lg:px-6 pt-5 sm:pt-6 lg:pt-7 pb-5 sm:pb-6 dark:bg-[#111827] transition-colors duration-200">

        <Link
          to="/profile"
          className="flex min-w-0 items-center gap-3 sm:gap-4"
        >
          {/* AVATAR */}
          <div className="flex size-14 sm:size-16 lg:size-[68px] shrink-0 items-center justify-center rounded-full bg-[#293B70] text-xl sm:text-2xl font-bold text-white">
            JJ
          </div>

          {/* INFORMATIONS UTILISATEUR */}
          <div className="flex min-w-0 flex-1 flex-col gap-1">

            <span className="truncate text-xl sm:text-2xl lg:text-[26px] font-bold text-[#293B70] dark:text-white">
              Janice Joplin
            </span>

            {/* RÔLE */}
            <div className="flex min-w-0 items-center gap-2 text-base sm:text-lg font-bold text-[#293B70] dark:text-blue-300">
              <ShieldCheck size={19} strokeWidth={2.5} className="shrink-0" />
              <span className="truncate">
                Administratrice
              </span>
            </div>

            {/* STATUT */}
            <div className="flex min-w-0 items-center gap-2 text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
              <UserRound size={19} strokeWidth={2.5} className="shrink-0" />
              <span className="truncate">
                Membre
              </span>
            </div>

          </div>
        </Link>

        {/* SÉPARATEUR */}
        <div className="mt-5 sm:mt-6 border-b border-[#D9DFEA] dark:border-gray-700" />

      </div>
    </Container>
  );
}
