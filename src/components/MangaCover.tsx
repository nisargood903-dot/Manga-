import { useState } from 'react';
import type { MangaTitle } from '../types';

interface MangaCoverProps {
  manga: MangaTitle;
  rank?: number;
  showBadges?: boolean;
  className?: string;
}

const GENRE_STYLES: Record<
  string,
  { bg: string; accent: string; spine: string; text: string; pattern: 'light' | 'dark' }
> = {
  Romance: {
    bg: 'from-rose-100 via-pink-50 to-orange-100',
    accent: '#E11D48',
    spine: '#BE123C',
    text: '#4C0519',
    pattern: 'dark',
  },
  Fantasy: {
    bg: 'from-indigo-900 via-violet-800 to-amber-700',
    accent: '#FBBF24',
    spine: '#312E81',
    text: '#FFFFFF',
    pattern: 'light',
  },
  Drama: {
    bg: 'from-slate-800 via-zinc-700 to-stone-600',
    accent: '#F59E0B',
    spine: '#1E293B',
    text: '#FFFFFF',
    pattern: 'light',
  },
  Action: {
    bg: 'from-red-900 via-neutral-900 to-orange-800',
    accent: '#FF9204',
    spine: '#7F1D1D',
    text: '#FFFFFF',
    pattern: 'light',
  },
  "Boys' Love (BL: M/M)": {
    bg: 'from-sky-100 via-blue-50 to-indigo-100',
    accent: '#056BE4',
    spine: '#1D4ED8',
    text: '#172554',
    pattern: 'dark',
  },
  'Yuri (GL: F/F)': {
    bg: 'from-emerald-100 via-teal-50 to-rose-100',
    accent: '#0D9488',
    spine: '#115E59',
    text: '#134E4A',
    pattern: 'dark',
  },
  Horror: {
    bg: 'from-zinc-950 via-red-950 to-neutral-900',
    accent: '#EF3232',
    spine: '#09090B',
    text: '#FEE2E2',
    pattern: 'light',
  },
  'Light Novels': {
    bg: 'from-amber-50 via-orange-50 to-yellow-100',
    accent: '#D97706',
    spine: '#92400E',
    text: '#451A03',
    pattern: 'dark',
  },
  'Mystery/Suspense': {
    bg: 'from-slate-900 via-blue-950 to-zinc-800',
    accent: '#38BDF8',
    spine: '#0F172A',
    text: '#F8FAFC',
    pattern: 'light',
  },
  'Food and Drink': {
    bg: 'from-amber-200 via-orange-100 to-yellow-50',
    accent: '#EA580C',
    spine: '#C2410C',
    text: '#431407',
    pattern: 'dark',
  },
};

const RANK_COLORS: Record<number, string> = {
  1: 'bg-[#FF9204] text-white border-white',
  2: 'bg-[#64748B] text-white border-white',
  3: 'bg-[#B45309] text-white border-white',
  4: 'bg-[#1F1F1F] text-white border-white',
  5: 'bg-[#1F1F1F] text-white border-white',
  6: 'bg-[#1F1F1F] text-white border-white',
};

export function MangaCover({ manga, rank, showBadges = true, className = '' }: MangaCoverProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const style = GENRE_STYLES[manga.genre] || GENRE_STYLES.Romance;

  return (
    <div
      className={`relative aspect-[3/4.25] w-full overflow-hidden rounded-[4px] border border-[#E5E5E5] bg-[#F7F9FA] shadow-sm transition-shadow duration-200 group-hover:shadow-md ${className}`}
    >
      {!imgFailed && manga.thumb ? (
        <img
          src={manga.thumb}
          alt={manga.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br p-2.5 ${style.bg}`}>
          <div
            className={`pointer-events-none absolute inset-0 ${
              style.pattern === 'light' ? 'mp-halftone opacity-35' : 'mp-halftone-dark opacity-45'
            }`}
          />
          <div
            className="absolute inset-y-0 left-0 w-1.5"
            style={{ backgroundColor: style.spine }}
            aria-hidden="true"
          />
          <div className="relative z-10 flex items-center justify-between pl-1">
            <span
              className="rounded-sm px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white"
              style={{ backgroundColor: style.accent }}
            >
              {manga.genre.split(' ')[0]}
            </span>
            {manga.isFullColor && (
              <span className="rounded-sm bg-white/90 px-1 py-0.5 text-[8px] font-bold text-[#1F1F1F]">
                COLOR
              </span>
            )}
          </div>
          <div className="relative z-10 my-auto pl-1 pr-0.5">
            <p
              className="line-clamp-4 text-[12px] font-extrabold leading-snug tracking-tight sm:text-[13px]"
              style={{ color: style.text }}
            >
              {manga.title}
            </p>
          </div>
          <div className="relative z-10 flex items-center justify-between border-t border-current/20 pl-1 pt-1.5">
            <span className="truncate text-[9px] font-semibold opacity-85" style={{ color: style.text }}>
              {manga.author}
            </span>
            <span className="text-[9px] font-bold opacity-80" style={{ color: style.text }}>
              {manga.format}
            </span>
          </div>
        </div>
      )}

      {showBadges && manga.isOnly && (
        <span className="absolute left-1 top-1 rounded-[2px] bg-[#FF9204] px-1.5 py-[2px] text-[9px] font-extrabold uppercase tracking-wider text-white shadow">
          ONLY
        </span>
      )}

      {showBadges && manga.isPremium && !manga.isOnly && (
        <span className="absolute left-1 top-1 rounded-[2px] bg-[#FAD414] px-1.5 py-[2px] text-[9px] font-extrabold uppercase tracking-wide text-[#1F1F1F] shadow">
          PREMIUM
        </span>
      )}

      {showBadges && manga.isMature && (
        <span className="absolute right-1 top-1 rounded-[2px] bg-[#1F1F1F]/85 px-1.5 py-[2px] text-[9px] font-bold text-white">
          18+
        </span>
      )}

      {rank && rank >= 1 && rank <= 6 && (
        <span
          className={`absolute bottom-1 left-1 flex h-6 w-6 items-center justify-center rounded-sm border text-[13px] font-extrabold shadow ${
            RANK_COLORS[rank] || RANK_COLORS[4]
          }`}
          aria-label={`Rank ${rank}`}
        >
          {rank}
        </span>
      )}
    </div>
  );
}
