import { Globe, UsersRound, Lock } from 'lucide-react';
import { CategoryTabItem, CategoryTabs } from './categorytabs';


export type VisibilityValue = 'public' | 'members' | 'private';

interface VisibilityControlProps {
  value: VisibilityValue;
  onChange: (value: VisibilityValue) => void;
  className?: string;
  required?: boolean;
}

const visibilityOptions: CategoryTabItem[] = [
  {
    value: 'public',
    label: 'Public',
    icon: Globe,
  },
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
  required = false,
}: VisibilityControlProps) {
  return (
    <CategoryTabs
      items={visibilityOptions}
      value={value}
      onChange={(newValue) => {
        if (
          newValue === 'public' ||
          newValue === 'members' ||
          newValue === 'private'
        ) {
          onChange(newValue);
        }
      }}
      className={className}
    />
  );
}