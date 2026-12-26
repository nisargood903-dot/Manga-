import { LayoutGrid, Menu, Search, ShoppingCart, User } from 'lucide-react';
import { CATEGORY_TABS } from '../data/catalog';
import type { UserProfile } from '../types';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  activeCategory: string;
  onSelectCategory: (tabId: string, label: string, filterTag: string) => void;
  onOpenDrawer: () => void;
  onOpenSearch: () => void;
  onOpenGenres: () => void;
  onOpenLogin: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  cartCount: number;
  user: UserProfile | null;
}

export function Header({
  activeCategory,
  onSelectCategory,
  onOpenDrawer,
  onOpenSearch,
  onOpenGenres,
  onOpenLogin,
  onOpenCart,
  onOpenAccount,
  cartCount,
  user,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E5E5] bg-white">
      <div className="mp-container flex h-14 items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-md text-[#1F1F1F] transition-colors hover:bg-[#F7F9FA]"
          >
            <Menu className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('all', 'All', 'All')}
            className="flex items-center focus:outline-none"
          >
            <BrandLogo size="md" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search manga"
            className="flex h-9 w-9 items-center justify-center rounded-md text-[#1F1F1F] transition-colors hover:bg-[#F7F9FA]"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping cart (${cartCount} items)`}
            className="relative hidden h-9 w-9 items-center justify-center rounded-md text-[#1F1F1F] transition-colors hover:bg-[#F7F9FA] sm:flex"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EF3232] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <button
              type="button"
              onClick={onOpenAccount}
              className="flex h-8 items-center gap-1.5 rounded-[4px] border border-[#C7C7C7] bg-white px-2.5 text-xs font-bold text-[#1F1F1F] transition-colors hover:bg-[#F7F9FA]"
            >
              <User className="h-3.5 w-3.5 text-[#FF9204]" />
              <span className="max-w-[84px] truncate">{user.name}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="flex h-8 items-center rounded-[4px] border border-[#C7C7C7] bg-white px-3 text-xs font-bold text-[#1F1F1F] transition-colors hover:bg-[#F7F9FA]"
            >
              Log in
            </button>
          )}
        </div>
      </div>

      {/* Category Tab Strip */}
      <div className="border-t border-[#F0F0F0] bg-white">
        <div className="mp-container flex items-center">
          <nav
            aria-label="Categories"
            className="no-scrollbar flex flex-1 items-center gap-1 overflow-x-auto py-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectCategory(tab.id, tab.label, tab.filterTag)}
                  className={`relative shrink-0 whitespace-nowrap px-2.5 py-2 text-[13px] transition-colors sm:px-3 ${
                    active
                      ? 'font-bold text-[#FF9204]'
                      : 'font-medium text-[#1F1F1F] hover:text-[#FF9204]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute inset-x-1.5 bottom-0 h-[3px] rounded-t bg-[#FF9204]" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="ml-2 flex shrink-0 items-center border-l border-[#E5E5E5] pl-2">
            <button
              type="button"
              onClick={onOpenGenres}
              aria-label="View all genres"
              className="flex items-center gap-1 rounded px-2 py-1.5 text-xs font-bold text-[#1F1F1F] transition-colors hover:bg-[#F7F9FA] hover:text-[#FF9204]"
            >
              <LayoutGrid className="h-4 w-4" />
              <span className="hidden sm:inline">Genres</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
