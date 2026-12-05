import React from 'react';

interface ScoreBarProps {
  label: string;
  value: number; // 0 - 100
  accent?: 'violet' | 'pink' | 'success';
  showPercent?: boolean;
  compact?: boolean;
}

export const ScoreBar: React.FC<ScoreBarProps> = ({
  label,
  value,
  accent = 'violet',
  showPercent = true,
  compact = false,
}) => {
  const safeVal = Math.max(0, Math.min(100, Math.round(value)));
  const fillColor =
    accent === 'pink'
      ? 'bg-[#F4A6C1]'
      : accent === 'success'
      ? 'bg-[#2E8B57]'
      : 'bg-[#6C4AB6]';

  return (
    <div className={compact ? 'space-y-1' : 'space-y-1.5'}>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-[#292633]">{label}</span>
        {showPercent && (
          <span className="font-bold text-[#6C4AB6] tabular-nums">
            %{safeVal}
          </span>
        )}
      </div>
      <div className="w-full h-2 rounded-full bg-[#EEE8FA] overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${fillColor}`}
          style={{ width: `${safeVal}%` }}
        />
      </div>
    </div>
  );
};
