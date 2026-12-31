import { CalendarDays } from 'lucide-react';

import { MultiSelectField } from '../../../components/common/multiselectfield';
import { SelectField } from '../../../components/common/selectfield';

import type { NewsPageData } from '../types/news.types';

interface NewsFiltersProps {
  data: NewsPageData;
  selectedCategory: string[];
  selectedDate: string;
  onCategoryChange: (values: string[]) => void;
  onDateChange: (value: string) => void;
}

export function NewsFilters({
  data,
  selectedCategory,
  selectedDate,
  onCategoryChange,
  onDateChange,
}: NewsFiltersProps) {
  return (
    <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      {/* CATÉGORIES */}
      <div className="min-w-0 flex-1">
        <MultiSelectField
          options={data.categories}
          value={selectedCategory}
          onChange={onCategoryChange}
          maxSelections={1}
          showCount={false}
          showLimit={false}
        />
      </div>

      {/* FILTRE PAR DATE */}
      <div className="w-full shrink-0 lg:w-[250px]">
        <SelectField
          id="news-date"
          aria-label="Filtrer les actualités par date"
          value={selectedDate}
          onChange={(event) => onDateChange(event.target.value)}
          options={data.dateOptions}
          icon={<CalendarDays size={20} />}
        />
      </div>
    </div>
  );
}