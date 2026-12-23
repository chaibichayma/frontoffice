import { CategoryTabs } from '../../../components/common/categorytabs';
import { administrationTabs } from '../data/administration.data';
import type { AdministrationTabValue } from '../types/administration.types';

interface AdministrationTabsProps {
  value: AdministrationTabValue;
  onChange: (value: AdministrationTabValue) => void;
}

export function AdministrationTabs({
  value,
  onChange,
}: AdministrationTabsProps) {
  return (
    <CategoryTabs
      items={administrationTabs}
      value={value}
      onChange={(newValue) =>
        onChange(newValue as AdministrationTabValue)
      }
      className="w-fit max-w-full"
    />
  );
}