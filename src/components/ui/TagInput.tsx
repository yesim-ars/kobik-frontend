import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface TagInputProps {
  label: string;
  tags: string[];
  onChange: (nextTags: string[]) => void;
  placeholder?: string;
  suggestions?: string[];
  error?: string;
  required?: boolean;
  helperText?: string;
}

export const TagInput: React.FC<TagInputProps> = ({
  label,
  tags,
  onChange,
  placeholder = 'Yazıp Enter tuşuna basın...',
  suggestions = [],
  error,
  required = false,
  helperText,
}) => {
  const [inputValue, setInputValue] = useState('');

  const addTag = (raw: string) => {
    const cleaned = raw.trim();
    if (!cleaned) return;
    if (tags.some((t) => t.toLowerCase() === cleaned.toLowerCase())) {
      setInputValue('');
      return;
    }
    onChange([...tags, cleaned]);
    setInputValue('');
  };

  const removeTag = (tagToRemove: string) => {
    onChange(tags.filter((t) => t !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(inputValue);
    }
  };

  const availableSuggestions = suggestions.filter(
    (s) => !tags.some((t) => t.toLowerCase() === s.toLowerCase())
  );

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-[#292633]">
        {label}
        {required && <span className="text-[#B5384B] ml-1">*</span>}
      </label>

      <div
        className={`rounded-xl border bg-white p-2.5 transition-colors ${
          error ? 'border-[#B42318]' : 'border-[#DCECE2]'
        }`}
      >
        <div className="flex flex-wrap gap-1.5 mb-2">
          {tags.length === 0 ? (
            <span className="text-xs text-[#5F6D66] px-1 py-0.5">
              Henüz eklenmedi
            </span>
          ) : (
            tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ECFDF3] text-[#14532D] border border-[#BBE9CE] text-xs font-semibold"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  aria-label={`${tag} etiketini kaldır`}
                  className="hover:text-[#1F2924] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="flex-1 text-sm text-[#1F2924] placeholder:text-[#5F6D66] bg-[#FFFDF8] border border-[#DCECE2] rounded-lg px-3 py-1.5"
          />
          <button
            type="button"
            onClick={() => addTag(inputValue)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#ECFDF3] text-[#14532D] hover:bg-[#DDF7E8] border border-[#BBE9CE] text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Ekle
          </button>
        </div>
      </div>

      {availableSuggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-xs text-[#5F6D66]">Öneriler:</span>
          {availableSuggestions.slice(0, 6).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => addTag(item)}
              className="text-xs px-2 py-0.5 rounded-md border border-[#DCECE2] bg-white text-[#4B5851] hover:border-[#15803D] hover:text-[#14532D] transition-colors cursor-pointer"
            >
              + {item}
            </button>
          ))}
        </div>
      )}

      {helperText && !error && (
        <p className="text-xs text-[#85818D]">{helperText}</p>
      )}
      {error && <p className="text-xs text-[#B5384B] font-medium">{error}</p>}
    </div>
  );
};
