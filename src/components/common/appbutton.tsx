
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
  width?: string | number;
  height?: string | number;

  form?: string;
  type?: 'button' | 'submit' | 'reset';
}

const variantClasses: Record<AppButtonVariant, string> = {
  primary: [
    'border border-transparent',
    'bg-[#29346F] text-white',
    'hover:bg-[#222B60]',
    'active:bg-[#1B2454]',
    'dark:bg-[#3B4A91] dark:hover:bg-[#4658A5]',
  ].join(' '),

  secondary: [
    'border border-[#C8CED9]',
    'bg-white text-[#52617D]',
    'hover:bg-[#F0F3FA] hover:border-[#AAB4C5]',
    'dark:border-gray-600 dark:bg-[#1F2937]',
    'dark:text-gray-200 dark:hover:bg-gray-800',
  ].join(' '),

  danger: [
    'border border-transparent',
    'bg-[#781D1D] text-white',
    'hover:bg-[#641717]',
    'active:bg-[#551313]',
    'dark:bg-[#963333] dark:hover:bg-[#AD4141]',
  ].join(' '),

  maroon: [
    'border border-transparent',
    'bg-[#781D1D] text-white',
    'hover:bg-[#641717]',
    'active:bg-[#551313]',
    'dark:bg-[#963333] dark:hover:bg-[#AD4141]',
  ].join(' '),

  outline: [
    'border border-[#C8CED9]',
    'bg-transparent text-[#52617D]',
    'hover:bg-[#E8EDF5] hover:border-[#AAB4C5]',
    'dark:text-gray-200 dark:border-gray-600',
    'dark:hover:bg-gray-800 dark:hover:border-gray-500',
  ].join(' '),

  success: [
    'border border-transparent',
    'bg-[#258675] text-white',
    'hover:bg-[#1D6F61]',
    'dark:bg-emerald-700 dark:hover:bg-emerald-800',
  ].join(' '),

  ghost: [
    'border border-transparent',
    'bg-transparent text-[#29346F]',
    'hover:bg-[#F0F3FA]',
    'dark:text-gray-200 dark:hover:bg-gray-800',
  ].join(' '),

  light: [
    'border border-transparent',
    'bg-[#F0F3FA] text-[#29346F]',
    'hover:bg-[#E3E9F4]',
    'dark:bg-gray-800 dark:text-gray-200',
    'dark:hover:bg-gray-700',
  ].join(' '),

  link: [
  'border border-transparent bg-transparent',
  'text-[20px] font-bold text-[#356A9A]',
  'hover:text-[#29346F] hover:underline underline-offset-4',
  'dark:text-blue-400 dark:hover:text-blue-300',
  'shadow-none',
].join(' '),

  dashed: [
    'border border-dashed border-[#C8CED9]',
    'bg-transparent text-[#29346F]',
    'hover:bg-[#F0F3FA] hover:border-[#29346F]',
    'dark:text-gray-200 dark:border-gray-600',
    'dark:hover:bg-gray-800 dark:hover:border-blue-400',
  ].join(' '),
};

const sizeClasses: Record<AppButtonSize, string> = {
  sm: 'min-h-9 px-3 text-base font-medium gap-2',
  md: 'min-h-11 px-4 text-lg font-semibold gap-2',
  lg: 'min-h-[52px] px-6 text-xl font-semibold gap-2.5',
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
  width,
  height,
  form,
  type = 'button',
}: AppButtonProps) {
  const buttonContent = children ?? label;

  const customStyle = {
    ...(width !== undefined ? { width } : {}),
    ...(height !== undefined ? { height } : {}),
  };

  const classes = cn(
    'inline-flex items-center justify-center',
    'rounded-lg font-semibold',
    'whitespace-nowrap',
    'transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2',
    'focus-visible:ring-[#29346F] focus-visible:ring-offset-2',
    'dark:focus-visible:ring-offset-gray-900',
    'disabled:pointer-events-none disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    variant === 'link' && 'px-1',
    fullWidth && 'w-full',
    className,
  );

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="inline-flex shrink-0 items-center justify-center">
          {icon}
        </span>
      )}

      {buttonContent !== undefined && (
        <span className="min-w-0">{buttonContent}</span>
      )}

      {icon && iconPosition === 'right' && (
        <span className="inline-flex shrink-0 items-center justify-center">
          {icon}
        </span>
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
        style={customStyle}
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
      form={form}
      onClick={onClick}
      disabled={disabled}
      style={customStyle}
      className={classes}
    >
      {content}
    </button>
  );
}
