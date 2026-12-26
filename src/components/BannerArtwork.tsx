import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import type { BannerItem } from '../types';

const PALETTE_CLASSES: Record<BannerItem['palette'], string> = {
  orange: 'from-[#FF9204] via-[#FFA733] to-[#FAD414] text-[#1F1F1F]',
  rose: 'from-[#E11D48] via-[#F43F5E] to-[#FB7185] text-white',
  indigo: 'from-[#1E1B4B] via-[#3730A3] to-[#4F46E5] text-white',
  emerald: 'from-[#047857] via-[#059669] to-[#10B981] text-white',
  blue: 'from-[#056BE4] via-[#2563EB] to-[#38BDF8] text-white',
  amber: 'from-[#B45309] via-[#D97706] to-[#FBBF24] text-white',
  violet: 'from-[#5B21B6] via-[#7C3AED] to-[#A78BFA] text-white',
  crimson: 'from-[#991B1B] via-[#DC2626] to-[#EF4444] text-white',
};

interface BannerArtworkProps {
  banner: BannerItem;
  onClick: () => void;
  variant?: 'hero' | 'compact' | 'wide';
}

export function BannerArtwork({ banner, onClick, variant = 'hero' }: BannerArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const paletteClass = PALETTE_CLASSES[banner.palette];

  const heightClass =
    variant === 'hero'
      ? 'h-[190px] sm:h-[235px] md:h-[260px]'
      : variant === 'wide'
      ? 'h-[120px] sm:h-[140px]'
      : 'h-[115px] sm:h-[135px]';

  if (banner.image && !imgFailed) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`group relative block w-full overflow-hidden rounded-md border border-[#E5E5E5] bg-[#F7F9FA] text-left shadow-sm transition-shadow hover:shadow-md ${heightClass}`}
      >
        <img
          src={banner.image}
          alt={banner.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="sr-only">{banner.title}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex w-full flex-col justify-between overflow-hidden rounded-md bg-gradient-to-br p-5 text-left shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-7 ${paletteClass} ${heightClass}`}
    >
      <div className="pointer-events-none absolute inset-0 mp-halftone opacity-35" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/15 blur-xl" />
      <div className="pointer-events-none absolute -bottom-12 right-10 h-32 w-32 rotate-12 rounded-2xl border-2 border-white/25 bg-white/10" />

      <div className="relative z-10 flex flex-col gap-1.5 max-w-[82%]">
        {banner.badge && (
          <span className="w-fit rounded-sm bg-black/25 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white backdrop-blur-xs">
            {banner.badge}
          </span>
        )}
        <h3
          className={`font-extrabold leading-tight tracking-tight ${
            variant === 'hero'
              ? 'text-xl sm:text-2xl md:text-3xl'
              : 'text-base sm:text-lg'
          }`}
        >
          {banner.title}
        </h3>
        <p
          className={`line-clamp-2 opacity-95 ${
            variant === 'hero' ? 'text-xs sm:text-sm' : 'text-[11px] sm:text-xs'
          }`}
        >
          {banner.subtitle}
        </p>
      </div>

      <div className="relative z-10 flex items-center">
        <span
          className={`inline-flex items-center gap-1 rounded-[4px] px-3 py-1.5 text-xs font-bold shadow-sm transition-transform group-hover:translate-x-0.5 ${
            banner.palette === 'orange'
              ? 'bg-[#1F1F1F] text-white'
              : 'bg-white text-[#1F1F1F]'
          }`}
        >
          {banner.cta}
          <ChevronRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </button>
  );
}
