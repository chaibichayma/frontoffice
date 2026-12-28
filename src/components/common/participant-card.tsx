
import {
  UserRound,
  Building2,
  MessageSquare,
  Handshake,
  Check,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { AppButton } from './appbutton';
import { StatusBadge } from './statusbadge';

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

  onMessage?: () => void;
  onAppointment?: () => void;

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
  onAppointment,
  messageLabel = 'Écrire',
  appointmentLabel = 'Rendez-vous',
  className,
}: ParticipantCardProps) {
  return (
    <>
      {displayMode === 'event' || displayMode === 'expert' ? (
        /* MODE ÉVÉNEMENT */
        <article
          className={cn(
            'flex h-full min-w-0 flex-col items-center',
            'rounded-2xl border border-[#E1E6F0] bg-white p-4 sm:p-5',
            'dark:border-gray-700 dark:bg-[#1F2937]',
            'transition-colors duration-200',
            className,
          )}
        >
          {/* LOGO / AVATAR */}
          <div className="relative flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#414B69] dark:bg-gray-700">
            {avatar ? (
              <img
                src={avatar}
                alt={`Logo ${name}`}
                className="size-full object-cover"
              />
            ) : initials ? (
              <span className="text-3xl font-bold text-white">
                {initials}
              </span>
            ) : displayMode === 'expert' ? (
  <UserRound
    size={48}
    className="text-white"
    strokeWidth={1.7}
  />
) : (
  <Building2
    size={42}
    className="text-white"
    strokeWidth={1.7}
  />
)}

            {verified && (
              <div
                className="
                  absolute bottom-0 right-0
                  flex size-9 items-center justify-center
                  rounded-full border-2 border-white
                  bg-[#15936D] text-white
                  dark:border-[#1F2937]
                "
                title="Organisation vérifiée"
              >
                <Check size={21} strokeWidth={3} />
              </div>
            )}
          </div>

          {/* NOM */}
<h3 className="mt-4 break-words text-center text-xl font-bold text-[#171F45] dark:text-white sm:text-2xl">
  {name}
</h3>

{/* POSTE DE L'EXPERT */}
{displayMode === 'expert' && (
  <p className="mt-1 text-center text-base font-medium leading-relaxed text-[#52617D] dark:text-gray-300 sm:text-lg">
    {position}
  </p>
)}

{/* PAYS */}
<div className="mt-2 flex items-center gap-2 text-base font-medium text-[#64748B] dark:text-gray-300 sm:text-lg">
  <span role="img" aria-label={country}>
    {countryFlag}
  </span>
  <span>{country}</span>
</div>

{/* TYPE : uniquement pour les événements */}
{displayMode === 'event' && (
  <StatusBadge
    variant="success"
    size="sm"
    className="mt-3 !rounded-md"
  >
    <Building2 size={15} className="mr-1" />
    {position}
  </StatusBadge>
)}

          {/* TYPE */}
          <StatusBadge
            variant="success"
            size="sm"
            className="mt-3 !rounded-md"
          >
            <Building2 size={15} className="mr-1" />
            {position}
          </StatusBadge>

          {/* DESCRIPTION */}
{description && (
  <p className="mt-3 line-clamp-3 min-h-[72px] text-center text-base leading-relaxed text-[#52617D] dark:text-gray-300 sm:text-lg">
    {description}
  </p>
)}

          {/* SECTEURS */}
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
              size="lg"
              fullWidth
              onClick={onView}
              className="!min-h-[56px]"
            >
              {viewLabel}
              <span className="ml-2">→</span>
            </AppButton>
          </div>
        </article>
      ) : (
        /* MODE PARTICIPANT CLASSIQUE */
        <article
          className={cn(
            'flex h-full min-w-0 flex-col',
            'rounded-2xl border border-[#E1E6F0]',
            'bg-white p-4 sm:p-5',
            'dark:border-gray-700 dark:bg-[#1F2937]',
            'transition-colors duration-200',
            className,
          )}
        >
          {/* INFORMATIONS */}
          <div className="flex min-w-0 items-start gap-3">
            <div className="relative shrink-0">
              <div className="flex size-14 sm:size-16 items-center justify-center overflow-hidden rounded-full bg-[#EEF1F6] dark:bg-gray-700">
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
                <div className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full border-2 border-white bg-[#15936D] text-white dark:border-[#1F2937]">
                  <Check size={17} strokeWidth={3} />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="break-words text-lg sm:text-xl font-bold text-[#171F45] dark:text-white">
                {name}
              </h3>

              <p className="mt-1 break-words text-base sm:text-lg font-medium leading-snug text-[#52617D] dark:text-gray-300">
                {position}
              </p>
            </div>
          </div>

          {/* ORGANISATION */}
          <div className="mt-3 flex min-h-[48px] items-start gap-2 pl-1 sm:pl-0">
            {independent || !organization ? (
              <>
                <UserRound
                  size={17}
                  className="mt-1 shrink-0 text-[#64748B] dark:text-gray-400"
                />
                <p className="text-base sm:text-lg font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
                  Sans structure · indépendant
                </p>
              </>
            ) : (
              <>
                <Building2
                  size={17}
                  className="mt-1 shrink-0 text-[#64748B] dark:text-gray-400"
                />
                <p className="text-base sm:text-lg font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
                  {organization}
                </p>
              </>
            )}
          </div>

          {/* PAYS ET SECTEUR */}
          <div className="mt-3 flex min-w-0 flex-wrap items-center gap-2">
            <StatusBadge
              variant="neutral"
              size="sm"
              className="!rounded-md !px-2.5 !text-sm sm:!text-base"
            >
              <span className="mr-1">{countryFlag}</span>
              {country}
            </StatusBadge>

            <StatusBadge
              variant="neutral"
              size="sm"
              className="!rounded-md !px-2.5 !text-sm sm:!text-base"
            >
              {sector}
            </StatusBadge>
          </div>

          {/* ACTIONS */}
          <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
            <AppButton
              variant="outline"
              size="md"
              icon={<MessageSquare size={19} />}
              onClick={onMessage}
              fullWidth
              className="!min-h-[52px] !px-2 !text-sm sm:!text-base"
            >
              {messageLabel}
            </AppButton>

            <AppButton
              variant="maroon"
              size="md"
              icon={<Handshake size={19} />}
              onClick={onAppointment}
              fullWidth
              className="!min-h-[52px] !px-2 !text-sm sm:!text-base"
            >
              {appointmentLabel}
            </AppButton>
          </div>
        </article>
      )}
    </>
  );
}
