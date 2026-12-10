import React from 'react';

interface ScoreBarProps {
  label: string;
  value: number; // 0 - 100
  accent?: 'primary' | 'violet' | 'pink' | 'success' | 'warning';
  showPercent?: boolean;
  compact?: boolean;
}

export const ScoreBar: React.FC<ScoreBarProps> = ({
  label,
  value,
  accent = 'primary',
  showPercent = true,
  compact = false,
}) => {
  const safeVal = Math.max(0, Math.min(100, Math.round(value)));
  const fillColor =
    accent === 'violet'
      ? 'bg-[#0F766E]'
      : accent === 'warning'
      ? 'bg-[#C27D14]'
      : accent === 'success'
      ? 'bg-[#15803D]'
      : 'bg-[#15803D]';

  return (
    <div className={compact ? 'space-y-1' : 'space-y-1.5'}>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-[#1F2924]">{label}</span>
        {showPercent && (
          <span className="font-bold text-[#14532D] tabular-nums">
            %{safeVal}
          </span>
        )}
      </div>
      <div className="w-full h-2 rounded-full bg-[#ECFDF3] border border-[#DDF4E6] overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${fillColor}`}
          style={{ width: `${safeVal}%` }}
        />
      </div>
    </div>
  );
};
