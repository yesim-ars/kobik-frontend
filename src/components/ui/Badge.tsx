import React from 'react';

export type BadgeVariant =
  | 'primary'
  | 'accent'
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
  primary: 'bg-[#ECFDF3] text-[#14532D] border-[#BBE9CE]',
  accent: 'bg-[#EBF9F7] text-[#0F766E] border-[#B6E5DF]',
  // Legacy aliases mapped seamlessly into the green/teal design system
  pink: 'bg-[#ECFDF3] text-[#14532D] border-[#BBE9CE]',
  violet: 'bg-[#EBF9F7] text-[#0F766E] border-[#B6E5DF]',
  neutral: 'bg-[#F4F7F5] text-[#4B5851] border-[#DCECE2]',
  success: 'bg-[#E7F8EE] text-[#14532D] border-[#A7DFBE]',
  warning: 'bg-[#FEF6E7] text-[#925808] border-[#F7DFB2]',
  danger: 'bg-[#FEF2F2] text-[#B42318] border-[#FECDCA]',
};

const dotColors: Record<BadgeVariant, string> = {
  primary: 'bg-[#15803D]',
  accent: 'bg-[#0F766E]',
  pink: 'bg-[#15803D]',
  violet: 'bg-[#0F766E]',
  neutral: 'bg-[#5F6D66]',
  success: 'bg-[#15803D]',
  warning: 'bg-[#C27D14]',
  danger: 'bg-[#B42318]',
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
