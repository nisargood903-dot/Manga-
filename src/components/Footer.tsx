import { ArrowUp, Crown, Home, LayoutGrid, Mail, ShoppingCart, Smartphone, UserPlus, User } from 'lucide-react';
import type { ActiveModal, UserProfile } from '../types';
import { AbjMark, BrandLogo } from './BrandLogo';

interface FooterProps {
  user: UserProfile | null;
  cartCount: number;
  showScrollTop: boolean;
  onOpenModal: (modal: ActiveModal) => void;
  onSelectFilter: (mode: 'genre' | 'keyword' | 'collection', label: string, value: string) => void;
  onGoHome: () => void;
  onScrollTop: () => void;
  onNotify: (msg: string) => void;
}

export function Footer({
  user,
  cartCount,
  showScrollTop,
  onOpenModal,
  onSelectFilter,
  onGoHome,
  onScrollTop,
  onNotify,
}: FooterProps) {
  return (
    <>
      {/* Stay Connected Yellow Band */}
      <section className="bg-[#FAD414] py-8">
        <div className="mp-container">
          <h2 className="text-center text-lg font-extrabold text-[#1F1F1F] sm:text-xl">
            Stay Connected!
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <button
              type="button"
              onClick={() => onNotify('Subscribed! Weekly free chapter picks will arrive soon.')}
              className="flex flex-col items-center justify-center gap-2 rounded-md bg-white p-4 text-center shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-6 w-6 text-[#FF9204]" />
              <span className="text-xs font-bold text-[#1F1F1F]">Subscribe to Our Newsletter</span>
            </button>
            <button
              type="button"
              onClick={() => onNotify('Use your browser menu → Add to Home Screen for quick reading.')}
              className="flex flex-col items-center justify-center gap-2 rounded-md bg-white p-4 text-center shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Smartphone className="h-6 w-6 text-[#056BE4]" />
              <span className="text-xs font-bold text-[#1F1F1F]">Add to Home Screen</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'account', section: 'premium' })}
              className="flex flex-col items-center justify-center gap-2 rounded-md bg-white p-4 text-center shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Crown className="h-6 w-6 text-[#FF9204]" />
              <span className="text-xs font-bold text-[#1F1F1F]">Our Premium Membership</span>
            </button>
            <button
              type="button"
              onClick={() => onNotify('Follow @MangaPlaza_EN on Instagram, X, Facebook, YouTube & TikTok.')}
              className="flex flex-col items-center justify-center gap-2 rounded-md bg-white p-4 text-center shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-tr from-[#FF9204] via-[#E11D48] to-[#7C3AED] text-[11px] font-extrabold text-white">
                IG
              </span>
              <span className="text-xs font-bold text-[#1F1F1F]">Instagram</span>
            </button>
          </div>
          <p className="mt-4 text-center text-xs font-semibold text-[#1F1F1F]">
            Other Social Media：{' '}
            {['X', 'X (BL)', 'Facebook', 'YouTube', 'TikTok'].map((s, idx) => (
              <span key={s}>
                {idx > 0 && ' | '}
                <button
                  type="button"
                  onClick={() => onNotify(`Official ${s} channel: @MangaPlaza_EN`)}
                  className="underline decoration-[#1F1F1F]/50 underline-offset-2 hover:text-[#056BE4]"
                >
                  {s}
                </button>
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Footer Nav Grid */}
      <footer className="border-t border-[#E5E5E5] bg-[#F7F9FA] py-8 mp-pb-tabbar">
        <div className="mp-container">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 text-xs">
            <ul className="space-y-2.5 font-semibold text-[#4A4A4A]">
              <li>
                <button type="button" onClick={onGoHome} className="hover:text-[#FF9204]">
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'genres' })}
                  className="hover:text-[#FF9204]"
                >
                  Search by Genre
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectFilter('collection', 'Now Free', 'Free')}
                  className="hover:text-[#FF9204]"
                >
                  Free to Read
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectFilter('collection', 'New Releases', 'New')}
                  className="hover:text-[#FF9204]"
                >
                  New Releases
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectFilter('collection', 'Sale', 'Sale')}
                  className="hover:text-[#FF9204]"
                >
                  Latest Deals
                </button>
              </li>
            </ul>
            <ul className="space-y-2.5 font-semibold text-[#4A4A4A]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'account', section: 'account' })}
                  className="hover:text-[#FF9204]"
                >
                  My Account
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'account', section: 'library' })}
                  className="hover:text-[#FF9204]"
                >
                  My Library
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'cart' })}
                  className="hover:text-[#FF9204]"
                >
                  Cart ({cartCount})
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'account', section: 'coupons' })}
                  className="hover:text-[#FF9204]"
                >
                  Coupon Box
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'account', section: 'giftcode' })}
                  className="hover:text-[#FF9204]"
                >
                  Gift Code
                </button>
              </li>
            </ul>
            <ul className="space-y-2.5 font-semibold text-[#4A4A4A]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'account', section: 'premium' })}
                  className="hover:text-[#FF9204]"
                >
                  Premium Membership
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'account', section: 'news' })}
                  className="hover:text-[#FF9204]"
                >
                  News
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'account', section: 'faq' })}
                  className="hover:text-[#FF9204]"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'account', section: 'about' })}
                  className="hover:text-[#FF9204]"
                >
                  About Us &amp; Terms
                </button>
              </li>
            </ul>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#E5E5E5] pt-6 sm:flex-row">
            <div className="flex items-center gap-4">
              <BrandLogo size="sm" />
              <AbjMark />
            </div>
            <p className="text-center text-[11px] text-[#666666] sm:text-right">
              © NTT Solmare Corporation. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Page Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={onScrollTop}
          aria-label="Scroll to top"
          className="fixed bottom-20 right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#1F1F1F] shadow-md transition-colors hover:bg-[#FF9204] hover:text-white lg:bottom-6 lg:right-6"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Fixed Bottom Tab Bar (mobile/tablet) */}
      <nav
        aria-label="Bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-5 border-t border-[#E5E5E5] bg-white/95 backdrop-blur-sm lg:hidden"
      >
        <button
          type="button"
          onClick={onGoHome}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold text-[#FF9204]"
        >
          <Home className="h-5 w-5" />
          Home
        </button>
        <button
          type="button"
          onClick={() => onOpenModal({ type: 'genres' })}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#4A4A4A]"
        >
          <LayoutGrid className="h-5 w-5" />
          Genre
        </button>
        <button
          type="button"
          onClick={() => onOpenModal({ type: 'account', section: 'premium' })}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#4A4A4A]"
        >
          <Crown className="h-5 w-5 text-[#FF9204]" />
          Premium
        </button>
        <button
          type="button"
          onClick={() => onOpenModal({ type: 'cart' })}
          className="relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#4A4A4A]"
        >
          <ShoppingCart className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute right-[26%] top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EF3232] px-1 text-[9px] font-bold text-white">
              {cartCount}
            </span>
          )}
          Cart
        </button>
        <button
          type="button"
          onClick={() =>
            user
              ? onOpenModal({ type: 'account', section: 'account' })
              : onOpenModal({ type: 'login', initialTab: 'register' })
          }
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#4A4A4A]"
        >
          {user ? <User className="h-5 w-5" /> : <UserPlus className="h-5 w-5 text-[#FF9204]" />}
          {user ? 'Account' : 'Register'}
        </button>
      </nav>
    </>
  );
}
