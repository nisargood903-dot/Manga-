import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import type { MangaTitle } from '../types';
import { MangaCard } from './MangaCard';

interface TabbedShelfProps {
  id?: string;
  title: string;
  subtitle?: string;
  bg?: 'white' | 'sky' | 'cream' | 'surface';
  tabs?: { label: string; items: MangaTitle[] }[];
  items?: MangaTitle[];
  ranked?: boolean;
  variant?: 'default' | 'newRelease';
  cartIds?: Set<string>;
  onSeeAll?: () => void;
  onOpenTitle: (id: string) => void;
  onAddToCart?: (manga: MangaTitle) => void;
  onOpenCart?: () => void;
}

const BG_MAP: Record<NonNullable<TabbedShelfProps['bg']>, string> = {
  white: 'bg-white',
  sky: 'bg-[#D7EFFF]',
  cream: 'bg-[#FEF5E0]',
  surface: 'bg-[#F7F9FA]',
};

export function TabbedShelf({
  id,
  title,
  subtitle,
  bg = 'white',
  tabs,
  items,
  ranked = false,
  variant = 'default',
  cartIds,
  onSeeAll,
  onOpenTitle,
  onAddToCart,
  onOpenCart,
}: TabbedShelfProps) {
  const [activeTab, setActiveTab] = useState(0);
  const displayItems = (tabs && tabs[activeTab]?.items) || items || [];

  return (
    <section id={id} className={`py-6 sm:py-8 ${BG_MAP[bg]}`}>
      <div className="mp-container">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[18px] font-extrabold leading-tight tracking-tight text-[#1F1F1F] sm:text-[21px]">
            {onSeeAll ? (
              <button
                type="button"
                onClick={onSeeAll}
                className="text-left transition-colors hover:text-[#FF9204]"
              >
                {title}
              </button>
            ) : (
              title
            )}
          </h2>
          {onSeeAll && (
            <button
              type="button"
              onClick={onSeeAll}
              aria-label={`View all ${title}`}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/5 text-[#1F1F1F] transition-colors hover:bg-[#FF9204] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {subtitle && <p className="mt-1 text-xs text-[#666666]">{subtitle}</p>}

        {tabs && tabs.length > 0 && (
          <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
            {tabs.map((tab, idx) => {
              const selected = activeTab === idx;
              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                    selected
                      ? 'border-[#FF9204] bg-[#FF9204] text-white'
                      : 'border-[#D4D4D4] bg-white text-[#4A4A4A] hover:border-[#FF9204] hover:text-[#FF9204]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-4 grid grid-cols-3 gap-x-2.5 gap-y-5 sm:grid-cols-4 sm:gap-x-3.5 md:grid-cols-6">
          {displayItems.slice(0, 6).map((manga, idx) => (
            <MangaCard
              key={`${title}-${manga.id}`}
              manga={manga}
              rank={ranked ? idx + 1 : undefined}
              variant={variant}
              inCart={cartIds?.has(manga.id)}
              onOpenTitle={onOpenTitle}
              onAddToCart={onAddToCart}
              onOpenCart={onOpenCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
