import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'lavender' | 'green' | 'subtle';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverable?: boolean;
}

const variantMap = {
  default: 'bg-white border border-[#DCECE2]',
  lavender: 'bg-[#ECFDF3] border border-[#BBE9CE]',
  green: 'bg-[#ECFDF3] border border-[#BBE9CE]',
  subtle: 'bg-[#FFFDF8] border border-[#E5EAE6]',
};

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6 sm:p-7',
};

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'md',
  hoverable = false,
  className = '',
  children,
  ...rest
}) => {
  return (
    <div
      className={`rounded-2xl shadow-[0_2px_10px_rgba(20,48,32,0.04)] ${variantMap[variant]} ${paddingMap[padding]} ${
        hoverable
          ? 'transition-all duration-150 hover:shadow-[0_6px_20px_rgba(20,48,32,0.08)] hover:border-[#86CFA5]'
          : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
