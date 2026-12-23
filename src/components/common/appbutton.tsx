
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export type AppButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'danger'
  | 'success'
  | 'ghost'
  | 'light'
  | 'link'
  | 'dashed'
  | 'maroon';

export type AppButtonSize = 'sm' | 'md' | 'lg';

interface AppButtonProps {
  variant?: AppButtonVariant;
  size?: AppButtonSize;
  label?: ReactNode;
  children?: ReactNode;
  to?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  form?: string;
  type?: 'button' | 'submit' | 'reset';
}

const variantClasses: Record<AppButtonVariant, string> = {
  primary: [
    'bg-[#29346F] text-white border border-transparent',
    'hover:bg-[#222B60]',
    'dark:bg-[#3B4A91] dark:hover:bg-[#4658A5]',
  ].join(' '),

  secondary: [
    'bg-[#781D1D] text-white border border-transparent',
    'hover:bg-[#641717]',
    'dark:bg-[#963333] dark:hover:bg-[#AD4141]',
  ].join(' '),

  outline: [
    'bg-transparent text-[#52617D]',
    'border border-[#C8CED9]',
    'hover:bg-[#E8EDF5] hover:border-[#AAB4C5]',
    'dark:text-gray-200 dark:border-gray-600',
    'dark:hover:bg-gray-800 dark:hover:border-gray-500',
  ].join(' '),

  danger: [
    'bg-[#DC2626] text-white border border-transparent',
    'hover:bg-[#B91C1C]',
    'dark:bg-red-700 dark:hover:bg-red-800',
  ].join(' '),

  success: [
    'bg-[#258675] text-white border border-transparent',
    'hover:bg-[#1D6F61]',
    'dark:bg-emerald-700 dark:hover:bg-emerald-800',
  ].join(' '),

  ghost: [
    'bg-transparent text-[#29346F] border border-transparent',
    'hover:bg-[#F0F3FA]',
    'dark:text-gray-200 dark:hover:bg-gray-800',
  ].join(' '),

  light: [
    'bg-[#F0F3FA] text-[#29346F] border border-transparent',
    'hover:bg-[#E3E9F4]',
    'dark:bg-gray-800 dark:text-gray-200',
    'dark:hover:bg-gray-700',
  ].join(' '),

  link: [
    'bg-transparent border border-transparent',
    'text-[#356A9A]',
    'hover:text-[#29346F]',
    'hover:underline underline-offset-4',
    'dark:text-blue-400 dark:hover:text-blue-300',
    'shadow-none',
  ].join(' '),

  dashed: [
    'bg-transparent text-[#29346F]',
    'border border-dashed border-[#C8CED9]',
    'hover:bg-[#F0F3FA] hover:border-[#29346F]',
    'dark:text-gray-200 dark:border-gray-600',
    'dark:hover:bg-gray-800 dark:hover:border-blue-400',
  ].join(' '),

  maroon: [
    'bg-[#781D1D] text-white border border-transparent',
    'hover:bg-[#641717]',
    'active:bg-[#551313]',
    'dark:bg-[#963333] dark:hover:bg-[#AD4141]',
  ].join(' '),
};

const sizeClasses: Record<AppButtonSize, string> = {
  sm: 'min-h-10 px-4 text-base font-bold gap-2',
  md: 'min-h-12 px-5 text-lg font-bold gap-2.5',
  lg: 'min-h-16 px-7 text-xl font-bold gap-3',
};

export function AppButton({
  variant = 'primary',
  size = 'md',
  label,
  children,
  to,
  onClick,
  disabled = false,
  className,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  type = 'button',
}: AppButtonProps) {
  const isLinkVariant = variant === 'link';

  // Children take priority over label
  const buttonContent = children ?? label;

  const classes = cn(
    'inline-flex items-center justify-center',
    'rounded-lg font-bold',
    'whitespace-nowrap',
    'transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2',
    'focus-visible:ring-[#29346F] focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    isLinkVariant && 'px-1',
    fullWidth && 'w-full',
    className,
  );

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="shrink-0">{icon}</span>
      )}

      <span>{buttonContent}</span>

      {icon && iconPosition === 'right' && (
        <span className="shrink-0">{icon}</span>
      )}
    </>
  );

  if (to) {
    return (
      <Link
        to={disabled ? '#' : to}
        onClick={disabled ? (event) => event.preventDefault() : onClick}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        className={cn(
          classes,
          disabled && 'pointer-events-none opacity-50',
        )}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {content}
    </button>
  );
}
