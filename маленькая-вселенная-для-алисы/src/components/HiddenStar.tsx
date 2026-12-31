import React from 'react';
import { Sparkles, Check } from 'lucide-react';
import { Language } from '../types/universe';

interface HiddenStarProps {
  id: string;
  found: boolean;
  onFind: (id: string) => void;
  className?: string;
  style?: React.CSSProperties;
  lang: Language;
  label?: string;
}

export const HiddenStar: React.FC<HiddenStarProps> = ({
  id,
  found,
  onFind,
  className = '',
  style,
  lang,
  label,
}) => {
  if (found) {
    return (
      <span
        className={`pointer-events-none inline-flex items-center justify-center rounded-full bg-[#e2c27d]/20 p-1 text-[#f3dfb3]/80 ${className}`}
        style={style}
        aria-hidden="true"
      >
        <Check className="h-3.5 w-3.5" />
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onFind(id);
      }}
      style={style}
      title={label ?? (lang === 'ru' ? 'Тайная звезда' : 'Hidden star')}
      aria-label={label ?? (lang === 'ru' ? 'Открыть тайную звезду' : 'Discover hidden star')}
      className={`group inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-transform duration-200 hover:scale-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e2c27d] ${className}`}
    >
      <span className="animate-twinkle flex h-6 w-6 items-center justify-center rounded-full bg-[#f3dfb3]/25 text-[#f3dfb3] shadow-[0_0_16px_rgba(243,223,179,0.75)] transition-colors group-hover:bg-[#f3dfb3]/45">
        <Sparkles className="h-3.5 w-3.5" />
      </span>
    </button>
  );
};
