import React from 'react';
import { Info } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';

interface DemoNoticeProps {
  title?: string;
  message?: string;
  compact?: boolean;
}

export const DemoNotice: React.FC<DemoNoticeProps> = ({
  title = 'Prototip & Örnek Veri Bildirimi',
  message = BRAND_CONFIG.aiDisclaimer,
  compact = false,
}) => {
  return (
    <div
      className={`rounded-xl bg-[#ECFDF3] border border-[#BBE9CE] flex items-start gap-3 ${
        compact ? 'px-3.5 py-2.5' : 'px-4 py-3.5'
      }`}
    >
      <div className="w-7 h-7 rounded-lg bg-white border border-[#DCECE2] text-[#15803D] flex items-center justify-center shrink-0 mt-0.5">
        <Info className="w-4 h-4" />
      </div>
      <div className="text-xs leading-relaxed text-[#1F2924]">
        <div className="flex flex-wrap items-center gap-2 mb-0.5">
          <span className="font-bold">{title}</span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EBF9F7] text-[#0F766E] border border-[#B6E5DF]">
            Örnek Veri
          </span>
        </div>
        <p className="text-[#4B5851]">{message}</p>
      </div>
    </div>
  );
};
