import {
  Link2,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  KeyRound,
  LogOut,
} from 'lucide-react';

import type { CurrentAffiliation } from '../types/affiliation.types';
import { DetailsCard } from '../../../components/common/detailscard';
import { ColoredText } from '../../../components/common/coloredtext';
import { AppButton } from '../../../components/common/appbutton';
import { InlineMeta } from '../../../components/common/inline-meta';
import { StatusBadge } from '../../../components/common/statusbadge';
import { InputField } from '../../../components/common/inputfield';

interface AffiliationCurrentCardProps {
  affiliation: CurrentAffiliation;
  onLeave?: () => void;
}

export function AffiliationCurrentCard({
  affiliation,
  onLeave,
}: AffiliationCurrentCardProps) {
  return (
    <DetailsCard
      title="Affiliation actuelle"
      icon={<Link2 size={26} />}
      padding="md"
      contentClassName="-mt-8 flex flex-col gap-4"
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <ColoredText
            variant="muted"
            size="lg"
            text={affiliation.since}
          />

          {affiliation.canLeave && (
            <AppButton
              variant="outline"
              size="lg"
              icon={<LogOut size={21} />}
              onClick={onLeave}
              className="border-[#D9A6AA] text-[#A32632] hover:bg-[#FCEAEA] hover:border-[#A32632] dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950/30"
            >
              Me retirer de la structure
            </AppButton>
          )}
        </div>
      }
    >
      {/* ORGANISATION */}
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
        {/* LOGO */}
        <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#293B70] text-white">
          {affiliation.organizationLogo ? (
            <img
              src={affiliation.organizationLogo}
              alt={affiliation.organizationName}
              className="size-full object-contain"
            />
          ) : (
            <span className="text-2xl font-bold">
              {affiliation.organizationInitials}
            </span>
          )}
        </div>

        {/* ORGANISATION DETAILS */}
        <div className="min-w-0 flex-1 space-y-1.5">
          <h3 className="break-words text-lg font-bold text-[#293B70] dark:text-white sm:text-xl">
            {affiliation.organizationName}
          </h3>

          <InlineMeta
            items={[
              `${affiliation.city}, ${affiliation.country}`,
              affiliation.organizationType,
              ...(affiliation.isVerified
                ? [
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#168267]">
                      <BadgeCheck
                        size={20}
                        fill="currentColor"
                        className="text-[#168267]"
                      />
                      <span>vérifiée</span>
                    </span>,
                  ]
                : []),
            ]}
          />

          {/* STATUS BADGES */}
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge
              variant={affiliation.status.variant}
              size="md"
              icon={<CheckCircle2 size={17} />}
            >
              {affiliation.status.label}
            </StatusBadge>

            {affiliation.isAdministrator && (
              <StatusBadge
                variant="info"
                size="md"
                icon={<KeyRound size={17} />}
              >
                {affiliation.administrationLabel}
              </StatusBadge>
            )}
          </div>
        </div>
      </div>

      {/* OCCUPIED POSITION */}
      <div className="max-w-md space-y-1">
        <InputField
          id="affiliation-role"
          label="Poste occupé"
          value={affiliation.role}
          readOnly
          icon={<BriefcaseBusiness size={21} />}
          labelClassName="!text-base sm:!text-lg"
          inputClassName="!text-sm sm:!text-base"
        />

        <ColoredText
          variant="muted"
          size="md"
          text={affiliation.roleDescription}
          className="items-start"
        />
      </div>
    </DetailsCard>
  );
}