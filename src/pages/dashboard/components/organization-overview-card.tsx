
import {
  Building2,
  UsersRound,
  BadgeCheck,
  Plus,
  ChevronRight,
} from 'lucide-react';
import { DetailsCard } from '../../../components/common/detailscard';
import { AppButton } from '../../../components/common/appbutton';
import { InfoNote } from '../../../components/common/infonote';
import { NumberTitle } from '../../../components/common/number-title';
import { HistoryItem, HistorySection } from '../../../components/common/historysection';
import { organizationOverviewData } from '../data/organization-overview.data';



export function OrganizationOverviewCard() {
  const data = organizationOverviewData;

  return (
    <DetailsCard
      title={data.name}
      headerClassName="!pb-0"
      icon={
        <Building2
          size={23}
          className="text-[#293B70] dark:text-white"
        />
      }
      headerAction={
        <AppButton
          variant="link"
          size="md"
          label="Administrer"
          icon={<ChevronRight size={19} />}
          iconPosition="right"
          to="/organization/manage"
        />
      }
      padding="md"
      footerIcon={
        data.verified ? (
          <BadgeCheck
            size={28}
            className="fill-[#258675] text-white"
          />
        ) : undefined
      }
      footerTitle={data.verified ? 'Structure vérifiée' : 'Structure non vérifiée'}
      footerAction={
        <AppButton
          variant="outline"
          size="md"
          label="Publier"
          icon={<Plus size={19} />}
          to="/publications/create"
        />
      }
      footerClassName="bg-[#F8FAFC] dark:bg-[#182230]"
    >

      <div className="space-y-5 -mt-3">

        {/* AFFILIATION REQUESTS */}
        {data.pendingRequests > 0 && (
          <InfoNote
            variant="info"
            icon={
              <UsersRound
                size={22}
                className="text-[#293B70]"
              />
            }
            title={`${data.pendingRequests} demandes d'affiliation attendent votre réponse`}
            description={data.requestNames}
            className="bg-[#F0F5FC] border-[#E1E8F2]"
            action={
              <AppButton
                variant="primary"
                size="md"
                label="Examiner les demandes"
                to="/organization/affiliation-requests"
              />
            }
          />
        )}

        {/* ORGANIZATION STATISTICS */}
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          {data.stats.map((stat, index) => (
            <NumberTitle
              key={index}
              number={stat.number}
              title={stat.title}
            />
          ))}
        </div>

        {/* PROFILE VISITORS */}
        <HistorySection
          title={data.visitorsTitle}
          divider
          gap="none"
          headerClassName="pb-2"
          contentClassName="divide-y divide-[#E1E6F0] dark:divide-gray-700"
        >
          {data.visitors.map((visitor) => (
            <HistoryItem
              key={visitor.id}
              title={visitor.name}
              description={visitor.description}
              trailing={visitor.date}
              avatar={
                <div
                  className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${visitor.avatarColor}`}
                >
                  {visitor.initials}
                </div>
              }
              className="py-3"
            />
          ))}
        </HistorySection>

      </div>
    </DetailsCard>
  );
}
