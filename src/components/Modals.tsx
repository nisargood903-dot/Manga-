import { useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Crown,
  Gift,
  ShoppingCart,
  Star,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { FAQ_ITEMS, GENRES, TITLE_BY_ID } from '../data/catalog';
import type { ActiveModal, CartItem, MangaTitle, UserProfile } from '../types';
import { BrandLogo } from './BrandLogo';
import { MangaCover } from './MangaCover';

interface ModalsProps {
  modal: ActiveModal;
  onClose: () => void;
  user: UserProfile | null;
  cart: CartItem[];
  libraryIds: string[];
  claimedCoupons: string[];
  onConfirmAge: () => void;
  onSelectGenre: (genreName: string) => void;
  onAuthenticate: (name: string, email: string) => void;
  onLogout: () => void;
  onTogglePremium: () => void;
  onRedeemGiftCode: (code: string) => boolean;
  onClaimCoupon: (code: string) => void;
  onAddToCart: (manga: MangaTitle) => void;
  onRemoveFromCart: (titleId: string) => void;
  onCheckout: (discountPct: number) => void;
  onToggleLibrary: (titleId: string) => void;
  onOpenModal: (modal: ActiveModal) => void;
}

export function Modals({
  modal,
  onClose,
  user,
  cart,
  libraryIds,
  claimedCoupons,
  onConfirmAge,
  onSelectGenre,
  onAuthenticate,
  onLogout,
  onTogglePremium,
  onRedeemGiftCode,
  onClaimCoupon,
  onAddToCart,
  onRemoveFromCart,
  onCheckout,
  onToggleLibrary,
  onOpenModal,
}: ModalsProps) {
  if (modal.type === 'none') return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      {modal.type === 'ageGate' && (
        <div className="relative z-10 w-full max-w-sm rounded-lg bg-white p-6 text-center shadow-2xl">
          <p className="text-base font-bold leading-relaxed text-[#1F1F1F]">
            This will show mature content.
            <br />
            Are you over the age of 18?
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-[4px] border border-[#C7C7C7] bg-white py-2.5 text-sm font-bold text-[#1F1F1F] hover:bg-[#F7F9FA]"
            >
              No
            </button>
            <button
              type="button"
              onClick={() => {
                onConfirmAge();
                onClose();
              }}
              className="rounded-[4px] bg-[#FF9204] py-2.5 text-sm font-bold text-white hover:bg-[#E68200]"
            >
              Yes
            </button>
          </div>
        </div>
      )}

      {modal.type === 'genres' && (
        <div className="relative z-10 flex max-h-[85vh] w-full max-w-xl flex-col rounded-lg bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] px-5 py-3.5">
            <h3 className="text-base font-extrabold text-[#1F1F1F]">Browse All Genres</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close genres"
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F7F9FA]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 overflow-y-auto p-5 sm:grid-cols-3">
            {GENRES.map((genre) => (
              <button
                key={genre.id}
                type="button"
                onClick={() => {
                  onSelectGenre(genre.name);
                  onClose();
                }}
                className="flex flex-col items-start rounded-md border border-[#E5E5E5] bg-[#F7F9FA] px-3 py-2.5 text-left transition-colors hover:border-[#FF9204] hover:bg-[#FEF5E0]"
              >
                <span className="text-xs font-bold text-[#1F1F1F]">{genre.name}</span>
                <span className="mt-0.5 text-[11px] text-[#666666] tabular-nums">
                  {genre.count.toLocaleString()} titles
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {modal.type === 'login' && (
        <LoginDialog
          reason={modal.reason}
          initialTab={modal.initialTab}
          onClose={onClose}
          onAuthenticate={onAuthenticate}
        />
      )}

      {modal.type === 'coupon' && (
        <div className="relative z-10 w-full max-w-md overflow-hidden rounded-lg bg-white shadow-2xl">
          <div className="relative bg-gradient-to-br from-[#991B1B] via-[#DC2626] to-[#FF9204] p-6 text-white">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close coupon popup"
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/25 text-white hover:bg-black/40"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="inline-block rounded-sm bg-white/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
              Exclusive Coupons
            </span>
            <h3 className="mt-2 text-2xl font-extrabold leading-tight">
              Save up to 50% on MangaPlaza!
            </h3>
            <p className="mt-1 text-xs opacity-90">
              Claim your coupons below and apply them directly in your Cart.
            </p>
          </div>
          <div className="space-y-3 p-5">
            {[
              { code: 'VIZ30', title: 'VIZ Media Exclusive: 30% Off 3 Items', desc: 'Valid on Firefly Wedding, Nana, Spy x Family & more.' },
              { code: 'WELCOME50', title: 'New Registration Gift: 50% Off', desc: '50% off your first chapter or volume order.' },
            ].map((c) => {
              const claimed = claimedCoupons.includes(c.code);
              return (
                <div
                  key={c.code}
                  className="flex items-center justify-between gap-3 rounded-md border border-dashed border-[#FF9204] bg-[#FEF5E0] p-3.5"
                >
                  <div>
                    <p className="text-sm font-extrabold text-[#1F1F1F]">{c.title}</p>
                    <p className="mt-0.5 text-[11px] text-[#4A4A4A]">{c.desc}</p>
                    <span className="mt-1 inline-block rounded bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#991B1B]">
                      {c.code}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={claimed}
                    onClick={() => onClaimCoupon(c.code)}
                    className={`shrink-0 rounded-[4px] px-3 py-2 text-xs font-bold ${
                      claimed
                        ? 'bg-[#DCFCE7] text-[#047857]'
                        : 'bg-[#FF9204] text-white hover:bg-[#E68200]'
                    }`}
                  >
                    {claimed ? 'Claimed' : 'Claim'}
                  </button>
                </div>
              );
            })}
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'cart' })}
              className="mt-2 w-full rounded-[4px] border border-[#C7C7C7] bg-white py-2.5 text-sm font-bold text-[#1F1F1F] hover:bg-[#F7F9FA]"
            >
              Go to Cart
            </button>
          </div>
        </div>
      )}

      {modal.type === 'cart' && (
        <CartDialog
          cart={cart}
          claimedCoupons={claimedCoupons}
          onClose={onClose}
          onRemove={onRemoveFromCart}
          onCheckout={onCheckout}
          onClaimCoupon={onClaimCoupon}
        />
      )}

      {modal.type === 'reader' && TITLE_BY_ID[modal.titleId] && (
        <ReaderDialog
          manga={TITLE_BY_ID[modal.titleId]}
          isBookmarked={libraryIds.includes(modal.titleId)}
          inCart={cart.some((c) => c.titleId === modal.titleId)}
          onClose={onClose}
          onToggleLibrary={onToggleLibrary}
          onAddToCart={onAddToCart}
          onOpenCart={() => onOpenModal({ type: 'cart' })}
        />
      )}

      {modal.type === 'account' && (
        <AccountDialog
          section={modal.section}
          user={user}
          libraryIds={libraryIds}
          claimedCoupons={claimedCoupons}
          onClose={onClose}
          onLogout={onLogout}
          onTogglePremium={onTogglePremium}
          onRedeemGiftCode={onRedeemGiftCode}
          onOpenLogin={() => onOpenModal({ type: 'login', initialTab: 'register' })}
          onOpenReader={(titleId) => onOpenModal({ type: 'reader', titleId })}
          onSwitchSection={(section) => onOpenModal({ type: 'account', section })}
        />
      )}
    </div>
  );
}

function LoginDialog({
  reason,
  initialTab = 'register',
  onClose,
  onAuthenticate,
}: {
  reason?: string;
  initialTab?: 'register' | 'login';
  onClose: () => void;
  onAuthenticate: (name: string, email: string) => void;
}) {
  const [tab, setTab] = useState<'register' | 'login'>(initialTab);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalEmail = email.trim() || 'reader@mangaplaza.example';
    const finalName = name.trim() || finalEmail.split('@')[0] || 'Reader';
    onAuthenticate(finalName, finalEmail);
    onClose();
  };

  return (
    <div className="relative z-10 w-full max-w-md rounded-lg bg-white p-6 shadow-2xl">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close login dialog"
        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F7F9FA]"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="flex flex-col items-center text-center">
        <BrandLogo size="md" />
        <p className="mt-3 text-xs leading-relaxed text-[#4A4A4A]">
          {reason || 'Sign up free to claim a 50% off coupon, sync your library, and unlock chapters.'}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-2 rounded-[4px] bg-[#F7F9FA] p-1">
        <button
          type="button"
          onClick={() => setTab('register')}
          className={`rounded-[3px] py-2 text-xs font-bold ${
            tab === 'register' ? 'bg-white text-[#FF9204] shadow-sm' : 'text-[#666666]'
          }`}
        >
          Register For Free!
        </button>
        <button
          type="button"
          onClick={() => setTab('login')}
          className={`rounded-[3px] py-2 text-xs font-bold ${
            tab === 'login' ? 'bg-white text-[#FF9204] shadow-sm' : 'text-[#666666]'
          }`}
        >
          Log In
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        {tab === 'register' && (
          <div>
            <label className="mb-1 block text-xs font-bold text-[#1F1F1F]">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="SakuraReader"
              className="h-10 w-full rounded-[4px] border border-[#C7C7C7] px-3 text-sm focus:border-[#FF9204] focus:outline-none"
            />
          </div>
        )}
        <div>
          <label className="mb-1 block text-xs font-bold text-[#1F1F1F]">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-10 w-full rounded-[4px] border border-[#C7C7C7] px-3 text-sm focus:border-[#FF9204] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="mt-1 w-full rounded-[4px] border border-[#C7C7C7] bg-[#FF9204] py-2.5 text-sm font-bold text-[#1F1F1F] transition-colors hover:bg-[#E68200]"
        >
          {tab === 'register' ? 'Create Free Account (+500 pts)' : 'Log In'}
        </button>
      </form>
      <p className="mt-3 text-center text-[11px] text-[#888888]">
        Local demo profile saved in your browser.
      </p>
    </div>
  );
}

function CartDialog({
  cart,
  claimedCoupons,
  onClose,
  onRemove,
  onCheckout,
  onClaimCoupon,
}: {
  cart: CartItem[];
  claimedCoupons: string[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onCheckout: (discountPct: number) => void;
  onClaimCoupon: (code: string) => void;
}) {
  const [selectedCoupon, setSelectedCoupon] = useState<string>(
    claimedCoupons.includes('WELCOME50') ? 'WELCOME50' : claimedCoupons.includes('VIZ30') ? 'VIZ30' : ''
  );
  const [completed, setCompleted] = useState(false);

  const subtotalUsd = cart.reduce((sum, i) => sum + i.priceUsd, 0);
  const subtotalPts = cart.reduce((sum, i) => sum + i.pricePts, 0);
  const discountPct = selectedCoupon === 'WELCOME50' ? 50 : selectedCoupon === 'VIZ30' ? 30 : 0;
  const totalUsd = Number((subtotalUsd * (1 - discountPct / 100)).toFixed(2));
  const totalPts = Math.round(subtotalPts * (1 - discountPct / 100));

  return (
    <div className="relative z-10 flex max-h-[88vh] w-full max-w-lg flex-col rounded-lg bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] px-5 py-3.5">
        <h3 className="flex items-center gap-2 text-base font-extrabold text-[#1F1F1F]">
          <ShoppingCart className="h-4 w-4 text-[#FF9204]" />
          Your Cart ({cart.length})
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close cart"
          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F7F9FA]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        {completed ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DCFCE7] text-[#047857]">
              <Check className="h-6 w-6" />
            </div>
            <h4 className="mt-3 text-lg font-extrabold text-[#1F1F1F]">Order Complete!</h4>
            <p className="mt-1 text-xs text-[#666666]">
              Your unlocked titles have been added to My Library.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 rounded-[4px] bg-[#FF9204] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#E68200]"
            >
              Continue Reading
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="py-10 text-center">
            <ShoppingCart className="mx-auto h-10 w-10 text-[#D4D4D4]" />
            <p className="mt-3 text-sm font-bold text-[#4A4A4A]">Your cart is empty.</p>
            <p className="mt-1 text-xs text-[#888888]">
              Add new releases or volume previews to unlock them anytime.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {cart.map((item) => {
              const manga = TITLE_BY_ID[item.titleId];
              if (!manga) return null;
              return (
                <div
                  key={item.titleId}
                  className="flex items-center gap-3 rounded-md border border-[#E5E5E5] p-2.5"
                >
                  <div className="w-12 shrink-0">
                    <MangaCover manga={manga} showBadges={false} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-[#1F1F1F]">{manga.title}</p>
                    <p className="text-[11px] text-[#666666]">{item.chapterLabel}</p>
                    <p className="mt-1 text-xs font-extrabold tabular-nums text-[#FF9204]">
                      {item.pricePts} pts · ${item.priceUsd.toFixed(2)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.titleId)}
                    aria-label={`Remove ${manga.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded text-[#888888] hover:bg-[#FEE2E2] hover:text-[#EF3232]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}

            <div className="rounded-md bg-[#FEF5E0] p-3">
              <p className="flex items-center gap-1.5 text-xs font-bold text-[#1F1F1F]">
                <Tag className="h-3.5 w-3.5 text-[#FF9204]" />
                Apply Coupon
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(['WELCOME50', 'VIZ30'] as const).map((code) => {
                  const active = selectedCoupon === code;
                  const claimed = claimedCoupons.includes(code);
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        if (!claimed) onClaimCoupon(code);
                        setSelectedCoupon(active ? '' : code);
                      }}
                      className={`rounded-full border px-3 py-1 text-[11px] font-bold ${
                        active
                          ? 'border-[#FF9204] bg-[#FF9204] text-white'
                          : 'border-[#C7C7C7] bg-white text-[#1F1F1F]'
                      }`}
                    >
                      {code === 'WELCOME50' ? 'WELCOME50 (50% OFF)' : 'VIZ30 (30% OFF)'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {!completed && cart.length > 0 && (
        <div className="border-t border-[#E5E5E5] bg-[#F7F9FA] px-5 py-4">
          <div className="flex items-center justify-between text-xs text-[#666666]">
            <span>Subtotal</span>
            <span className="tabular-nums">
              {subtotalPts} pts (${subtotalUsd.toFixed(2)})
            </span>
          </div>
          {discountPct > 0 && (
            <div className="mt-1 flex items-center justify-between text-xs font-bold text-[#EF3232]">
              <span>Coupon ({discountPct}% off)</span>
              <span className="tabular-nums">-${(subtotalUsd - totalUsd).toFixed(2)}</span>
            </div>
          )}
          <div className="mt-2 flex items-center justify-between text-base font-extrabold text-[#1F1F1F]">
            <span>Total</span>
            <span className="tabular-nums text-[#FF9204]">
              {totalPts} pts (${totalUsd.toFixed(2)})
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onCheckout(discountPct);
              setCompleted(true);
            }}
            className="mt-3 w-full rounded-[4px] bg-[#FF9204] py-2.5 text-sm font-bold text-white hover:bg-[#E68200]"
          >
            Complete Purchase
          </button>
        </div>
      )}
    </div>
  );
}

function ReaderDialog({
  manga,
  isBookmarked,
  inCart,
  onClose,
  onToggleLibrary,
  onAddToCart,
  onOpenCart,
}: {
  manga: MangaTitle;
  isBookmarked: boolean;
  inCart: boolean;
  onClose: () => void;
  onToggleLibrary: (id: string) => void;
  onAddToCart: (m: MangaTitle) => void;
  onOpenCart: () => void;
}) {
  const [reading, setReading] = useState(false);
  const [page, setPage] = useState(1);
  const totalPages = 5;

  const panels = [
    { label: 'Chapter 1 · Opening', caption: `"Every story begins with a single turning page — welcome to ${manga.title}."`, mood: 'from-slate-900 to-slate-700' },
    { label: 'Page 2 · The Encounter', caption: `An unforgettable moment sets the ${manga.genre.toLowerCase()} tension into motion.`, mood: 'from-stone-800 to-neutral-600' },
    { label: 'Page 3 · Rising Stakes', caption: `Secrets surface as ${manga.author} builds crisp panel momentum and expression.`, mood: 'from-zinc-900 to-zinc-700' },
    { label: 'Page 4 · Turning Point', caption: 'A quiet breath before the cliffhanger — who will make the first move?', mood: 'from-neutral-900 to-stone-700' },
    { label: 'Preview Complete', caption: `Loved Chapter 1? Unlock all ${manga.chaptersCount} chapters or save to My Library!`, mood: 'from-[#FF9204] to-[#E68200]' },
  ];

  if (reading) {
    const current = panels[page - 1];
    return (
      <div className="relative z-10 flex h-[86vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg bg-[#1F1F1F] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-bold">{manga.title}</p>
            <p className="text-[11px] text-white/70">
              Free Preview · Page {page} / {totalPages}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setReading(false)}
              className="rounded bg-white/15 px-2.5 py-1 text-xs font-bold hover:bg-white/25"
            >
              Details
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close reader"
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
          <div
            className={`relative flex h-full w-full max-w-md flex-col justify-between overflow-hidden rounded-md border-4 border-white bg-gradient-to-br p-6 text-white shadow-xl ${current.mood}`}
          >
            <div className="pointer-events-none absolute inset-0 mp-halftone opacity-30" />
            <div className="relative z-10 flex items-center justify-between">
              <span className="rounded bg-white/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                {current.label}
              </span>
              <span className="font-mono text-xs opacity-80">#{page}</span>
            </div>

            <div className="relative z-10 my-auto space-y-4">
              {page === 1 && (
                <div className="mx-auto w-32 sm:w-36">
                  <MangaCover manga={manga} showBadges={false} />
                </div>
              )}
              <div className="rounded-lg border-2 border-white/80 bg-white p-4 text-center text-[#1F1F1F] shadow-md">
                <p className="text-sm font-extrabold leading-relaxed">{current.caption}</p>
              </div>
              {page === totalPages && (
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(manga);
                    onOpenCart();
                  }}
                  className="w-full rounded-[4px] bg-[#1F1F1F] py-2.5 text-sm font-bold text-white hover:bg-black"
                >
                  Add Full Series · {manga.pricePts} pts
                </button>
              )}
            </div>

            <div className="relative z-10 text-center text-[10px] font-semibold uppercase tracking-widest opacity-70">
              MangaPlaza Reader Preview
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="flex items-center gap-1 rounded bg-white/15 px-3 py-1.5 text-xs font-bold disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </button>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i + 1)}
                aria-label={`Go to page ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  page === i + 1 ? 'w-5 bg-[#FF9204]' : 'w-2 bg-white/35'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="flex items-center gap-1 rounded bg-[#FF9204] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] px-5 py-3.5">
        <span className="text-xs font-bold uppercase tracking-wide text-[#FF9204]">
          {manga.genre} · {manga.format}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close title details"
          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F7F9FA]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="overflow-y-auto p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row">
          <div className="mx-auto w-36 shrink-0 sm:mx-0 sm:w-44">
            <MangaCover manga={manga} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-extrabold leading-snug text-[#1F1F1F] sm:text-xl">
              {manga.title}
            </h3>
            <p className="mt-1 text-xs text-[#666666]">By {manga.author}</p>

            <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs">
              <span className="flex items-center gap-1 font-bold text-[#1F1F1F]">
                <Star className="h-4 w-4 fill-[#FF9204] text-[#FF9204]" />
                {manga.rating.toFixed(1)} ({manga.reviews} reviews)
              </span>
              <span className="rounded bg-[#F7F9FA] px-2 py-0.5 font-semibold text-[#4A4A4A]">
                {manga.chaptersCount} Chapters
              </span>
              {manga.isComplete && (
                <span className="rounded bg-[#DCFCE7] px-2 py-0.5 font-bold text-[#047857]">
                  Complete
                </span>
              )}
            </div>

            <p className="mt-3.5 text-sm leading-relaxed text-[#333333]">{manga.synopsis}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {manga.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E5E5E5] bg-[#F7F9FA] px-2.5 py-0.5 text-[11px] font-semibold text-[#4A4A4A]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setPage(1);
                  setReading(true);
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-[4px] bg-[#00B856] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#059669]"
              >
                <BookOpen className="h-4 w-4" />
                {manga.freeLabel}
              </button>
              <button
                type="button"
                onClick={() => (inCart ? onOpenCart() : onAddToCart(manga))}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-[4px] bg-[#FF9204] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#E68200]"
              >
                <ShoppingCart className="h-4 w-4" />
                {inCart ? 'View Cart' : `Add · ${manga.pricePts}pt`}
              </button>
              <button
                type="button"
                onClick={() => onToggleLibrary(manga.id)}
                aria-label={isBookmarked ? 'Remove from library' : 'Save to library'}
                className={`flex items-center justify-center rounded-[4px] border px-3 py-2.5 text-sm font-bold ${
                  isBookmarked
                    ? 'border-[#FF9204] bg-[#FEF5E0] text-[#FF9204]'
                    : 'border-[#C7C7C7] bg-white text-[#1F1F1F] hover:bg-[#F7F9FA]'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-[#FF9204]' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AccountDialog({
  section,
  user,
  libraryIds,
  claimedCoupons,
  onClose,
  onLogout,
  onTogglePremium,
  onRedeemGiftCode,
  onOpenLogin,
  onOpenReader,
  onSwitchSection,
}: {
  section: Extract<ActiveModal, { type: 'account' }>['section'];
  user: UserProfile | null;
  libraryIds: string[];
  claimedCoupons: string[];
  onClose: () => void;
  onLogout: () => void;
  onTogglePremium: () => void;
  onRedeemGiftCode: (code: string) => boolean;
  onOpenLogin: () => void;
  onOpenReader: (id: string) => void;
  onSwitchSection: (s: Extract<ActiveModal, { type: 'account' }>['section']) => void;
}) {
  const [giftCode, setGiftCode] = useState('');
  const [giftMsg, setGiftMsg] = useState('');

  const titles: Record<typeof section, string> = {
    account: 'My Account',
    library: 'My Library',
    coupons: 'Coupon Box',
    news: 'News & Updates',
    giftcode: 'Redeem Gift Code',
    faq: 'Frequently Asked Questions',
    about: 'About MangaPlaza',
    premium: 'Premium Membership',
  };

  return (
    <div className="relative z-10 flex max-h-[86vh] w-full max-w-lg flex-col rounded-lg bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] px-5 py-3.5">
        <h3 className="text-base font-extrabold text-[#1F1F1F]">{titles[section]}</h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F7F9FA]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="overflow-y-auto p-5 text-sm text-[#333333]">
        {section === 'account' &&
          (user ? (
            <div className="space-y-4">
              <div className="rounded-md bg-[#FEF5E0] p-4">
                <p className="text-base font-extrabold text-[#1F1F1F]">{user.name}</p>
                <p className="text-xs text-[#666666]">{user.email}</p>
                <div className="mt-3 flex items-center gap-4 text-xs font-bold">
                  <span>
                    Points: <span className="text-[#FF9204]">{user.points.toLocaleString()} pts</span>
                  </span>
                  <span>
                    Plan: <span className="text-[#056BE4]">{user.isPremium ? 'Premium' : 'Free'}</span>
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onSwitchSection('library')}
                  className="rounded-[4px] border border-[#E5E5E5] py-2.5 text-xs font-bold hover:border-[#FF9204]"
                >
                  My Library ({libraryIds.length})
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchSection('coupons')}
                  className="rounded-[4px] border border-[#E5E5E5] py-2.5 text-xs font-bold hover:border-[#FF9204]"
                >
                  Coupons ({claimedCoupons.length})
                </button>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="w-full rounded-[4px] border border-[#C7C7C7] py-2 text-xs font-bold text-[#EF3232] hover:bg-[#FFF5F5]"
              >
                Log Out
              </button>
            </div>
          ) : (
            <div className="py-6 text-center">
              <p className="text-sm font-bold text-[#1F1F1F]">Sign in to manage your account.</p>
              <button
                type="button"
                onClick={onOpenLogin}
                className="mt-4 rounded-[4px] bg-[#FF9204] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#E68200]"
              >
                Register / Log In
              </button>
            </div>
          ))}

        {section === 'library' && (
          <div>
            {libraryIds.length === 0 ? (
              <p className="py-8 text-center text-xs text-[#666666]">
                Your library is empty. Bookmark titles or complete a cart checkout to save them here.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {libraryIds.map((id) => {
                  const manga = TITLE_BY_ID[id];
                  if (!manga) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onOpenReader(id)}
                      className="group text-left"
                    >
                      <MangaCover manga={manga} />
                      <p className="mt-1 line-clamp-2 text-[11px] font-bold group-hover:text-[#FF9204]">
                        {manga.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {section === 'coupons' && (
          <div className="space-y-2.5">
            {claimedCoupons.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#666666]">
                No coupons claimed yet. Open the Coupon banner to grab 30% & 50% off!
              </p>
            ) : (
              claimedCoupons.map((code) => (
                <div
                  key={code}
                  className="flex items-center justify-between rounded-md border border-dashed border-[#FF9204] bg-[#FEF5E0] px-4 py-3"
                >
                  <div>
                    <p className="text-xs font-extrabold text-[#1F1F1F]">
                      {code === 'WELCOME50' ? '50% Off Welcome Coupon' : 'VIZ Media 30% Off 3 Items'}
                    </p>
                    <p className="font-mono text-[11px] text-[#991B1B]">{code}</p>
                  </div>
                  <span className="rounded bg-white px-2 py-0.5 text-[10px] font-bold text-[#047857]">
                    Ready
                  </span>
                </div>
              ))
            )}
          </div>
        )}

        {section === 'news' && (
          <ul className="divide-y divide-[#F0F0F0] text-xs">
            {[
              ['Dec 24', 'Huge New Releases Update — Fresh Mon & Thu chapters now live!'],
              ['Dec 23', 'VIZ Media Year End Sale: 30% Off 3 Items Coupon available now.'],
              ['Dec 18', 'Manga UP! Holiday Sale begins across fan-favorite action hits.'],
              ['Dec 16', 'December Free to Read Showcase Part Two added to the free shelf.'],
            ].map(([date, text]) => (
              <li key={text} className="py-3">
                <span className="font-bold text-[#056BE4]">{date}</span>
                <p className="mt-0.5 text-[#1F1F1F]">{text}</p>
              </li>
            ))}
          </ul>
        )}

        {section === 'giftcode' && (
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              const ok = onRedeemGiftCode(giftCode);
              setGiftMsg(ok ? 'Gift code redeemed! +300 bonus points added.' : 'Try code PLAZA300 for 300 demo points.');
              if (ok) setGiftCode('');
            }}
          >
            <div className="flex items-center gap-2 rounded-md bg-[#F7F9FA] p-3 text-xs text-[#4A4A4A]">
              <Gift className="h-5 w-5 shrink-0 text-[#FF9204]" />
              <span>Enter a gift code below (try <strong>PLAZA300</strong>).</span>
            </div>
            <input
              type="text"
              value={giftCode}
              onChange={(e) => setGiftCode(e.target.value.toUpperCase())}
              placeholder="PLAZA300"
              className="h-10 w-full rounded-[4px] border border-[#C7C7C7] px-3 font-mono text-sm uppercase focus:border-[#FF9204] focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-[4px] bg-[#FF9204] py-2.5 text-sm font-bold text-white hover:bg-[#E68200]"
            >
              Redeem Code
            </button>
            {giftMsg && <p className="text-center text-xs font-bold text-[#047857]">{giftMsg}</p>}
          </form>
        )}

        {section === 'faq' && (
          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => (
              <div key={item.q} className="rounded-md border border-[#E5E5E5] bg-[#F7F9FA] p-4">
                <p className="text-sm font-extrabold text-[#1F1F1F]">{item.q}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A4A4A]">{item.a}</p>
              </div>
            ))}
          </div>
        )}

        {section === 'about' && (
          <div className="space-y-3 text-xs leading-relaxed text-[#4A4A4A]">
            <p className="text-sm font-extrabold text-[#1F1F1F]">Read Officially Licensed Manga Online</p>
            <p>
              MangaPlaza brings over 170,000+ quality translated chapters from major Japanese publishers
              directly to your browser with instant free previews, flexible chapter purchases, and an
              optional Premium membership.
            </p>
            <p className="text-[#888888]">© NTT Solmare Corporation. All rights reserved.</p>
          </div>
        )}

        {section === 'premium' && (
          <div className="space-y-4">
            <div className="rounded-md bg-gradient-to-br from-[#FAD414] to-[#FF9204] p-5 text-[#1F1F1F]">
              <Crown className="h-7 w-7" />
              <h4 className="mt-2 text-lg font-extrabold">MangaPlaza Premium</h4>
              <p className="mt-1 text-xs font-semibold">
                Explore thousands of full chapters and exclusive binge-read specials for just USD 6.99/month.
              </p>
            </div>
            <ul className="space-y-2 text-xs text-[#333333]">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#00B856]" /> Unlimited access to Premium catalog titles</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#00B856]" /> Cancel or pause anytime in one tap</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#00B856]" /> Early access to MangaPlaza Originals spotlights</li>
            </ul>
            <button
              type="button"
              onClick={onTogglePremium}
              className="w-full rounded-[4px] bg-[#1F1F1F] py-2.5 text-sm font-bold text-white hover:bg-black"
            >
              {user?.isPremium ? 'Active · Manage Plan' : 'Start Free Trial ($6.99/mo after)'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
