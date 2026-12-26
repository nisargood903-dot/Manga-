import { X, ChevronDown } from 'lucide-react';
import { GENRES } from '../data/catalog';
import type { ActiveModal, UserProfile } from '../types';
import { AbjMark, BrandLogo } from './BrandLogo';

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
  user: UserProfile | null;
  showMature: boolean;
  onToggleMature: () => void;
  onOpenModal: (modal: ActiveModal) => void;
  onSelectFilter: (mode: 'genre' | 'keyword' | 'collection', label: string, value: string) => void;
}

export function SideDrawer({
  open,
  onClose,
  user,
  showMature,
  onToggleMature,
  onOpenModal,
  onSelectFilter,
}: SideDrawerProps) {
  if (!open) return null;

  const mainMenu: { label: string; section: Extract<ActiveModal, { type: 'account' }>['section'] }[] = [
    { label: 'My Account', section: 'account' },
    { label: 'My Library', section: 'library' },
    { label: 'Coupon Box', section: 'coupons' },
    { label: 'News', section: 'news' },
    { label: 'Gift Code', section: 'giftcode' },
    { label: 'FAQ', section: 'faq' },
  ];

  const categoryMenu: { label: string; action: () => void }[] = [
    { label: 'Premium', action: () => { onOpenModal({ type: 'account', section: 'premium' }); onClose(); } },
    { label: 'Now Free', action: () => { onSelectFilter('collection', 'Now Free', 'Free'); onClose(); } },
    { label: 'New', action: () => { onSelectFilter('collection', 'New Releases', 'New'); onClose(); } },
    { label: 'Best Sellers', action: () => { onSelectFilter('collection', 'Best Sellers', 'Best'); onClose(); } },
    { label: 'Sale', action: () => { onSelectFilter('collection', 'Sale', 'Sale'); onClose(); } },
    { label: 'Collections', action: () => { onSelectFilter('collection', 'MP Originals', 'MP Originals'); onClose(); } },
  ];

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        aria-label="side navigation"
        className="relative z-10 flex h-full w-[300px] max-w-[85vw] flex-col overflow-y-auto bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5E5E5] bg-white px-4 py-3">
          <BrandLogo size="sm" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F7F9FA]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="bg-[#F7F9FA] px-4 py-4">
          <p className="text-sm font-bold text-[#1F1F1F]">
            {user ? `Welcome back, ${user.name}!` : 'Welcome, new visitor!'}
          </p>
          {user ? (
            <p className="mt-1 text-xs text-[#666666]">
              Balance: <span className="font-bold text-[#FF9204]">{user.points.toLocaleString()} pts</span>
              {user.isPremium ? ' · Premium Member' : ''}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenModal({ type: 'login', initialTab: 'register' });
              }}
              className="mt-3 w-full rounded-[4px] border border-[#C7C7C7] bg-[#FF9204] py-2.5 text-sm font-bold text-[#1F1F1F] transition-colors hover:bg-[#E68200]"
            >
              Register For Free!
            </button>
          )}
        </div>

        {/* Main Menu 3x2 */}
        <div className="border-b border-[#E5E5E5] px-4 py-4">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wide text-[#666666]">Main Menu</p>
          <ul className="grid grid-cols-3 gap-1.5">
            {mainMenu.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModal({ type: 'account', section: item.section });
                  }}
                  className="flex h-12 w-full items-center justify-center rounded-[4px] border border-[#E5E5E5] bg-white px-1 text-center text-[11px] font-semibold text-[#1F1F1F] hover:border-[#FF9204] hover:text-[#FF9204]"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Search by Category 3x2 */}
        <div className="border-b border-[#E5E5E5] px-4 py-4">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wide text-[#666666]">
            Search by Category
          </p>
          <ul className="grid grid-cols-3 gap-1.5">
            {categoryMenu.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={item.action}
                  className="flex h-11 w-full items-center justify-center rounded-[4px] bg-[#F7F9FA] px-1 text-center text-[11px] font-semibold text-[#1F1F1F] hover:bg-[#FEF5E0] hover:text-[#FF9204]"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* 18+ Content Switch */}
        <div className="border-b border-[#E5E5E5] px-4 py-3.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[#1F1F1F]">18+ Content</span>
            <button
              type="button"
              role="switch"
              aria-checked={showMature}
              onClick={onToggleMature}
              data-on={showMature ? 'true' : 'false'}
              className="mp-switch"
            >
              <span className="pl-2 text-[10px] font-bold text-white">ON</span>
              <span className="ml-auto pr-2 text-[10px] font-bold text-[#4A4A4A]">OFF</span>
              <span className="mp-switch-knob" />
            </button>
          </div>
        </div>

        {/* Expandable Genres Accordion */}
        <div className="border-b border-[#E5E5E5] px-4 py-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#666666]">
            Search by Genre
          </p>
          <div className="divide-y divide-[#F0F0F0]">
            {GENRES.map((genre) => (
              <details key={genre.id} className="group py-2">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#1F1F1F] hover:text-[#FF9204]">
                  <span>{genre.name}</span>
                  <ChevronDown className="h-4 w-4 text-[#999999] transition-transform group-open:rotate-180" />
                </summary>
                <ul className="mt-2 space-y-1.5 pl-3 text-xs text-[#4A4A4A]">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectFilter('genre', genre.name, genre.name);
                        onClose();
                      }}
                      className="font-semibold text-[#056BE4] hover:underline"
                    >
                      └ All {genre.name} ({genre.count.toLocaleString()})
                    </button>
                  </li>
                  {genre.subs.map((sub) => (
                    <li key={sub.name}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectFilter('keyword', sub.name, sub.name);
                          onClose();
                        }}
                        className="hover:text-[#FF9204] hover:underline text-left"
                      >
                        └ {sub.name} ({sub.count.toLocaleString()})
                      </button>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="mt-auto space-y-3 bg-[#F7F9FA] px-4 py-5 text-xs text-[#666666]">
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-medium">
            {(['About Us', 'Help/FAQ', 'Terms of Service', 'Privacy Policy'] as const).map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  onClose();
                  onOpenModal({ type: 'account', section: label === 'Help/FAQ' ? 'faq' : 'about' });
                }}
                className="hover:text-[#FF9204]"
              >
                {label}
              </button>
            ))}
          </div>
          <AbjMark />
          <p className="text-[10px] leading-relaxed text-[#888888]">
            © NTT Solmare Corporation. All rights reserved.
          </p>
        </div>
      </nav>
    </div>
  );
}
