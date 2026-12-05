import React from 'react';

export type BadgeVariant =
  | 'violet'
  | 'pink'
  | 'neutral'
  | 'success'
  | 'warning'
  | 'danger';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

const styles: Record<BadgeVariant, string> = {
  violet: 'bg-[#EEE8FA] text-[#6C4AB6] border-[#DFD5F5]',
  pink: 'bg-[#FDF0F5] text-[#9E3D63] border-[#F4A6C1]',
  neutral: 'bg-[#F5F3F7] text-[#5B5766] border-[#E7E2F0]',
  success: 'bg-[#EDF7F1] text-[#1F6E43] border-[#CBEAD7]',
  warning: 'bg-[#FEF6E7] text-[#9A6310] border-[#F7DFB2]',
  danger: 'bg-[#FDEEEF] text-[#B5384B] border-[#F6CBD1]',
};

const dotColors: Record<BadgeVariant, string> = {
  violet: 'bg-[#6C4AB6]',
  pink: 'bg-[#F4A6C1]',
  neutral: 'bg-[#85818D]',
  success: 'bg-[#1F6E43]',
  warning: 'bg-[#C27D14]',
  danger: 'bg-[#B5384B]',
};

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  children,
  className = '',
  dot = false,
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap ${styles[variant]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
};
