
import { useState } from 'react';
import { Plus } from 'lucide-react';

import { ResourceCard } from './resource-card';
import { AppButton } from '../../../components/common/appbutton';

import { resourceResultsData } from '../data/resource-results.data';

interface ResourceResultSectionProps {
  className?: string;
  initialVisibleCount?: number;
  itemsPerPage?: number;
}

export function ResourceResultSection({
  className = '',
  initialVisibleCount = 3,
  itemsPerPage = 3,
}: ResourceResultSectionProps) {
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount);

  const totalResources = resourceResultsData.length;

  const visibleResources = resourceResultsData.slice(
    0,
    visibleCount,
  );

  const handleShowMore = () => {
    setVisibleCount((previous) =>
      Math.min(previous + itemsPerPage, totalResources),
    );
  };

  return (
    <section className={`w-full min-w-0 ${className}`}>
      {/* RESOURCE LIST */}
      {visibleResources.length > 0 ? (
        <div className="flex min-w-0 flex-col gap-4">
          {visibleResources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-[#DCE3ED] bg-white p-6 text-center dark:border-gray-700 dark:bg-gray-900">
          <p className="text-lg font-bold text-[#171F45] dark:text-white">
            Aucune ressource disponible
          </p>

          <p className="mt-2 text-sm text-[#64748B] dark:text-gray-400">
            Les ressources seront affichées ici lorsqu'elles seront disponibles.
          </p>
        </div>
      )}

      {/* PAGINATION */}
      {totalResources > 0 && (
        <div className="mt-7 flex flex-col items-center gap-4">
          <p className="text-base font-semibold text-[#64748B] dark:text-gray-400">
            <span className="text-[#171F45] dark:text-white">
              {visibleResources.length.toLocaleString('fr-FR')}
            </span>
            {' sur '}
            {totalResources.toLocaleString('fr-FR')}
          </p>

          {visibleCount < totalResources && (
            <AppButton
              variant="outline"
              size="lg"
              icon={<Plus size={20} />}
              onClick={handleShowMore}
              className="min-w-[200px]"
            >
              Afficher plus
            </AppButton>
          )}
        </div>
      )}
    </section>
  );
}
