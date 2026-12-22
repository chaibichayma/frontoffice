

import type { MyEventsCategoriesProps } from '../types/my-events.types';
import { myEventsTabs } from '../data/my-events.data';
import { CategoryTabs } from '../../../components/common/categorytabs';

export function MyEventsCategories({
  value,
  onChange,
}: MyEventsCategoriesProps) {
  return (
    <CategoryTabs
      items={myEventsTabs}
      value={value}
      onChange={(newValue) =>
        onChange(newValue as MyEventsCategoriesProps['value'])
      }
      className="w-fit max-w-full"
    />
  );
}