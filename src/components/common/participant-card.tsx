
import {
  UserRound,
  Building2,
  MessageSquare,
  Handshake,
  Check,
  BadgeCheck,
  CalendarDays,
  Plus,
  Info,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { AppButton } from './appbutton';
import { StatusBadge } from './statusbadge';
import { InfoBanner } from './infobanner';

export interface ParticipantCardProps {
  id?: string | number;
  name: string;
  position: string;
  sectors?: string[];
  viewLabel?: string;
  onView?: () => void;
  displayMode?: 'default' | 'event' | 'expert';
  avatar?: string;
  initials?: string;
  verified?: boolean;
  organization?: string;
  independent?: boolean;
  country: string;
  countryFlag: string;
  sector: string;
  description?: string;
  relevanceMessage?: string;
  status?: string;
  onMessage?: () => void;
  onAppointment?: () => void;
  onOtherAction?: () => void;
  messageLabel?: string;
  appointmentLabel?: string;
  className?: string;
}

export function ParticipantCard({
  name,
  position,
  avatar,
  initials,
  verified = false,
  organization,
  independent = false,
  country,
  countryFlag,
  sector,
  sectors,
  viewLabel = 'Voir la fiche',
  onView,
  displayMode = 'default',
  onMessage,
  description,
  relevanceMessage,
  status,
  onAppointment,
  onOtherAction,
  messageLabel = 'Écrire',
  appointmentLabel = 'Rendez-vous',
  className,
}: ParticipantCardProps) {
  const isDirectoryCard =
    displayMode === 'event' || displayMode === 'expert';

  const isExpert = displayMode === 'expert';

  return (
    <article
      className={cn(
        'flex h-full min-w-0 flex-col w-full',
        'rounded-2xl border border-[#E1E6F0]',
        'bg-white p-4 sm:p-5',
        'dark:border-gray-700 dark:bg-[#1F2937]',
        'transition-colors duration-200',
        isDirectoryCard && 'items-center text-center',
        className,
      )}
    >
      {isDirectoryCard ? (
        <>
          {/* LOGO / AVATAR */}
          <div className="relative flex size-28 shrink-0 items-center justify-center">
            <div className="flex size-full items-center justify-center overflow-hidden rounded-full bg-[#2E6D9E] dark:bg-gray-700">
              {avatar ? (
                <img
                  src={avatar}
                  alt={name}
                  className="size-full object-cover"
                />
              ) : initials ? (
                <span className="text-3xl font-bold text-white">
                  {initials}
                </span>
              ) : isExpert ? (
                <UserRound
                  size={48}
                  strokeWidth={1.7}
                  className="text-white"
                />
              ) : (
                <Building2
                  size={44}
                  strokeWidth={1.7}
                  className="text-white"
                />
              )}
            </div>

            {/* VERIFIED ICON */}
            {verified && (
              <span
                title="Profil vérifié"
                aria-label="Profil vérifié"
                className={cn(
                  'absolute bottom-0 right-0 z-10',
                  'flex size-9 items-center justify-center',
                  'rounded-full border-[3px] border-white',
                  'bg-[#15936D] text-white',
                  'dark:border-[#1F2937]',
                )}
              >
                <Check size={19} strokeWidth={3.5} />
              </span>
            )}
          </div>

          {/* NAME */}
          <h3 className="mt-4 break-words text-center text-lg font-bold leading-snug text-[#171F45] dark:text-white sm:text-xl">
            {name}
          </h3>

          {/* EXPERT POSITION */}
          {isExpert && position && (
            <p className="mt-1 text-center text-base font-medium leading-relaxed text-[#52617D] dark:text-gray-300 sm:text-lg">
              {position}
            </p>
          )}

          {/* COUNTRY */}
          <div className="mt-2 flex items-center justify-center gap-2 text-base font-medium text-[#64748B] dark:text-gray-300 sm:text-lg">
            <span role="img" aria-label={country}>
              {countryFlag}
            </span>
            <span>{country}</span>
          </div>

          {/* ORGANIZATION TYPE */}
          <StatusBadge
            variant="success"
            size="sm"
            className="mt-3 !rounded-md !px-3 !py-1.5"
          >
            <span className="inline-flex flex-row items-center gap-1.5 whitespace-nowrap">
              {isExpert ? (
                <UserRound size={16} strokeWidth={2} className="shrink-0" />
              ) : (
                <Building2 size={16} strokeWidth={2} className="shrink-0" />
              )}

              <span className="leading-none">{position}</span>
            </span>
          </StatusBadge>

          {/* DESCRIPTION */}
          {description && (
            <p className="mt-3 line-clamp-3 min-h-[72px] text-center text-base font-normal leading-relaxed text-[#52617D] dark:text-gray-300 sm:text-lg">
              {description}
            </p>
          )}

          {/* SECTORS */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {(sectors?.length ? sectors : [sector]).map((item) => (
              <StatusBadge
                key={item}
                variant="neutral"
                size="sm"
                className="!rounded-full !px-3 !py-1"
              >
                {item}
              </StatusBadge>
            ))}
          </div>

          {/* ACTION */}
          <div className="mt-auto w-full pt-5">
            <AppButton
              variant="outline"
              label={viewLabel}
              size="lg"
              fullWidth
              onClick={onView}
            />
          </div>
        </>
      ) : (
        <>
          {/* CLASSIC PARTICIPANT */}
          <div className="flex min-w-0 items-start gap-3">
            <div className="relative shrink-0">
              <div className="flex size-14 items-center justify-center overflow-hidden rounded-full bg-[#EAF0F7] dark:bg-gray-700 sm:size-16">
                {avatar ? (
                  <img
                    src={avatar}
                    alt={name}
                    className="size-full object-cover"
                  />
                ) : initials ? (
                  <span className="text-xl font-bold text-[#52617D] dark:text-gray-200">
                    {initials}
                  </span>
                ) : (
                  <UserRound
                    size={30}
                    className="text-[#AAB3C2] dark:text-gray-400"
                    fill="currentColor"
                  />
                )}
              </div>

              {verified && (
                <span className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full border-2 border-white bg-[#15936D] text-white dark:border-[#1F2937]">
                  <BadgeCheck size={19} />
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="break-words text-base font-bold leading-snug text-[#171F45] dark:text-white sm:text-lg">
                {name}
              </h3>

              <p className="mt-1 break-words text-sm font-medium leading-snug text-[#52617D] dark:text-gray-300 sm:text-base">
                {position}
              </p>

              {/* ORGANIZATION */}
              <div className="mt-2 flex min-w-0 items-start gap-2 text-sm leading-relaxed text-[#64748B] dark:text-gray-400 sm:text-base">
                {organization && !independent ? (
                  <Building2 size={16} className="mt-1 shrink-0" />
                ) : (
                  <UserRound size={16} className="mt-1 shrink-0" />
                )}

                <span className="min-w-0 break-words">
                  {organization && !independent
                    ? organization
                    : 'Sans structure · indépendante'}
                </span>
              </div>
            </div>
          </div>

          {/* COUNTRY AND SECTOR */}
          <div className="mt-4 flex min-w-0 flex-wrap items-center gap-2">
            <StatusBadge
              variant="neutral"
              size="sm"
            >
              <span className="mr-1">{countryFlag}</span>
              {country}
            </StatusBadge>

            <StatusBadge
              variant="neutral"
              size="sm"
            >
              {sector}
            </StatusBadge>
          </div>

          {/* RELEVANCE INFORMATION */}
          {relevanceMessage && (
            <InfoBanner
  icon={<Info size={16} />}
  message={relevanceMessage}
  className="mt-3 rounded-lg bg-blue-50 p-3 dark:bg-blue-950/30"
/>
          )}

          {/* ACTIONS */}
          <div className="mt-auto grid grid-cols-2 items-stretch gap-2 pt-5">
            {status ? (
              <>
                <AppButton
                  variant="outline"
                  label={status}
                  size="md"
                  icon={<CalendarDays size={18} />}
                  onClick={onAppointment}
                  fullWidth
                />

                <AppButton
                  variant="danger"
                  label="Autre"
                  size="md"
                  icon={<Plus size={18} />}
                  onClick={onOtherAction}
                  fullWidth
                />
              </>
            ) : (
              <>
                <AppButton
                  variant="outline"
                  label={messageLabel}
                  size="md"
                  icon={<MessageSquare size={18} />}
                  onClick={onMessage}
                  fullWidth
                />

                <AppButton
                  variant="danger"
                  label={appointmentLabel}
                  size="md"
                  icon={<Handshake size={18} />}
                  onClick={onAppointment}
                  fullWidth
                />
              </>
            )}
          </div>
        </>
      )}
    </article>
  );
}
