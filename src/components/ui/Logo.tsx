import React from 'react';
import { BRAND_CONFIG } from '../../config/brand';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showTagline = false }) => {
  const iconBox =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg text-sm'
      : size === 'lg'
      ? 'w-11 h-11 rounded-xl text-lg'
      : 'w-9 h-9 rounded-xl text-base';
  const textSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} bg-[#15803D] text-white font-bold flex items-center justify-center relative shrink-0`}
        aria-hidden="true"
      >
        <span>K</span>
        <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] border-2 border-[#FFFDF8] absolute -top-0.5 -right-0.5" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className={`${textSize} font-bold tracking-tight text-[#1F2924]`}>
          {BRAND_CONFIG.name}
        </span>
        {showTagline && (
          <span className="text-xs text-[#5F6D66] font-medium">
            Kariyer Karar Destek
          </span>
        )}
      </div>
    </div>
  );
};
