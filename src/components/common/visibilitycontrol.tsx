
import { UsersRound, Lock } from 'lucide-react';
import { CategoryTabs, type CategoryTabItem } from '@/components/common/categorytabs';

export type VisibilityValue = 'members' | 'private';

interface VisibilityControlProps {
  value: VisibilityValue;
  onChange: (value: VisibilityValue) => void;
  className?: string;
}

const visibilityOptions: CategoryTabItem[] = [
  {
    value: 'members',
    label: 'Membres connectés',
    icon: UsersRound,
  },
  {
    value: 'private',
    label: 'Privé',
    icon: Lock,
  },
];

export function VisibilityControl({
  value,
  onChange,
  className,
}: VisibilityControlProps) {
  return (
    <CategoryTabs
      items={visibilityOptions}
      value={value}
      onChange={(newValue) => onChange(newValue as VisibilityValue)}
      className={className}
    />
  );
}
