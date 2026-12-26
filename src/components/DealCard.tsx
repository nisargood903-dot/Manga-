import { useState } from 'react';
import type { BannerItem } from '../types';

const PALETTES: Record<BannerItem['palette'], string> = {
  orange: 'from-[#FF9204] to-[#FAD414] text-[#1F1F1F]',
  rose: 'from-[#E11D48] to-[#FB7185] text-white',
  indigo: 'from-[#1E1B4B] to-[#4F46E5] text-white',
  emerald: 'from-[#047857] to-[#10B981] text-white',
  blue: 'from-[#056BE4] to-[#38BDF8] text-white',
  amber: 'from-[#B45309] to-[#FBBF24] text-white',
  violet: 'from-[#5B21B6] to-[#A78BFA] text-white',
  crimson: 'from-[#991B1B] to-[#EF4444] text-white',
};

interface DealCardProps {
  title: string;
  badge?: string;
  image?: string;
  palette: BannerItem['palette'];
  aspect?: 'wide' | 'square';
  onClick: () => void;
}

export function DealCard({
  title,
  badge,
  image,
  palette,
  aspect = 'wide',
  onClick,
}: DealCardProps) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full flex-col overflow-hidden rounded-md border border-[#E5E5E5] bg-white text-left shadow-sm transition-shadow hover:shadow-md"
    >
      <div
        className={`relative w-full overflow-hidden bg-[#F7F9FA] ${
          aspect === 'square' ? 'aspect-square' : 'aspect-[16/9]'
        }`}
      >
        {image && !failed ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`relative flex h-full w-full items-center justify-center bg-gradient-to-br p-3 text-center ${PALETTES[palette]}`}
          >
            <div className="pointer-events-none absolute inset-0 mp-halftone opacity-35" />
            <p className="relative z-10 line-clamp-3 text-xs font-extrabold leading-snug sm:text-sm">
              {title}
            </p>
          </div>
        )}
        {badge && (
          <span className="absolute left-2 top-2 rounded-sm bg-[#EF3232] px-1.5 py-0.5 text-[10px] font-extrabold text-white shadow">
            {badge}
          </span>
        )}
      </div>
      <div className="p-2.5">
        <p className="line-clamp-2 text-[12px] font-bold leading-snug text-[#1F1F1F] group-hover:text-[#FF9204]">
          {title}
        </p>
      </div>
    </button>
  );
}
