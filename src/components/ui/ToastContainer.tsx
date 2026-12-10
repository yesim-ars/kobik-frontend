import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { ToastMessage } from '../../types';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onDismiss,
}) => {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)]"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const icon =
          toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" />
          ) : toast.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-[#B42318] shrink-0" />
          ) : (
            <Info className="w-5 h-5 text-[#0F766E] shrink-0" />
          );

        const borderAccent =
          toast.type === 'success'
            ? 'border-l-4 border-l-[#15803D]'
            : toast.type === 'error'
            ? 'border-l-4 border-l-[#B42318]'
            : 'border-l-4 border-l-[#0F766E]';

        return (
          <div
            key={toast.id}
            className={`bg-white border border-[#DCECE2] ${borderAccent} rounded-xl p-3.5 shadow-lg flex items-start gap-3`}
          >
            <div className="mt-0.5">{icon}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#292633]">
                {toast.title}
              </p>
              {toast.description && (
                <p className="text-xs text-[#85818D] mt-0.5 leading-snug">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Bildirimi kapat"
              className="text-[#85818D] hover:text-[#292633] p-0.5 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
