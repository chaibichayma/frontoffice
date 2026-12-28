
import { useState } from 'react';
import {
  MessageSquare,
  MessageCircle,
  BadgeCheck,
  Leaf,
} from 'lucide-react';

import type { Organizer } from '../types/organizer.types';
import { organizerData } from '../data/organizer.data';

import { WhiteCard } from '../../../../components/common/whitecard';
import { AppButton } from '../../../../components/common/appbutton';
import { InfoBanner } from '../../../../components/common/infobanner';
import { HistorySection } from '../../../../components/common/historysection';

interface OrganizerCardProps {
  organizer?: Organizer;
  onContact?: (organizer: Organizer) => void;
}

export function OrganizerCard({
  organizer = organizerData,
  onContact,
}: OrganizerCardProps) {
  const [imageError, setImageError] = useState(false);

  const handleContact = () => {
    onContact?.(organizer);
  };

  return (
    <WhiteCard
      padding="lg"
      showHeader={false}
      className="w-full max-w-full sm:max-w-[520px]"
      contentClassName="!p-0"
    >
      <HistorySection
        title={
          <span className="inline-flex items-center gap-3">
            <MessageSquare
              size={22}
              className="shrink-0 text-[#356A9A] dark:text-blue-400"
            />
            Organisateur
          </span>
        }
        divider={false}
        gap="md"
        className="!rounded-none !bg-transparent !p-6 sm:!p-7"
        headerClassName="!pb-4"
        contentClassName="!gap-0"
      >
        {/* INFORMATIONS ORGANISATEUR */}
        <div className="flex min-w-0 items-center gap-4">

          {/* LOGO */}
          <div className="flex size-[72px] shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#414B69] dark:bg-gray-700">
            {organizer.logoUrl && !imageError ? (
              <img
                src={organizer.logoUrl}
                alt={`Logo ${organizer.name}`}
                onError={() => setImageError(true)}
                className="h-full w-full object-contain p-2"
              />
            ) : (
              <Leaf
                size={36}
                strokeWidth={1.8}
                className="text-white"
              />
            )}
          </div>

          {/* NOM ET LOCALISATION */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="break-words text-lg font-bold leading-tight text-[#202943] dark:text-white sm:text-xl">
                {organizer.name}
              </h3>

              {organizer.verified && (
                <BadgeCheck
                  size={25}
                  fill="#168B69"
                  className="shrink-0 text-white"
                  strokeWidth={2}
                />
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-base font-medium text-[#64748B] dark:text-gray-400 sm:text-lg">
                {organizer.location}
              </span>

              <span
                className="text-xl leading-none"
                role="img"
                aria-label={organizer.country}
              >
                {organizer.countryFlag}
              </span>
            </div>
          </div>
        </div>

        {/* BOUTON CONTACT */}
        <AppButton
          variant="outline"
          size="lg"
          fullWidth
          icon={<MessageCircle size={19} />}
          onClick={handleContact}
          className="!mt-4 !min-h-[56px] !border-[#D1D5DB] !bg-transparent !text-[#52617D] hover:!bg-gray-50 dark:!border-gray-600 dark:!text-gray-200 dark:hover:!bg-gray-800"
        >
          Contacter l’organisateur
        </AppButton>

        {/* MESSAGE D'INFORMATION */}
        <InfoBanner
          icon={null}
          message={organizer.message}
          className="!mt-3 !items-start !gap-0"
          textClassName="!text-base !font-medium !leading-[1.8] sm:!text-lg"
        />
      </HistorySection>
    </WhiteCard>
  );
}
