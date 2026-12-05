import React from 'react';
import { Card } from './Card';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
}) => {
  return (
    <Card className="text-center py-12 px-6 flex flex-col items-center justify-center">
      <div className="w-12 h-12 rounded-2xl bg-[#EEE8FA] text-[#6C4AB6] flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-base font-bold text-[#292633] mb-1.5">{title}</h3>
      <p className="text-sm text-[#85818D] max-w-md mb-5">{description}</p>
      {action}
    </Card>
  );
};
