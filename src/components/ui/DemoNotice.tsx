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
      className={`rounded-xl bg-[#EEE8FA] border border-[#DFD5F5] flex items-start gap-3 ${
        compact ? 'px-3.5 py-2.5' : 'px-4 py-3.5'
      }`}
    >
      <div className="w-7 h-7 rounded-lg bg-white border border-[#E7E2F0] text-[#6C4AB6] flex items-center justify-center shrink-0 mt-0.5">
        <Info className="w-4 h-4" />
      </div>
      <div className="text-xs leading-relaxed text-[#292633]">
        <div className="flex flex-wrap items-center gap-2 mb-0.5">
          <span className="font-bold">{title}</span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FDF0F5] text-[#9E3D63] border border-[#F4A6C1]">
            Örnek Veri
          </span>
        </div>
        <p className="text-[#5B5766]">{message}</p>
      </div>
    </div>
  );
};
