import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'lavender' | 'subtle';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverable?: boolean;
}

const variantMap = {
  default: 'bg-white border border-[#E7E2F0]',
  lavender: 'bg-[#EEE8FA] border border-[#DFD5F5]',
  subtle: 'bg-[#FFFDF8] border border-[#EAE5DC]',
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
      className={`rounded-2xl shadow-[0_2px_10px_rgba(41,38,51,0.04)] ${variantMap[variant]} ${paddingMap[padding]} ${
        hoverable
          ? 'transition-all duration-150 hover:shadow-[0_6px_20px_rgba(41,38,51,0.07)] hover:border-[#CFC3E8]'
          : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
