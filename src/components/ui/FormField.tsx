import React from 'react';

interface FormFieldProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  htmlFor,
  required = false,
  error,
  helperText,
  children,
}) => {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={htmlFor}
        className="block text-sm font-semibold text-[#292633]"
      >
        {label}
        {required && <span className="text-[#B5384B] ml-1">*</span>}
      </label>
      {children}
      {helperText && !error && (
        <p className="text-xs text-[#85818D]">{helperText}</p>
      )}
      {error && <p className="text-xs text-[#B5384B] font-medium">{error}</p>}
    </div>
  );
};

export const inputBaseClass =
  'w-full rounded-xl border border-[#E7E2F0] bg-white px-3.5 py-2.5 text-sm text-[#292633] placeholder:text-[#85818D] transition-colors';

export const inputErrorClass =
  'w-full rounded-xl border border-[#B5384B] bg-white px-3.5 py-2.5 text-sm text-[#292633] placeholder:text-[#85818D] transition-colors';
