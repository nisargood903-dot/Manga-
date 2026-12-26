import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  BookText,
  ChevronRight,
  Flame,
  Gift,
  Percent,
  ScrollText,
  Sparkles,
  Tag,
} from 'lucide-react';
import {
  CATALOG,
  FAQ_ITEMS,
  GENRES,
  HERO_BANNERS,
  LATEST_DEALS,
  MID_BANNERS,
  POPULAR_KEYWORDS,
  SECTIONS,
  SPECIAL_COLLECTIONS,
  STAFF_PICK_ID,
  TITLE_BY_ID,
  VIZ_BANNER,
  getTitlesByIds,
} from './data/catalog';
import type {
  ActiveModal,
  BannerItem,
  CartItem,
  FilterState,
  FormatType,
  MangaTitle,
  UserProfile,
} from './types';
import { BannerArtwork } from './components/BannerArtwork';
import { HeroCarousel, HorizontalSlider } from './components/Carousel';
import { DealCard } from './components/DealCard';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MangaCard } from './components/MangaCard';
import { MangaCover } from './components/MangaCover';
import { Modals } from './components/Modals';
import { SearchOverlay } from './components/SearchOverlay';
import { SideDrawer } from './components/SideDrawer';
import { TabbedShelf } from './components/TabbedShelf';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function byNewest(items: MangaTitle[]): MangaTitle[] {
  return [...items].sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.id.localeCompare(a.id));
}

function byPopularity(items: MangaTitle[]): MangaTitle[] {
  return [...items].sort((a, b) => b.rating - a.rating);
}

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [filter, setFilter] = useState<FilterState>({ mode: 'home', label: 'All', value: 'All' });
  const [modal, setModal] = useState<ActiveModal>({ type: 'none' });
  const [toast, setToast] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const [showMature, setShowMature] = useState<boolean>(() => readStorage('mp_mature', false));
  const [cart, setCart] = useState<CartItem[]>(() => readStorage('mp_cart', []));
  const [libraryIds, setLibraryIds] = useState<string[]>(() => readStorage('mp_library', []));
  const [recentIds, setRecentIds] = useState<string[]>(() => readStorage('mp_recent', []));
  const [searchHistory, setSearchHistory] = useState<string[]>(() => readStorage('mp_history', []));
  const [claimedCoupons, setClaimedCoupons] = useState<string[]>(() => readStorage('mp_coupons', ['WELCOME50']));
  const [user, setUser] = useState<UserProfile | null>(() => readStorage('mp_user', null));

  useEffect(() => {
    window.localStorage.setItem('mp_mature', JSON.stringify(showMature));
  }, [showMature]);
  useEffect(() => {
    window.localStorage.setItem('mp_cart', JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    window.localStorage.setItem('mp_library', JSON.stringify(libraryIds));
  }, [libraryIds]);
  useEffect(() => {
    window.localStorage.setItem('mp_recent', JSON.stringify(recentIds));
  }, [recentIds]);
  useEffect(() => {
    window.localStorage.setItem('mp_history', JSON.stringify(searchHistory));
  }, [searchHistory]);
  useEffect(() => {
    window.localStorage.setItem('mp_coupons', JSON.stringify(claimedCoupons));
  }, [claimedCoupons]);
  useEffect(() => {
    window.localStorage.setItem('mp_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const visibleCatalog = useMemo(
    () => (showMature ? CATALOG : CATALOG.filter((m) => !m.isMature)),
    [showMature]
  );

  const safeSection = (key: string): MangaTitle[] => {
    const list = getTitlesByIds(SECTIONS[key] || []);
    return showMature ? list : list.filter((m) => !m.isMature);
  };

  const cartIds = useMemo(() => new Set(cart.map((c) => c.titleId)), [cart]);

  const recentlyViewed = useMemo(
    () =>
      recentIds
        .map((id) => TITLE_BY_ID[id])
        .filter((m): m is MangaTitle => Boolean(m) && (showMature || !m.isMature)),
    [recentIds, showMature]
  );

  const staffPick = TITLE_BY_ID[STAFF_PICK_ID] || visibleCatalog[0];

  const filteredItems = useMemo(() => {
    if (filter.mode === 'home') return [];
    const v = filter.value.toLowerCase();
    return visibleCatalog.filter((m) => {
      if (filter.mode === 'format') return m.format.toLowerCase() === v;
      if (filter.mode === 'collection') {
        if (v === 'sale') return Boolean(m.isSale);
        if (v === 'free') return m.freeLabel.toLowerCase().includes('free');
        if (v === 'new') return Boolean(m.isNew);
        if (v === 'best') return m.rating >= 4.7;
        if (v === 'complete') return Boolean(m.isComplete);
        if (v === 'mp originals') return Boolean(m.isOnly);
      }
      if (filter.mode === 'genre') {
        return (
          m.genre.toLowerCase().includes(v) ||
          m.tags.some((t) => t.toLowerCase().includes(v))
        );
      }
      return (
        m.title.toLowerCase().includes(v) ||
        m.genre.toLowerCase().includes(v) ||
        m.author.toLowerCase().includes(v) ||
        m.tags.some((t) => t.toLowerCase().includes(v))
      );
    });
  }, [filter, visibleCatalog]);

  const openTitle = (titleId: string) => {
    setRecentIds((prev) => [titleId, ...prev.filter((id) => id !== titleId)].slice(0, 12));
    setModal({ type: 'reader', titleId });
  };

  const addToCart = (manga: MangaTitle) => {
    if (cartIds.has(manga.id)) {
      setModal({ type: 'cart' });
      return;
    }
    setCart((prev) => [
      ...prev,
      {
        titleId: manga.id,
        chapterLabel: manga.format === 'Volume' ? 'Volume 1' : manga.format === 'Novel' ? 'Book 1' : 'Chapter Bundle',
        pricePts: manga.pricePts,
        priceUsd: manga.priceUsd,
      },
    ]);
    notify(`Added "${manga.title}" to your cart.`);
  };

  const removeFromCart = (titleId: string) => {
    setCart((prev) => prev.filter((item) => item.titleId !== titleId));
  };

  const handleCheckout = (discountPct: number) => {
    const purchasedIds = cart.map((c) => c.titleId);
    const totalPts = Math.round(
      cart.reduce((s, i) => s + i.pricePts, 0) * (1 - discountPct / 100)
    );
    setLibraryIds((prev) => [...new Set([...purchasedIds, ...prev])]);
    if (user) {
      setUser({ ...user, points: Math.max(0, user.points - totalPts) });
    }
    setCart([]);
    notify('Order complete! Titles saved to My Library.');
  };

  const toggleLibrary = (titleId: string) => {
    setLibraryIds((prev) => {
      const exists = prev.includes(titleId);
      notify(exists ? 'Removed from My Library.' : 'Saved to My Library!');
      return exists ? prev.filter((id) => id !== titleId) : [titleId, ...prev];
    });
  };

  const handleToggleMature = () => {
    if (showMature) {
      setShowMature(false);
      notify('18+ content hidden.');
    } else {
      setModal({ type: 'ageGate' });
    }
  };

  const applyFilter = (
    mode: FilterState['mode'],
    label: string,
    value: string,
    tabId = 'all'
  ) => {
    setActiveCategory(tabId);
    setFilter({ mode, label, value });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (tabId: string, label: string, filterTag: string) => {
    if (tabId === 'all' || filterTag === 'All') {
      applyFilter('home', 'All', 'All', 'all');
      return;
    }
    if (filterTag === 'Mature(18+)' && !showMature) {
      setModal({ type: 'ageGate' });
      return;
    }
    applyFilter('genre', label, filterTag, tabId);
  };

  const handleBannerClick = (banner: BannerItem) => {
    switch (banner.targetAction) {
      case 'coupon':
        setModal({ type: 'coupon' });
        break;
      case 'premium':
        setModal({ type: 'account', section: 'premium' });
        break;
      case 'sale':
        applyFilter('collection', 'Sale', 'Sale');
        break;
      case 'free':
        applyFilter('collection', 'Now Free', 'Free');
        break;
      case 'originals':
        applyFilter('collection', 'MangaPlaza Originals', 'MP Originals', 'originals');
        break;
      case 'genre':
        applyFilter('genre', banner.targetValue || 'Romance', banner.targetValue || 'Romance');
        break;
      case 'title':
        if (banner.targetValue) openTitle(banner.targetValue);
        break;
      default:
        applyFilter('collection', 'Sale', 'Sale');
    }
  };

  const claimCoupon = (code: string) => {
    setClaimedCoupons((prev) => (prev.includes(code) ? prev : [...prev, code]));
    notify(`Coupon ${code} claimed!`);
  };

  const saveHistory = (q: string) => {
    setSearchHistory((prev) => [q, ...prev.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 8));
  };

  const handleAuthenticate = (name: string, email: string) => {
    setUser({
      name,
      email,
      points: 500,
      isPremium: false,
      coupons: [{ code: 'WELCOME50', label: '50% Off Welcome Coupon', discountPct: 50 }],
    });
    if (!claimedCoupons.includes('WELCOME50')) {
      setClaimedCoupons((prev) => [...prev, 'WELCOME50']);
    }
    notify(`Welcome, ${name}! 500 bonus points & 50% off coupon added.`);
  };

  const handleRedeemGiftCode = (code: string): boolean => {
    if (code.trim().toUpperCase() === 'PLAZA300') {
      if (user) {
        setUser({ ...user, points: user.points + 300 });
      }
      notify('+300 points redeemed!');
      return true;
    }
    return false;
  };

  const genreShelves: {
    id: string;
    title: string;
    key: string;
    bg: 'white' | 'sky' | 'cream' | 'surface';
    filterTag: string;
  }[] = [
    { id: 'anime', title: 'Anime Adaptation', key: 'anime', bg: 'white', filterTag: 'Anime Adaptation' },
    { id: 'volumes', title: 'Volumes', key: 'volumes', bg: 'surface', filterTag: 'Volume' },
    { id: 'romance', title: 'Romance', key: 'romance', bg: 'white', filterTag: 'Romance' },
    { id: 'originals', title: 'MangaPlaza Originals', key: 'mpOriginals', bg: 'cream', filterTag: 'MP Originals' },
    { id: 'action', title: 'Action', key: 'action', bg: 'white', filterTag: 'Action' },
    { id: 'bl', title: "Boys' Love", key: 'bl', bg: 'surface', filterTag: "Boys' Love" },
    { id: 'yuri', title: 'Yuri', key: 'yuri', bg: 'white', filterTag: 'Yuri' },
    { id: 'fantasy', title: 'Fantasy', key: 'fantasy', bg: 'surface', filterTag: 'Fantasy' },
    { id: 'drama', title: 'Drama', key: 'drama', bg: 'white', filterTag: 'Drama' },
    { id: 'horror', title: 'Horror', key: 'horror', bg: 'surface', filterTag: 'Horror' },
    { id: 'light-novels', title: 'Light Novels', key: 'lightNovels', bg: 'white', filterTag: 'Light Novels' },
    { id: 'full-color', title: 'Full Color: Romance', key: 'fullColor', bg: 'cream', filterTag: 'Full Color' },
    { id: 'isekai', title: 'Isekai/Fantasy', key: 'isekai', bg: 'white', filterTag: 'Isekai' },
    { id: 'reijo', title: 'Reijo Romances', key: 'reijo', bg: 'surface', filterTag: 'Reijo' },
    { id: 'complete-mp', title: 'Complete: MP Originals', key: 'completeMP', bg: 'white', filterTag: 'Complete' },
  ];

  return (
    <div className="min-h-screen bg-white text-[#1F1F1F]">
      <Header
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onOpenDrawer={() => setDrawerOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenGenres={() => setModal({ type: 'genres' })}
        onOpenLogin={() => setModal({ type: 'login', initialTab: 'login' })}
        onOpenCart={() => setModal({ type: 'cart' })}
        onOpenAccount={() => setModal({ type: 'account', section: 'account' })}
        cartCount={cart.length}
        user={user}
      />

      <SideDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        user={user}
        showMature={showMature}
        onToggleMature={handleToggleMature}
        onOpenModal={setModal}
        onSelectFilter={(mode, label, value) => applyFilter(mode, label, value)}
      />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        catalog={visibleCatalog}
        recentlyViewed={recentlyViewed}
        searchHistory={searchHistory}
        onSaveHistory={saveHistory}
        onClearHistory={() => setSearchHistory([])}
        onOpenTitle={openTitle}
        onSelectFilter={(mode, label, value) => applyFilter(mode, label, value)}
        onOpenGenres={() => setModal({ type: 'genres' })}
        onOpenCoupons={() => setModal({ type: 'coupon' })}
      />

      <main>
        {filter.mode !== 'home' ? (
          /* Filtered Browse View */
          <section className="py-6 sm:py-8">
            <div className="mp-container">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5E5] pb-4">
                <div>
                  <button
                    type="button"
                    onClick={() => applyFilter('home', 'All', 'All', 'all')}
                    className="mb-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#056BE4] hover:underline"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Home
                  </button>
                  <h1 className="text-xl font-extrabold text-[#1F1F1F] sm:text-2xl">
                    {filter.label}
                  </h1>
                  <p className="text-xs text-[#666666]">
                    Showing {filteredItems.length} title{filteredItems.length === 1 ? '' : 's'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModal({ type: 'genres' })}
                  className="rounded-[4px] border border-[#C7C7C7] bg-white px-3 py-1.5 text-xs font-bold text-[#1F1F1F] hover:border-[#FF9204]"
                >
                  Change Genre
                </button>
              </div>

              {filteredItems.length === 0 ? (
                <div className="mt-8 rounded-md bg-[#F7F9FA] p-10 text-center">
                  <p className="text-sm font-bold text-[#4A4A4A]">No titles found for this filter.</p>
                  <button
                    type="button"
                    onClick={() => applyFilter('home', 'All', 'All', 'all')}
                    className="mt-4 rounded-[4px] bg-[#FF9204] px-5 py-2 text-xs font-bold text-white"
                  >
                    Explore All Manga
                  </button>
                </div>
              ) : (
                <div className="mt-5 grid grid-cols-3 gap-x-2.5 gap-y-5 sm:grid-cols-4 sm:gap-x-3.5 md:grid-cols-6">
                  {filteredItems.map((manga) => (
                    <MangaCard
                      key={manga.id}
                      manga={manga}
                      variant="newRelease"
                      inCart={cartIds.has(manga.id)}
                      onOpenTitle={openTitle}
                      onAddToCart={addToCart}
                      onOpenCart={() => setModal({ type: 'cart' })}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        ) : (
          /* Full MangaPlaza Homepage */
          <>
            {/* Hero Carousel */}
            <section className="bg-white pt-4 pb-3">
              <div className="mp-container">
                <HeroCarousel banners={HERO_BANNERS} onBannerClick={handleBannerClick} />
              </div>
            </section>

            {/* 5-Icon Quick Menu */}
            <section className="bg-white py-4">
              <div className="mp-container">
                <div className="grid grid-cols-5 gap-2 sm:gap-4">
                  {[
                    {
                      label: 'New',
                      icon: Sparkles,
                      ring: 'bg-[#D7EFFF] text-[#056BE4]',
                      onClick: () => applyFilter('collection', 'New Releases', 'New'),
                    },
                    {
                      label: 'Best Sellers',
                      icon: Flame,
                      ring: 'bg-[#FEF5E0] text-[#FF9204]',
                      onClick: () => applyFilter('collection', 'Best Sellers', 'Best'),
                    },
                    {
                      label: 'SALE',
                      icon: Percent,
                      ring: 'bg-[#FEE2E2] text-[#EF3232]',
                      onClick: () => applyFilter('collection', 'Sale', 'Sale'),
                    },
                    {
                      label: 'Coupon',
                      icon: Tag,
                      ring: 'bg-[#F3E8FF] text-[#7C3AED]',
                      onClick: () => setModal({ type: 'coupon' }),
                    },
                    {
                      label: 'Now Free',
                      icon: Gift,
                      ring: 'bg-[#DCFCE7] text-[#047857]',
                      onClick: () => applyFilter('collection', 'Now Free', 'Free'),
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.onClick}
                        className="group flex flex-col items-center gap-1.5 rounded-md py-1.5 transition-colors hover:bg-[#F7F9FA]"
                      >
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-full shadow-xs transition-transform group-hover:-translate-y-0.5 sm:h-12 sm:w-12 ${item.ring}`}
                        >
                          <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                        </span>
                        <span className="text-[11px] font-bold text-[#1F1F1F] sm:text-xs">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Promotional Mid-Banners */}
            <section className="bg-white pb-5 pt-1">
              <div className="mp-container grid grid-cols-1 gap-3 sm:grid-cols-2">
                {MID_BANNERS.map((banner) => (
                  <BannerArtwork
                    key={banner.id}
                    banner={banner}
                    onClick={() => handleBannerClick(banner)}
                    variant="compact"
                  />
                ))}
              </div>
            </section>

            {/* Trending Now! */}
            <TabbedShelf
              id="ranking"
              title="🔥Trending Now!"
              subtitle="Updated 19 hours ago."
              bg="white"
              ranked
              tabs={[
                { label: 'Trending', items: safeSection('trending') },
                { label: 'Romance', items: safeSection('romance') },
                { label: 'Fantasy', items: safeSection('fantasy') },
                { label: 'Drama', items: safeSection('drama') },
                { label: 'Action', items: safeSection('action') },
                { label: 'MP Originals', items: safeSection('mpOriginals') },
                { label: "Boys' Love", items: safeSection('bl') },
                { label: 'Horror', items: safeSection('horror') },
              ]}
              onSeeAll={() => applyFilter('collection', 'Best Sellers', 'Best')}
              onOpenTitle={openTitle}
            />

            {/* Search by Popular Keywords */}
            <section className="bg-[#F7F9FA] py-6">
              <div className="mp-container">
                <h2 className="text-[18px] font-extrabold text-[#1F1F1F] sm:text-[20px]">
                  Search by Popular Keywords
                </h2>
                <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
                  {POPULAR_KEYWORDS.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => {
                        if (kw === 'Mature(18+)' && !showMature) {
                          setModal({ type: 'ageGate' });
                          return;
                        }
                        applyFilter('keyword', kw, kw);
                      }}
                      className="shrink-0 whitespace-nowrap rounded-full border border-[#D4D4D4] bg-white px-3 py-1.5 text-xs font-bold text-[#1F1F1F] transition-colors hover:border-[#FF9204] hover:bg-[#FEF5E0]"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Limited Time: Free to Read */}
            <TabbedShelf
              title="Limited Time: Free to Read"
              bg="white"
              items={safeSection('free')}
              onSeeAll={() => applyFilter('collection', 'Now Free', 'Free')}
              onOpenTitle={openTitle}
            />

            {/* Discover Our Hottest Titles (Cover Slider) */}
            <section className="bg-[#F7F9FA] py-7">
              <div className="mp-container">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-[18px] font-extrabold text-[#1F1F1F] sm:text-[21px]">
                    Discover Our Hottest Titles
                  </h2>
                  <button
                    type="button"
                    onClick={() => applyFilter('collection', 'Best Sellers', 'Best')}
                    aria-label="View hottest titles"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-black/5 hover:bg-[#FF9204] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <HorizontalSlider ariaLabel="hottest titles">
                  {safeSection('hottest').map((manga) => (
                    <div key={manga.id} className="w-[138px] shrink-0 snap-start sm:w-[162px]">
                      <MangaCard manga={manga} variant="coverOnly" onOpenTitle={openTitle} />
                    </div>
                  ))}
                </HorizontalSlider>
              </div>
            </section>

            {/* New Releases (#D7EFFF Sky Band) */}
            <TabbedShelf
              id="new"
              title="New Releases: Huge Update Every Mon & Thu!"
              bg="sky"
              variant="newRelease"
              cartIds={cartIds}
              tabs={[
                { label: 'All', items: safeSection('newReleases') },
                { label: 'Romance', items: byNewest(safeSection('romance')) },
                { label: 'Fantasy', items: byNewest(safeSection('fantasy')) },
                { label: 'Drama', items: byNewest(safeSection('drama')) },
                { label: 'Action', items: byNewest(safeSection('action')) },
                { label: "Boys' Love", items: byNewest(safeSection('bl')) },
              ]}
              onSeeAll={() => applyFilter('collection', 'New Releases', 'New')}
              onOpenTitle={openTitle}
              onAddToCart={addToCart}
              onOpenCart={() => setModal({ type: 'cart' })}
            />

            {/* Premium Best Sellers */}
            <TabbedShelf
              title="👑Premium Best Sellers"
              subtitle="Explore thousands of chapters for USD 6.99/month."
              bg="white"
              ranked
              tabs={[
                { label: 'All', items: safeSection('premiumBest') },
                { label: 'Binge-Read', items: safeSection('premiumBinge') },
                { label: 'Romance', items: safeSection('romance') },
                { label: "Boys' Love", items: safeSection('bl') },
              ]}
              onSeeAll={() => setModal({ type: 'account', section: 'premium' })}
              onOpenTitle={openTitle}
            />

            {/* Premium Binge-Read Special */}
            <TabbedShelf
              title="Premium Binge-Read Special"
              bg="surface"
              items={safeSection('premiumBinge')}
              onSeeAll={() => setModal({ type: 'account', section: 'premium' })}
              onOpenTitle={openTitle}
            />

            {/* Staff Pick (#FEF5E0 Cream Band) */}
            {staffPick && (
              <section className="bg-[#FEF5E0] py-8">
                <div className="mp-container">
                  <h2 className="text-[18px] font-extrabold text-[#1F1F1F] sm:text-[21px]">
                    Staff Pick
                  </h2>
                  <div className="mt-4 flex flex-col gap-5 rounded-lg border border-[#F5DFB0] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-6">
                    <button
                      type="button"
                      onClick={() => openTitle(staffPick.id)}
                      className="group mx-auto w-40 shrink-0 sm:mx-0 sm:w-44"
                    >
                      <MangaCover manga={staffPick} />
                    </button>
                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-sm bg-[#FF9204] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                        Editor&rsquo;s Choice
                      </span>
                      <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#1F1F1F] sm:text-xl">
                        {staffPick.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">
                        {staffPick.synopsis}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => openTitle(staffPick.id)}
                          className="rounded-[4px] bg-[#00B856] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#059669]"
                        >
                          Read Free Preview
                        </button>
                        <button
                          type="button"
                          onClick={() => addToCart(staffPick)}
                          className="rounded-[4px] border border-[#C7C7C7] bg-white px-5 py-2.5 text-sm font-bold text-[#1F1F1F] hover:border-[#FF9204]"
                        >
                          Add to Cart · {staffPick.pricePts} pts
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* VIZ Media Year End Sale Banner + Grid */}
            <section className="bg-white pt-6">
              <div className="mp-container">
                <BannerArtwork
                  banner={VIZ_BANNER}
                  onClick={() => handleBannerClick(VIZ_BANNER)}
                  variant="wide"
                />
              </div>
            </section>
            <TabbedShelf
              title="VIZ Media: YEAR END SALE"
              bg="white"
              items={safeSection('vizSale')}
              onSeeAll={() => applyFilter('collection', 'Sale', 'Sale')}
              onOpenTitle={openTitle}
            />

            {/* New Only on MangaPlaza (#FEF5E0 Cream Slider) */}
            <section className="bg-[#FEF5E0] py-7">
              <div className="mp-container">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-[18px] font-extrabold text-[#1F1F1F] sm:text-[21px]">
                    New Only on MangaPlaza
                  </h2>
                  <button
                    type="button"
                    onClick={() => applyFilter('collection', 'MP Originals', 'MP Originals', 'originals')}
                    aria-label="View all Only on MangaPlaza"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-black/5 hover:bg-[#FF9204] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <HorizontalSlider ariaLabel="Only on MangaPlaza">
                  {safeSection('onlyMP').map((manga) => (
                    <div key={manga.id} className="w-[138px] shrink-0 snap-start sm:w-[162px]">
                      <MangaCard manga={manga} variant="coverOnly" onOpenTitle={openTitle} />
                    </div>
                  ))}
                </HorizontalSlider>
              </div>
            </section>

            {/* All Genre Shelves (By Popularity / By Newest) */}
            {genreShelves.map((shelf) => {
              const items = safeSection(shelf.key);
              if (items.length === 0) return null;
              return (
                <TabbedShelf
                  key={shelf.id}
                  id={shelf.id}
                  title={shelf.title}
                  bg={shelf.bg}
                  tabs={[
                    { label: 'By Popularity', items: byPopularity(items) },
                    { label: 'By Newest', items: byNewest(items) },
                  ]}
                  onSeeAll={() =>
                    shelf.filterTag === 'Volume'
                      ? applyFilter('format', 'Volumes', 'Volume')
                      : applyFilter('genre', shelf.title, shelf.filterTag)
                  }
                  onOpenTitle={openTitle}
                />
              );
            })}

            {/* Recently Viewed (persisted in localStorage) */}
            {recentlyViewed.length > 0 && (
              <section className="bg-[#F7F9FA] py-6">
                <div className="mp-container">
                  <h2 className="mb-4 text-[18px] font-extrabold text-[#1F1F1F]">
                    Recently Viewed
                  </h2>
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                    {recentlyViewed.slice(0, 6).map((manga) => (
                      <button
                        key={manga.id}
                        type="button"
                        onClick={() => openTitle(manga.id)}
                        className="group text-left"
                      >
                        <MangaCover manga={manga} />
                        <p className="mt-1 line-clamp-2 text-[11px] font-bold group-hover:text-[#FF9204]">
                          {manga.title}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Frequently Asked */}
            <section className="bg-white py-8">
              <div className="mp-container">
                <div className="flex items-center justify-between">
                  <h2 className="text-[18px] font-extrabold text-[#1F1F1F] sm:text-[21px]">
                    Frequently Asked
                  </h2>
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'account', section: 'faq' })}
                    className="text-xs font-bold text-[#056BE4] hover:underline"
                  >
                    FAQ Top →
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {FAQ_ITEMS.map((item) => (
                    <div
                      key={item.q}
                      className="rounded-md border border-[#E5E5E5] bg-[#F7F9FA] p-4"
                    >
                      <h3 className="text-sm font-extrabold text-[#1F1F1F]">{item.q}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#4A4A4A]">{item.a}</p>
                    </div>
                  ))}
                </div>
                {!user && (
                  <div className="mt-5 text-center">
                    <button
                      type="button"
                      onClick={() => setModal({ type: 'login', initialTab: 'register' })}
                      className="rounded-[4px] border border-[#C7C7C7] bg-[#FF9204] px-8 py-3 text-sm font-bold text-[#1F1F1F] shadow-sm transition-colors hover:bg-[#E68200]"
                    >
                      Register For Free!
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* Latest Deals */}
            <section className="bg-[#F7F9FA] py-8">
              <div className="mp-container">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-[18px] font-extrabold text-[#1F1F1F] sm:text-[21px]">
                    Latest Deals
                  </h2>
                  <button
                    type="button"
                    onClick={() => applyFilter('collection', 'Sale', 'Sale')}
                    aria-label="View all deals"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-black/5 hover:bg-[#FF9204] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                  {LATEST_DEALS.map((deal) => (
                    <DealCard
                      key={deal.id}
                      title={deal.title}
                      badge={deal.daysLeft}
                      image={deal.image}
                      palette={deal.palette}
                      onClick={() =>
                        deal.filterTag === 'Free'
                          ? applyFilter('collection', 'Now Free', 'Free')
                          : deal.filterTag === 'Sale'
                          ? applyFilter('collection', 'Sale', 'Sale')
                          : applyFilter('genre', deal.title, deal.filterTag)
                      }
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Our Special Collections */}
            <section className="bg-white py-8">
              <div className="mp-container">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-[18px] font-extrabold text-[#1F1F1F] sm:text-[21px]">
                    Our Special Collections
                  </h2>
                  <button
                    type="button"
                    onClick={() => applyFilter('collection', 'Complete Titles', 'Complete')}
                    aria-label="View all collections"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-black/5 hover:bg-[#FF9204] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <HorizontalSlider ariaLabel="special collections">
                  {SPECIAL_COLLECTIONS.map((col) => (
                    <div key={col.id} className="w-[175px] shrink-0 snap-start sm:w-[210px]">
                      <DealCard
                        title={col.title}
                        image={col.image}
                        palette={col.palette}
                        aspect="square"
                        onClick={() => applyFilter('keyword', col.title, col.filterTag)}
                      />
                    </div>
                  ))}
                </HorizontalSlider>
              </div>
            </section>

            {/* Search by Genres */}
            <section className="bg-[#F7F9FA] py-8">
              <div className="mp-container">
                <h2 className="text-[18px] font-extrabold text-[#1F1F1F] sm:text-[21px]">
                  Search by Genres
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                  {GENRES.map((genre) => (
                    <button
                      key={genre.id}
                      type="button"
                      onClick={() => {
                        if (genre.name === 'Adult Romance' && !showMature) {
                          setModal({ type: 'ageGate' });
                          return;
                        }
                        applyFilter('genre', genre.name, genre.name);
                      }}
                      className="flex items-center justify-between rounded-[4px] border border-[#E5E5E5] bg-white px-3 py-2.5 text-left transition-colors hover:border-[#FF9204] hover:bg-[#FEF5E0]"
                    >
                      <span className="truncate text-xs font-bold text-[#1F1F1F]">{genre.name}</span>
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#999999]" />
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Search by Format */}
            <section className="bg-white py-8">
              <div className="mp-container">
                <h2 className="text-[18px] font-extrabold text-[#1F1F1F] sm:text-[21px]">
                  Search by Format
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {(
                    [
                      { label: 'Chapter', desc: 'Serialized single issues', icon: BookOpen },
                      { label: 'Volume', desc: 'Collected full books', icon: BookText },
                      { label: 'ScrollToons', desc: 'Full-color vertical reads', icon: ScrollText },
                      { label: 'Novel', desc: 'Translated light novels', icon: Sparkles },
                    ] as { label: FormatType; desc: string; icon: typeof BookOpen }[]
                  ).map((fmt) => {
                    const Icon = fmt.icon;
                    return (
                      <button
                        key={fmt.label}
                        type="button"
                        onClick={() => applyFilter('format', `${fmt.label}s`, fmt.label)}
                        className="flex items-center gap-3 rounded-md border border-[#E5E5E5] bg-[#F7F9FA] p-3.5 text-left transition-colors hover:border-[#FF9204] hover:bg-[#FEF5E0]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white text-[#FF9204] shadow-xs">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-extrabold text-[#1F1F1F]">{fmt.label}</p>
                          <p className="truncate text-[11px] text-[#666666]">{fmt.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer
        user={user}
        cartCount={cart.length}
        showScrollTop={showScrollTop}
        onOpenModal={setModal}
        onSelectFilter={(mode, label, value) => applyFilter(mode, label, value)}
        onGoHome={() => applyFilter('home', 'All', 'All', 'all')}
        onScrollTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onNotify={notify}
      />

      <Modals
        modal={modal}
        onClose={() => setModal({ type: 'none' })}
        user={user}
        cart={cart}
        libraryIds={libraryIds}
        claimedCoupons={claimedCoupons}
        onConfirmAge={() => {
          setShowMature(true);
          notify('18+ content enabled.');
        }}
        onSelectGenre={(genreName) => {
          if (genreName === 'Adult Romance' && !showMature) {
            setModal({ type: 'ageGate' });
            return;
          }
          applyFilter('genre', genreName, genreName);
        }}
        onAuthenticate={handleAuthenticate}
        onLogout={() => {
          setUser(null);
          notify('Logged out.');
          setModal({ type: 'none' });
        }}
        onTogglePremium={() => {
          if (!user) {
            setModal({
              type: 'login',
              reason: 'Create a free account first to start your Premium trial.',
              initialTab: 'register',
            });
            return;
          }
          const next = !user.isPremium;
          setUser({ ...user, isPremium: next });
          notify(next ? 'Premium trial activated!' : 'Premium plan paused.');
        }}
        onRedeemGiftCode={handleRedeemGiftCode}
        onClaimCoupon={claimCoupon}
        onAddToCart={addToCart}
        onRemoveFromCart={removeFromCart}
        onCheckout={handleCheckout}
        onToggleLibrary={toggleLibrary}
        onOpenModal={setModal}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#1F1F1F] px-4 py-2 text-xs font-bold text-white shadow-lg lg:bottom-6"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
