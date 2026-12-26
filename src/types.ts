export type FormatType = 'Chapter' | 'Volume' | 'ScrollToons' | 'Novel';

export interface MangaTitle {
  id: string;
  title: string;
  genre: string;
  tags: string[];
  rating: number;
  reviews: string;
  isNew?: boolean;
  isOnly?: boolean;
  isSale?: boolean;
  isPremium?: boolean;
  isMature?: boolean;
  isComplete?: boolean;
  isFullColor?: boolean;
  freeLabel: string;
  releaseDate?: string;
  thumb: string;
  pricePts: number;
  priceUsd: number;
  format: FormatType;
  synopsis: string;
  author: string;
  chaptersCount: number;
}

export interface BannerItem {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  badge?: string;
  palette: 'orange' | 'rose' | 'indigo' | 'emerald' | 'blue' | 'amber' | 'violet' | 'crimson';
  targetAction: 'sale' | 'free' | 'premium' | 'coupon' | 'originals' | 'viz' | 'genre' | 'title';
  targetValue?: string;
  image?: string;
}

export interface DealItem {
  id: string;
  daysLeft: string;
  title: string;
  image?: string;
  palette: BannerItem['palette'];
  filterTag: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  image?: string;
  palette: BannerItem['palette'];
  filterTag: string;
}

export interface GenreCategory {
  id: string;
  name: string;
  shortName?: string;
  count: number;
  subs: { name: string; count: number }[];
}

export interface CartItem {
  titleId: string;
  chapterLabel: string;
  pricePts: number;
  priceUsd: number;
}

export interface UserProfile {
  name: string;
  email: string;
  points: number;
  isPremium: boolean;
  coupons: { code: string; label: string; discountPct: number }[];
}

export type ActiveModal =
  | { type: 'none' }
  | { type: 'ageGate' }
  | { type: 'genres' }
  | { type: 'login'; reason?: string; initialTab?: 'register' | 'login' }
  | { type: 'cart' }
  | { type: 'coupon' }
  | { type: 'reader'; titleId: string }
  | { type: 'account'; section: 'account' | 'library' | 'coupons' | 'news' | 'giftcode' | 'faq' | 'about' | 'premium' };

export interface FilterState {
  mode: 'home' | 'genre' | 'keyword' | 'format' | 'collection';
  label: string;
  value: string;
}
