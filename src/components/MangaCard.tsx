import { ShoppingCart, Star, Check } from 'lucide-react';
import type { MangaTitle } from '../types';
import { MangaCover } from './MangaCover';

interface MangaCardProps {
  manga: MangaTitle;
  rank?: number;
  variant?: 'default' | 'newRelease' | 'coverOnly';
  inCart?: boolean;
  onOpenTitle: (id: string) => void;
  onAddToCart?: (manga: MangaTitle) => void;
  onOpenCart?: () => void;
}

export function MangaCard({
  manga,
  rank,
  variant = 'default',
  inCart = false,
  onOpenTitle,
  onAddToCart,
  onOpenCart,
}: MangaCardProps) {
  if (variant === 'coverOnly') {
    return (
      <div className="group flex flex-col">
        <button
          type="button"
          onClick={() => onOpenTitle(manga.id)}
          className="text-left focus:outline-none"
        >
          <MangaCover manga={manga} />
          {manga.releaseDate && (
            <p className="mt-1.5 text-[11px] font-semibold text-[#666666]">{manga.releaseDate}</p>
          )}
          <p className="mt-0.5 line-clamp-2 text-[12px] font-bold leading-snug text-[#1F1F1F] group-hover:text-[#FF9204]">
            {manga.title}
          </p>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-[#4A4A4A]">
            <Star className="h-3 w-3 fill-[#FF9204] text-[#FF9204]" />
            <span className="font-bold tabular-nums">{manga.rating.toFixed(1)}</span>
            <span className="text-[#888888]">({manga.reviews})</span>
          </div>
        </button>
      </div>
    );
  }

  return (
    <div className="group flex h-full flex-col">
      <button
        type="button"
        onClick={() => onOpenTitle(manga.id)}
        className="flex flex-1 flex-col text-left focus:outline-none"
      >
        <MangaCover manga={manga} rank={rank} />

        {variant === 'newRelease' && manga.releaseDate && (
          <span className="mt-1.5 text-[10px] font-bold text-[#056BE4]">{manga.releaseDate}</span>
        )}

        <h3 className="mt-1.5 line-clamp-2 text-[12px] font-bold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#FF9204] sm:text-[13px]">
          {manga.title}
        </h3>

        <div className="mt-1 flex flex-wrap items-center gap-1">
          {manga.isNew && (
            <span className="rounded-[2px] bg-[#EF3232] px-1 py-[1px] text-[9px] font-bold uppercase text-white">
              New
            </span>
          )}
          <span className="truncate text-[11px] text-[#666666]">
            {manga.genre.replace(' (BL: M/M)', '').replace(' (GL: F/F)', '')}
          </span>
        </div>

        <div className="mt-1 flex items-center gap-1 text-[11px]">
          <Star className="h-3 w-3 shrink-0 fill-[#FF9204] text-[#FF9204]" />
          <span className="font-bold tabular-nums text-[#1F1F1F]">{manga.rating.toFixed(1)}</span>
          <span className="truncate text-[#888888]">({manga.reviews})</span>
        </div>
      </button>

      <div className="mt-2 pt-0.5">
        {variant === 'newRelease' && onAddToCart ? (
          <button
            type="button"
            onClick={() => (inCart && onOpenCart ? onOpenCart() : onAddToCart(manga))}
            className={`flex w-full items-center justify-center gap-1 rounded-[4px] border px-2 py-1.5 text-[11px] font-bold transition-colors ${
              inCart
                ? 'border-[#00D363] bg-[#E8FDF0] text-[#047857]'
                : 'border-[#C7C7C7] bg-white text-[#1F1F1F] hover:border-[#FF9204] hover:bg-[#FEF5E0]'
            }`}
          >
            {inCart ? (
              <>
                <Check className="h-3.5 w-3.5" />
                View Cart
              </>
            ) : (
              <>
                <ShoppingCart className="h-3.5 w-3.5" />
                Add · {manga.pricePts}pt
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onOpenTitle(manga.id)}
            className={`flex w-full items-center justify-center gap-1 rounded-[4px] border px-2 py-1.5 text-[11px] font-bold transition-colors ${
              manga.isSale
                ? 'border-[#EF3232]/40 bg-[#FFF5F5] text-[#C81E1E] hover:bg-[#FEE2E2]'
                : 'border-[#00B856]/40 bg-[#F0FDF4] text-[#047857] hover:bg-[#DCFCE7]'
            }`}
          >
            {manga.isSale && <span className="rounded-[2px] bg-[#EF3232] px-1 text-[9px] text-white">Sale</span>}
            <span className="truncate">{manga.freeLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}
