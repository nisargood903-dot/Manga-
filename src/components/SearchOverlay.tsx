import { useEffect, useMemo, useRef, useState } from 'react';
import { Flame, Gift, Percent, Search, Sparkles, Tag, X, Clock } from 'lucide-react';
import { POPULAR_KEYWORDS } from '../data/catalog';
import type { MangaTitle } from '../types';
import { MangaCover } from './MangaCover';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  catalog: MangaTitle[];
  recentlyViewed: MangaTitle[];
  searchHistory: string[];
  onSaveHistory: (query: string) => void;
  onClearHistory: () => void;
  onOpenTitle: (id: string) => void;
  onSelectFilter: (mode: 'genre' | 'keyword' | 'collection', label: string, value: string) => void;
  onOpenGenres: () => void;
  onOpenCoupons: () => void;
}

export function SearchOverlay({
  open,
  onClose,
  catalog,
  recentlyViewed,
  searchHistory,
  onSaveHistory,
  onClearHistory,
  onOpenTitle,
  onSelectFilter,
  onOpenGenres,
  onOpenCoupons,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return catalog
      .filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.genre.toLowerCase().includes(q) ||
          m.author.toLowerCase().includes(q) ||
          m.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 18);
  }, [catalog, query]);

  if (!open) return null;

  const submitSearch = (value: string) => {
    const clean = value.trim();
    if (!clean) return;
    onSaveHistory(clean);
    onSelectFilter('keyword', `"${clean}"`, clean);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white">
      {/* Top Search Bar */}
      <div className="border-b border-[#E5E5E5] bg-white">
        <div className="mp-container flex items-center gap-2 py-3">
          <form
            className="relative flex flex-1 items-center"
            onSubmit={(e) => {
              e.preventDefault();
              submitSearch(query);
            }}
          >
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#888888]" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, authors, or genres..."
              className="h-10 w-full rounded-[4px] border border-[#C7C7C7] bg-[#F7F9FA] pl-9 pr-9 text-sm text-[#1F1F1F] focus:border-[#FF9204] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 flex h-6 w-6 items-center justify-center rounded-full text-[#666666] hover:bg-[#E5E5E5]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </form>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-10 shrink-0 items-center rounded-[4px] px-3 text-sm font-bold text-[#1F1F1F] hover:bg-[#F7F9FA]"
          >
            Cancel
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto py-5">
        <div className="mp-container space-y-6">
          {query.trim() ? (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-bold text-[#1F1F1F]">
                  {matches.length} result{matches.length === 1 ? '' : 's'} for &ldquo;{query.trim()}&rdquo;
                </p>
                {matches.length > 0 && (
                  <button
                    type="button"
                    onClick={() => submitSearch(query)}
                    className="text-xs font-bold text-[#056BE4] hover:underline"
                  >
                    Filter storefront →
                  </button>
                )}
              </div>
              {matches.length === 0 ? (
                <div className="rounded-md bg-[#F7F9FA] p-8 text-center">
                  <p className="text-sm font-semibold text-[#4A4A4A]">No titles matched your search.</p>
                  <p className="mt-1 text-xs text-[#888888]">Try keywords like Romance, Fantasy, Villainess, BL, or Yuri.</p>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                  {matches.map((manga) => (
                    <button
                      key={manga.id}
                      type="button"
                      onClick={() => {
                        onSaveHistory(query.trim());
                        onClose();
                        onOpenTitle(manga.id);
                      }}
                      className="group text-left"
                    >
                      <MangaCover manga={manga} />
                      <p className="mt-1.5 line-clamp-2 text-[12px] font-bold text-[#1F1F1F] group-hover:text-[#FF9204]">
                        {manga.title}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Search Menu */}
              <div>
                <p className="mb-2.5 text-sm font-extrabold text-[#1F1F1F]">Search Menu</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenGenres();
                    }}
                    className="rounded-[4px] border border-[#E5E5E5] bg-white px-3 py-2.5 text-xs font-bold text-[#1F1F1F] hover:border-[#FF9204] hover:text-[#FF9204]"
                  >
                    Search by Genre
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectFilter('keyword', 'MP Originals', 'MP Originals');
                      onClose();
                    }}
                    className="rounded-[4px] border border-[#E5E5E5] bg-white px-3 py-2.5 text-xs font-bold text-[#1F1F1F] hover:border-[#FF9204] hover:text-[#FF9204]"
                  >
                    MP Originals
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectFilter('collection', 'Special Collections', 'Complete');
                      onClose();
                    }}
                    className="rounded-[4px] border border-[#E5E5E5] bg-white px-3 py-2.5 text-xs font-bold text-[#1F1F1F] hover:border-[#FF9204] hover:text-[#FF9204]"
                  >
                    Special Collections
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectFilter('collection', 'Now Free', 'Free');
                      onClose();
                    }}
                    className="rounded-[4px] border border-[#E5E5E5] bg-white px-3 py-2.5 text-xs font-bold text-[#1F1F1F] hover:border-[#FF9204] hover:text-[#FF9204]"
                  >
                    Free Chapters
                  </button>
                </div>

                {/* Quick Icon Shortcuts */}
                <div className="mt-4 grid grid-cols-5 gap-2">
                  {[
                    { label: 'New', icon: Sparkles, color: 'text-[#056BE4] bg-[#D7EFFF]', action: () => onSelectFilter('collection', 'New Releases', 'New') },
                    { label: 'Best Sellers', icon: Flame, color: 'text-[#FF9204] bg-[#FEF5E0]', action: () => onSelectFilter('collection', 'Best Sellers', 'Best') },
                    { label: 'SALE', icon: Percent, color: 'text-[#EF3232] bg-[#FEE2E2]', action: () => onSelectFilter('collection', 'Sale', 'Sale') },
                    { label: 'Coupon', icon: Tag, color: 'text-[#9333EA] bg-[#F3E8FF]', action: onOpenCoupons },
                    { label: 'Now Free', icon: Gift, color: 'text-[#047857] bg-[#DCFCE7]', action: () => onSelectFilter('collection', 'Now Free', 'Free') },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          onClose();
                          item.action();
                        }}
                        className="flex flex-col items-center gap-1.5 rounded-md p-2 transition-colors hover:bg-[#F7F9FA]"
                      >
                        <span className={`flex h-10 w-10 items-center justify-center rounded-full ${item.color}`}>
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="text-[11px] font-bold text-[#1F1F1F]">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Search History */}
              {searchHistory.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="flex items-center gap-1.5 text-sm font-extrabold text-[#1F1F1F]">
                      <Clock className="h-4 w-4 text-[#888888]" />
                      Recent Searches
                    </p>
                    <button
                      type="button"
                      onClick={onClearHistory}
                      className="text-xs font-semibold text-[#888888] hover:text-[#EF3232]"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {searchHistory.map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => setQuery(h)}
                        className="rounded-full border border-[#E5E5E5] bg-[#F7F9FA] px-3 py-1 text-xs font-semibold text-[#1F1F1F] hover:border-[#FF9204]"
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Keywords */}
              <div>
                <p className="mb-2.5 text-sm font-extrabold text-[#1F1F1F]">Popular Keywords</p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_KEYWORDS.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => {
                        onSaveHistory(kw);
                        onSelectFilter('keyword', kw, kw);
                        onClose();
                      }}
                      className="rounded-full border border-[#D4D4D4] bg-white px-3 py-1.5 text-xs font-semibold text-[#1F1F1F] transition-colors hover:border-[#FF9204] hover:bg-[#FEF5E0]"
                    >
                      #{kw}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recently Viewed */}
              {recentlyViewed.length > 0 && (
                <div>
                  <p className="mb-2.5 text-sm font-extrabold text-[#1F1F1F]">Recently Viewed</p>
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                    {recentlyViewed.slice(0, 6).map((manga) => (
                      <button
                        key={manga.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenTitle(manga.id);
                        }}
                        className="group text-left"
                      >
                        <MangaCover manga={manga} />
                        <p className="mt-1 line-clamp-2 text-[11px] font-bold text-[#1F1F1F] group-hover:text-[#FF9204]">
                          {manga.title}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
