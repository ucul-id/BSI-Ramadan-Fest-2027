import React from 'react';

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  editMode: boolean;
  multiline?: boolean;
  className?: string;
  placeholder?: string;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'div';
  dark?: boolean;
}

export const EditableText: React.FC<EditableTextProps> = ({
  value,
  onChange,
  editMode,
  multiline = false,
  className = '',
  placeholder = 'Tulis teks...',
  as = 'span',
  dark = false,
}) => {
  if (!editMode) {
    const Tag = as;
    return <Tag className={className}>{value}</Tag>;
  }

  const fieldClasses = dark
    ? 'bg-white/10 text-white placeholder-white/50 border border-[#F8AD3C]/60 focus:border-[#F8AD3C] focus:bg-white/15'
    : 'bg-[#00A39D]/5 text-inherit placeholder-[#004542]/40 border border-[#00A39D]/50 focus:border-[#00A39D] focus:bg-white';

  if (multiline) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onClick={(e) => e.stopPropagation()}
        placeholder={placeholder}
        rows={Math.max(2, Math.min(6, Math.ceil(value.length / 55)))}
        className={`w-full rounded-md px-2.5 py-1.5 outline-none transition-colors resize-y ${fieldClasses} ${className}`}
      />
    );
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onClick={(e) => e.stopPropagation()}
      placeholder={placeholder}
      className={`w-full rounded-md px-2 py-0.5 outline-none transition-colors ${fieldClasses} ${className}`}
    />
  );
};
