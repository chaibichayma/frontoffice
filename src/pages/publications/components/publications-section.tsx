
import { useMemo, useState } from 'react';
import {
  Box,
  Sun,
  BriefcaseBusiness,
  Plus,
  Pencil,
  EyeOff,
  Eye,
  X,
  CheckCircle2,
  Clock3,
  AlertCircle,
  FileText,
} from 'lucide-react';

import { publicationsData } from '../data/publications.data';

import type {
  Publication,
  PublicationStatus,
  PublicationsSectionProps,
} from '../types/publications.types';

import { CategoryTabItem, CategoryTabs } from '../../../components/common/categorytabs';
import { StatusBadge } from '../../../components/common/statusbadge';
import { PageHeader } from '../../../components/common/pageheader';
import { AppButton } from '../../../components/common/appbutton';
import { WhiteCard } from '../../../components/common/whitecard';
import { AppSearch } from '../../../components/common/appsearch';
import { SelectField } from '../../../components/common/selectfield';
import { HistoryItem, HistorySection } from '../../../components/common/historysection';

const publicationTabs: CategoryTabItem[] = [
  {
    value: 'all',
    label: 'Toutes',
    count: 7,
    icon: Box,
  },
  {
    value: 'online',
    label: 'En ligne',
    count: 3,
    icon: CheckCircle2,
  },
  {
    value: 'pending',
    label: 'À valider',
    count: 2,
    icon: Clock3,
  },
  {
    value: 'correction',
    label: 'À corriger',
    count: 2,
    icon: AlertCircle,
  },
];

const typeOptions = [
  { label: 'Tous les types', value: 'all' },
  { label: 'Produit', value: 'Produit' },
  { label: 'Service', value: 'Service' },
  { label: 'Opportunité', value: 'Opportunité' },
];

const statusConfig: Record<
  PublicationStatus,
  {
    label: string;
    variant: 'success' | 'info' | 'warning' | 'danger' | 'neutral';
  }
> = {
  online: {
    label: 'En ligne',
    variant: 'success',
  },
  pending: {
    label: 'Modification en attente de validation',
    variant: 'info',
  },
  refused: {
    label: 'Refusée',
    variant: 'danger',
  },
  hidden: {
    label: 'Masquée',
    variant: 'neutral',
  },
  draft: {
    label: 'Brouillon',
    variant: 'warning',
  },
};

const typeIcons = {
  Produit: Box,
  Service: Sun,
  Opportunité: BriefcaseBusiness,
};

export function PublicationsSection({
  data = publicationsData,
  onCreate,
  onEdit,
  onHide,
  onDelete,
}: PublicationsSectionProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const filteredPublications = useMemo(() => {
    return data.publications.filter((publication) => {
      const matchesSearch = publication.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        selectedType === 'all' || publication.type === selectedType;

      const matchesStatus =
        activeFilter === 'all' ||
        (activeFilter === 'online' && publication.status === 'online') ||
        (activeFilter === 'pending' && publication.status === 'pending') ||
        (activeFilter === 'correction' &&
          ['refused', 'hidden'].includes(publication.status));

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [data.publications, activeFilter, search, selectedType]);

  const getTypeBadge = (publication: Publication) => {
    const Icon = typeIcons[publication.type];

    return (
      <StatusBadge
        variant="info"
        size="sm"
        icon={<Icon size={15} />}
      >
        {publication.type}
      </StatusBadge>
    );
  };

  const getStatusBadge = (status: PublicationStatus) => {
    const config = statusConfig[status];

    return (
      <StatusBadge
        variant={config.variant}
        size="sm"
        icon={
          status === 'online' ? (
            <CheckCircle2 size={15} />
          ) : status === 'pending' ? (
            <Clock3 size={15} />
          ) : undefined
        }
      >
        {config.label}
      </StatusBadge>
    );
  };

  return (
    <div className="w-full min-w-0 flex flex-col gap-4">
      {/* PAGE HEADER */}
      <PageHeader
        title={data.title}
        description={data.description}
        actions={
          <AppButton
            variant="primary"
            label="Nouvelle publication"
            size="lg"
            icon={<Plus size={21} />}
            onClick={onCreate}
          />
        }
      />

      {/* PUBLICATIONS CARD */}
      <WhiteCard
        padding="lg"
        title="Publications"
        icon={
          <Box
            size={25}
            className="text-[#293B70] dark:text-blue-300"
          />
        }
        description={data.statsDescription}
        headerClassName="!pb-3"
        contentClassName="!pt-0 flex flex-col gap-4"
      >
        {/* FILTERS */}
        <div className="flex min-w-0 flex-col gap-2.5">
          <div className="grid min-w-0 grid-cols-1 gap-2.5 xl:grid-cols-[1.35fr_1fr]">
            <CategoryTabs
              items={publicationTabs}
              value={activeFilter}
              onChange={setActiveFilter}
            />

            <AppSearch
              value={search}
              onChange={setSearch}
              placeholder="Rechercher un titre"
            />
          </div>

          <div className="flex justify-end">
            <SelectField
              value={selectedType}
              onChange={(event) => setSelectedType(event.target.value)}
              options={typeOptions}
            />
          </div>
        </div>

        {/* PUBLICATION LIST */}
        <HistorySection
          title=""
          divider={false}
          gap="none"
          contentClassName="divide-y divide-[#E1E6F0] dark:divide-gray-700"
        >
          {filteredPublications.length > 0 ? (
            filteredPublications.map((publication) => (
              <HistoryItem
                key={publication.id}
                title={publication.title}
                avatar={
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#E8EEDB] text-[#65764A] dark:bg-gray-700 dark:text-gray-200 sm:size-16">
                    {publication.type === 'Produit' ? (
                      <Box size={27} strokeWidth={1.5} />
                    ) : publication.type === 'Service' ? (
                      <Sun size={27} strokeWidth={1.5} />
                    ) : (
                      <BriefcaseBusiness size={27} strokeWidth={1.5} />
                    )}
                  </div>
                }
                badge={
                  <div className="flex flex-wrap items-center gap-1.5">
                    {getTypeBadge(publication)}
                    {getStatusBadge(publication.status)}
                  </div>
                }
                description={
                  <div className="flex flex-col gap-1.5">
                    <p>
                      Au nom de {publication.organization} · {publication.modified}
                    </p>

                    {publication.notice && (
                      <div className="flex items-start gap-2 rounded-lg bg-[#F5F7FB] px-3 py-2 text-sm font-medium text-[#64748B] dark:bg-gray-800 dark:text-gray-300">
                        <AlertCircle
                          size={16}
                          className="mt-0.5 shrink-0"
                        />
                        <span>{publication.notice}</span>
                      </div>
                    )}
                  </div>
                }
                trailing={
                  <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1.5 text-sm text-[#64748B] dark:text-gray-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Eye size={17} />
                      <strong>{publication.views}</strong> vues
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                      <span className="text-base">▢</span>
                      <strong>{publication.contacts}</strong> contacts
                    </span>
                  </div>
                }
                action={
                  <div className="flex shrink-0 items-center gap-1.5">
                    <AppButton
                      variant="outline"
                      size="sm"
                      icon={<Pencil size={17} />}
                      onClick={() => onEdit?.(publication)}
                    />

                    {publication.status === 'hidden' ? (
                      <AppButton
                        variant="outline"
                        size="sm"
                        icon={<Eye size={17} />}
                        onClick={() => onHide?.(publication)}
                      />
                    ) : (
                      <AppButton
                        variant="outline"
                        size="sm"
                        icon={<EyeOff size={17} />}
                        onClick={() => onHide?.(publication)}
                      />
                    )}

                    <AppButton
                      variant="outline"
                      size="sm"
                      icon={<X size={18} />}
                      onClick={() => onDelete?.(publication)}
                    />
                  </div>
                }
                className="flex-col items-stretch gap-2.5 py-3 sm:flex-row sm:items-center sm:gap-3.5"
                contentClassName="min-w-0"
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 py-7 text-center">
              <FileText
                size={30}
                className="text-[#94A3B8]"
              />

              <p className="text-base font-semibold text-[#64748B] dark:text-gray-300">
                Aucune publication trouvée.
              </p>

              <p className="text-sm text-[#94A3B8]">
                Essayez de modifier vos filtres ou votre recherche.
              </p>
            </div>
          )}
        </HistorySection>
      </WhiteCard>
    </div>
  );
}
