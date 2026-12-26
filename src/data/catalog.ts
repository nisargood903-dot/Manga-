import type { BannerItem, CollectionItem, DealItem, GenreCategory, MangaTitle } from '../types';

export const POPULAR_KEYWORDS: string[] = [
  'Adult Romance',
  'Mature(18+)',
  'Yuri',
  'Romance',
  'Yaoi',
  "Boys' Love",
  'Full Color',
  'MP Originals',
  'Fantasy',
  'Isekai',
  'Reijo',
  'Drama',
  'School Life',
  'Shoujo',
  'Josei',
  'Seinen',
  'Complete',
  'Anime Adaptation',
  'Action',
  'Horror',
  'Revenge',
  'Light Novels',
];

export const CATEGORY_TABS: { id: string; label: string; filterTag: string }[] = [
  { id: 'all', label: 'All', filterTag: 'All' },
  { id: 'romance', label: 'Romance', filterTag: 'Romance' },
  { id: 'originals', label: 'MP Originals', filterTag: 'MP Originals' },
  { id: 'action', label: 'Action', filterTag: 'Action' },
  { id: 'bl', label: 'BL', filterTag: "Boys' Love" },
  { id: 'adult-romance', label: 'Adult Romance', filterTag: 'Mature(18+)' },
  { id: 'yuri', label: 'Yuri', filterTag: 'Yuri' },
  { id: 'fantasy', label: 'Fantasy', filterTag: 'Fantasy' },
  { id: 'drama', label: 'Drama', filterTag: 'Drama' },
  { id: 'horror', label: 'Horror', filterTag: 'Horror' },
  { id: 'harlequin', label: 'Harlequin', filterTag: 'Romance' },
  { id: 'light-novels', label: 'Light Novels', filterTag: 'Light Novels' },
];

export const HERO_BANNERS: BannerItem[] = [
  {
    id: 'muholi',
    title: 'Manga UP! Holiday Sale',
    subtitle: 'Up to 40% off fan-favorite action & fantasy series',
    cta: 'Shop Sale',
    badge: 'HOLIDAY SALE',
    palette: 'crimson',
    targetAction: 'sale',
  },
  {
    id: 'wromfree',
    title: 'Free & Discount Romance Campaign',
    subtitle: 'Read extra free chapters of bestselling romance hits',
    cta: 'Read Free',
    badge: 'LIMITED TIME',
    palette: 'rose',
    targetAction: 'genre',
    targetValue: 'Romance',
  },
  {
    id: 'oompr',
    title: 'Only on MangaPlaza: More for Premium',
    subtitle: 'Binge exclusive serialized favorites for $6.99/mo',
    cta: 'Explore Premium',
    badge: 'PREMIUM',
    palette: 'indigo',
    targetAction: 'premium',
  },
  {
    id: 'welcome50',
    title: 'New Registration Gift: 50% Off Coupon',
    subtitle: 'Register free today and save on your first purchase',
    cta: 'Claim Coupon',
    badge: 'WELCOME GIFT',
    palette: 'orange',
    targetAction: 'coupon',
  },
  {
    id: 'mpoc',
    title: 'MangaPlaza Originals: December Free & Sale',
    subtitle: 'Discover exclusive translations you can only read here',
    cta: 'View Originals',
    badge: 'ONLY ON MP',
    palette: 'violet',
    targetAction: 'originals',
  },
  {
    id: 'vizcoupon',
    title: 'VIZ Media Exclusive: 30% Off 3 Items!',
    subtitle: 'Grab your coupon for Firefly Wedding, Spy x Family & more',
    cta: 'Get 30% Off',
    badge: 'COUPON',
    palette: 'amber',
    targetAction: 'coupon',
  },
  {
    id: 'happyholiday',
    title: 'Happy Holidays! Unlock 5, Get 5 Free',
    subtitle: 'Stack bonus reading rewards across selected volumes',
    cta: 'See Deals',
    badge: 'BONUS EVENT',
    palette: 'emerald',
    targetAction: 'sale',
  },
  {
    id: 'freshhit12',
    title: 'Fresh Hits: 10% Point Reward Special',
    subtitle: 'Earn bonus points on breakout new releases this month',
    cta: 'Browse New',
    badge: '10% REWARD',
    palette: 'blue',
    targetAction: 'genre',
    targetValue: 'Fantasy',
  },
  {
    id: 'uchioto',
    title: '30% Off Please Excuse My Younger Brothers',
    subtitle: 'Exclusive volume coupon available for a limited time',
    cta: 'Read Preview',
    badge: 'FEATURED',
    palette: 'rose',
    targetAction: 'title',
    targetValue: '0303012853',
  },
  {
    id: 'decemberfree02',
    title: 'December Free to Read Showcase! Part 2',
    subtitle: 'Dive into dozens of free opening chapters today',
    cta: 'Start Reading',
    badge: 'FREE TO READ',
    palette: 'orange',
    targetAction: 'free',
  },
];

export const MID_BANNERS: BannerItem[] = [
  {
    id: 'matsuri',
    title: 'MangaPlaza Matsuri!',
    subtitle: 'Year-end discounts, point rewards & exclusive bundles',
    cta: 'Explore Event',
    badge: '1 DAY LEFT',
    palette: 'orange',
    image: 'https://c.mangaplaza.com/common/special/20261202-xmasdeals/images/mp-20261202-xmasdeals.webp',
    targetAction: 'sale',
  },
  {
    id: 'mp-orig-dec',
    title: 'MP Originals: Free & On Sale',
    subtitle: 'Read exclusive hits crafted for MangaPlaza readers',
    cta: 'Shop Originals',
    badge: 'EXCLUSIVE',
    palette: 'indigo',
    targetAction: 'originals',
  },
];

export const VIZ_BANNER: BannerItem = {
  id: 'viz-mid',
  title: 'VIZ Media Exclusive: 30% Off 3 Items Coupon',
  subtitle: 'Save on Firefly Wedding, Nana, Kamisama Kiss, Spy x Family & Yona of the Dawn',
  cta: 'Claim Coupon',
  badge: 'YEAR END SALE',
  palette: 'crimson',
  targetAction: 'coupon',
};

export const LATEST_DEALS: DealItem[] = [
  {
    id: 'deal-1',
    daysLeft: '1 Day Left',
    title: 'MangaPlaza Matsuri!',
    image: 'https://c.mangaplaza.com/common/special/20261202-xmasdeals/images/mp-20261202-xmasdeals.webp',
    palette: 'orange',
    filterTag: 'Sale',
  },
  {
    id: 'deal-2',
    daysLeft: '3 Days Left',
    title: 'Romance Premium Campaign',
    image: 'https://c.mangaplaza.com/common/special/20261128-wrompre1/images/mp-20261128-wrompre1.webp',
    palette: 'rose',
    filterTag: 'Romance',
  },
  {
    id: 'deal-3',
    daysLeft: '5 Days Left',
    title: 'Kodansha Sale: Holiday Heroes',
    image: 'https://c.mangaplaza.com/common/banner/special-banner/images/mp-listing1116.webp',
    palette: 'blue',
    filterTag: 'Action',
  },
  {
    id: 'deal-4',
    daysLeft: '5 Days Left',
    title: 'Free & Discount Romance Campaign',
    palette: 'rose',
    filterTag: 'Romance',
  },
  {
    id: 'deal-5',
    daysLeft: '5 Days Left',
    title: 'Only On MangaPlaza Fresh Hits 10% Point Reward',
    palette: 'violet',
    filterTag: 'MP Originals',
  },
  {
    id: 'deal-6',
    daysLeft: '5 Days Left',
    title: 'Happy Holidays! Unlock 5 Get 5 Free',
    palette: 'emerald',
    filterTag: 'Sale',
  },
  {
    id: 'deal-7',
    daysLeft: '7 Days Left',
    title: '30% Off 1 Volume of Please Excuse My Younger Brothers',
    palette: 'amber',
    filterTag: 'Romance',
  },
  {
    id: 'deal-8',
    daysLeft: '7 Days Left',
    title: 'December Free to Read Showcase! Part Two!',
    palette: 'orange',
    filterTag: 'Free',
  },
  {
    id: 'deal-9',
    daysLeft: '7 Days Left',
    title: '2026 Look Back Top Hits — 10% Point Reward',
    image: 'https://c.mangaplaza.com/common/special/20261209-hit/images/mp-20261209-hit.webp',
    palette: 'indigo',
    filterTag: 'Complete',
  },
  {
    id: 'deal-10',
    daysLeft: '7 Days Left',
    title: 'Only on MangaPlaza More to Read for Premium Part 1',
    palette: 'blue',
    filterTag: 'MP Originals',
  },
];

export const SPECIAL_COLLECTIONS: CollectionItem[] = [
  {
    id: 'col-1',
    title: 'Tropes to Die For: Romance (Drama)',
    image: 'https://c.mangaplaza.com/common/special/20261223-trrodr/images/mp-20261223-trrodr-ig.webp',
    palette: 'rose',
    filterTag: 'Drama',
  },
  {
    id: 'col-2',
    title: 'Our Top Picks: Completed Titles of 2026',
    image: 'https://c.mangaplaza.com/common/special/20261223-completed2026/images/mp-20261223-completed2026-ig.webp',
    palette: 'indigo',
    filterTag: 'Complete',
  },
  {
    id: 'col-3',
    title: 'Plus-sized Misadventures in Love! Hit Anime',
    image: 'https://c.mangaplaza.com/common/special/20220301-plus-sized/images/mp-20260201-plus-sized-ig.webp',
    palette: 'amber',
    filterTag: 'Anime Adaptation',
  },
  {
    id: 'col-4',
    title: '"The Ramparts of Ice" Special Feature',
    image: 'https://c.mangaplaza.com/common/special/20260814-rampartsofice/images/mp-20260814-rampartsofice-ig.webp',
    palette: 'blue',
    filterTag: 'Full Color',
  },
  {
    id: 'col-5',
    title: '2026 Fall Anime Collection',
    image: 'https://c.mangaplaza.com/common/special/20261021-2026fall-anime/images/mp-20261021-2026fall-anime-ig.webp',
    palette: 'orange',
    filterTag: 'Anime Adaptation',
  },
  {
    id: 'col-6',
    title: "Now a Buzzworthy Anime! The Ogre's Bride",
    image: 'https://c.mangaplaza.com/common/special/20250328-the-ogres-bride/images/mp-20260801-the-ogres-bride-ig.webp',
    palette: 'crimson',
    filterTag: 'Reijo',
  },
  {
    id: 'col-7',
    title: 'Our Hottest Hits: Aristocratic Daughters',
    image: 'https://c.mangaplaza.com/common/special/20250226-reijo/images/mp-20250226-reijo-ig.webp',
    palette: 'violet',
    filterTag: 'Reijo',
  },
  {
    id: 'col-8',
    title: '99pts or Less! Pocket-Friendly Manga',
    image: 'https://c.mangaplaza.com/common/special/20250409-u99pt/images/mp-20250409-u99pt-ig.webp',
    palette: 'emerald',
    filterTag: 'Sale',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What is MangaPlaza?',
    a: 'MangaPlaza brings you top-quality localized manga in an easily accessible digital format. With over 170,000+ chapters across romance, fantasy, action, BL, yuri, horror, and light novels, you can sample the first chapter of most titles free of charge with one tap.',
  },
  {
    q: 'Is MangaPlaza free?',
    a: 'Users can register for free to sample even more titles and receive a 50% off welcome coupon. Unlock additional chapters individually with points or become a Premium member to explore thousands of chapters for USD 6.99 per month!',
  },
];

export const GENRES: GenreCategory[] = [
  {
    "id": "romance",
    "name": "Romance",
    "shortName": "Romance",
    "count": 2071,
    "subs": [
      {
        "name": "Shoujo",
        "count": 881
      },
      {
        "name": "Josei",
        "count": 741
      },
      {
        "name": "Marriage Pact",
        "count": 594
      },
      {
        "name": "Opposites Attract",
        "count": 506
      },
      {
        "name": "School Life",
        "count": 449
      },
      {
        "name": "Hurt/Comfort",
        "count": 423
      },
      {
        "name": "Fluff",
        "count": 389
      },
      {
        "name": "Seinen",
        "count": 384
      }
    ]
  },
  {
    "id": "fantasy",
    "name": "Fantasy",
    "shortName": "Fantasy",
    "count": 1889,
    "subs": [
      {
        "name": "Seinen",
        "count": 1012
      },
      {
        "name": "Shoujo",
        "count": 482
      },
      {
        "name": "Anime Adaptation",
        "count": 481
      },
      {
        "name": "Isekai/Reborn Into Another World",
        "count": 392
      },
      {
        "name": "Josei",
        "count": 308
      },
      {
        "name": "Marriage Pact",
        "count": 272
      },
      {
        "name": "Hurt/Comfort",
        "count": 226
      },
      {
        "name": "Battle",
        "count": 185
      }
    ]
  },
  {
    "id": "drama",
    "name": "Drama",
    "shortName": "Drama",
    "count": 827,
    "subs": [
      {
        "name": "Seinen",
        "count": 379
      },
      {
        "name": "Josei",
        "count": 283
      },
      {
        "name": "Anime Adaptation",
        "count": 179
      },
      {
        "name": "Media Tie-In",
        "count": 172
      },
      {
        "name": "School Life",
        "count": 147
      },
      {
        "name": "Shoujo",
        "count": 113
      },
      {
        "name": "Marriage Pact",
        "count": 77
      },
      {
        "name": "Melodrama",
        "count": 76
      }
    ]
  },
  {
    "id": "action",
    "name": "Action",
    "shortName": "Action",
    "count": 761,
    "subs": [
      {
        "name": "Seinen",
        "count": 650
      },
      {
        "name": "Anime Adaptation",
        "count": 272
      },
      {
        "name": "Battle",
        "count": 204
      },
      {
        "name": "Isekai/Reborn Into Another World",
        "count": 96
      },
      {
        "name": "Media Tie-In",
        "count": 88
      },
      {
        "name": "Adventure",
        "count": 82
      },
      {
        "name": "School Life",
        "count": 55
      },
      {
        "name": "Full Color",
        "count": 46
      }
    ]
  },
  {
    "id": "mangaplaza-originals",
    "name": "MangaPlaza Originals",
    "shortName": "MP Originals",
    "count": 283,
    "subs": [
      {
        "name": "Shoujo",
        "count": 86
      },
      {
        "name": "Josei",
        "count": 73
      },
      {
        "name": "Workplace Romance",
        "count": 64
      },
      {
        "name": "Hurt/Comfort",
        "count": 62
      },
      {
        "name": "Marriage Pact",
        "count": 58
      },
      {
        "name": "Yaoi",
        "count": 55
      },
      {
        "name": "Opposites Attract",
        "count": 32
      },
      {
        "name": "Childhood Sweethearts",
        "count": 23
      }
    ]
  },
  {
    "id": "comedy",
    "name": "Comedy",
    "shortName": "Comedy",
    "count": 653,
    "subs": [
      {
        "name": "Seinen",
        "count": 396
      },
      {
        "name": "Anime Adaptation",
        "count": 193
      },
      {
        "name": "School Life",
        "count": 186
      },
      {
        "name": "Shoujo",
        "count": 132
      },
      {
        "name": "Josei",
        "count": 108
      },
      {
        "name": "Fluff",
        "count": 99
      },
      {
        "name": "Opposites Attract",
        "count": 97
      },
      {
        "name": "Media Tie-In",
        "count": 88
      }
    ]
  },
  {
    "id": "boys-love-bl-m-m",
    "name": "Boys' Love (BL: M/M)",
    "shortName": "BL",
    "count": 2231,
    "subs": [
      {
        "name": "Yaoi",
        "count": 2191
      },
      {
        "name": "Fantasy BL",
        "count": 201
      },
      {
        "name": "Younger Top",
        "count": 181
      },
      {
        "name": "School Life",
        "count": 134
      },
      {
        "name": "Businessman",
        "count": 109
      },
      {
        "name": "Workplace Romance",
        "count": 97
      },
      {
        "name": "College",
        "count": 85
      },
      {
        "name": "Omegaverse",
        "count": 68
      }
    ]
  },
  {
    "id": "horror",
    "name": "Horror",
    "shortName": "Horror",
    "count": 197,
    "subs": [
      {
        "name": "Seinen",
        "count": 137
      },
      {
        "name": "Anime Adaptation",
        "count": 53
      },
      {
        "name": "Media Tie-In",
        "count": 35
      },
      {
        "name": "Josei",
        "count": 23
      },
      {
        "name": "Shoujo",
        "count": 18
      },
      {
        "name": "School Life",
        "count": 17
      },
      {
        "name": "Full Color",
        "count": 16
      },
      {
        "name": "Supernatural",
        "count": 8
      }
    ]
  },
  {
    "id": "adult-romance",
    "name": "Adult Romance",
    "shortName": "Adult Romance",
    "count": 1620,
    "subs": [
      {
        "name": "Workplace Romance",
        "count": 342
      },
      {
        "name": "Childhood Sweethearts",
        "count": 61
      },
      {
        "name": "Full Color",
        "count": 56
      },
      {
        "name": "Reijo/Aristocratic Daughters",
        "count": 46
      },
      {
        "name": "Isekai/Reborn Into Another World",
        "count": 40
      },
      {
        "name": "Boss-Employee Relationship",
        "count": 40
      },
      {
        "name": "CEO",
        "count": 26
      },
      {
        "name": "Yakuza/Mafia",
        "count": 25
      }
    ]
  },
  {
    "id": "harlequin",
    "name": "Harlequin",
    "shortName": "Harlequin",
    "count": 4431,
    "subs": [
      {
        "name": "Wealthy Elite",
        "count": 173
      },
      {
        "name": "Sheikh",
        "count": 97
      },
      {
        "name": "Workplace Romance",
        "count": 29
      },
      {
        "name": "Doctor",
        "count": 24
      },
      {
        "name": "Full Color",
        "count": 20
      },
      {
        "name": "Duke/Earl",
        "count": 19
      },
      {
        "name": "Royalty",
        "count": 12
      },
      {
        "name": "Cinderella Story",
        "count": 10
      }
    ]
  },
  {
    "id": "sports",
    "name": "Sports",
    "shortName": "Sports",
    "count": 59,
    "subs": [
      {
        "name": "Seinen",
        "count": 49
      },
      {
        "name": "Anime Adaptation",
        "count": 26
      },
      {
        "name": "Media Tie-In",
        "count": 14
      },
      {
        "name": "School Life",
        "count": 12
      },
      {
        "name": "Soccer",
        "count": 9
      },
      {
        "name": "Shoujo",
        "count": 5
      },
      {
        "name": "Wrestling/Boxing/etc",
        "count": 4
      },
      {
        "name": "Basketball",
        "count": 4
      }
    ]
  },
  {
    "id": "sci-fi",
    "name": "Sci-fi",
    "shortName": "Sci-fi",
    "count": 176,
    "subs": [
      {
        "name": "Seinen",
        "count": 140
      },
      {
        "name": "Anime Adaptation",
        "count": 72
      },
      {
        "name": "Battle",
        "count": 25
      },
      {
        "name": "Media Tie-In",
        "count": 23
      },
      {
        "name": "Shoujo",
        "count": 16
      },
      {
        "name": "School Life",
        "count": 14
      },
      {
        "name": "Adventure",
        "count": 14
      },
      {
        "name": "Full Color",
        "count": 11
      }
    ]
  },
  {
    "id": "mystery-suspense",
    "name": "Mystery/Suspense",
    "shortName": "Mystery/Suspense",
    "count": 255,
    "subs": [
      {
        "name": "Seinen",
        "count": 170
      },
      {
        "name": "Media Tie-In",
        "count": 64
      },
      {
        "name": "Anime Adaptation",
        "count": 60
      },
      {
        "name": "Josei",
        "count": 44
      },
      {
        "name": "Shoujo",
        "count": 28
      },
      {
        "name": "School Life",
        "count": 24
      },
      {
        "name": "Full Color",
        "count": 22
      },
      {
        "name": "Crime",
        "count": 17
      }
    ]
  },
  {
    "id": "animals-pets",
    "name": "Animals/Pets",
    "shortName": "Animals/Pets",
    "count": 73,
    "subs": [
      {
        "name": "Seinen",
        "count": 31
      },
      {
        "name": "Cat",
        "count": 30
      },
      {
        "name": "Josei",
        "count": 25
      },
      {
        "name": "Anime Adaptation",
        "count": 18
      },
      {
        "name": "Slice of Life",
        "count": 17
      },
      {
        "name": "Shoujo",
        "count": 14
      },
      {
        "name": "Dog",
        "count": 10
      },
      {
        "name": "Full Color",
        "count": 8
      }
    ]
  },
  {
    "id": "food-and-drink",
    "name": "Food and Drink",
    "shortName": "Food and Drink",
    "count": 75,
    "subs": [
      {
        "name": "Seinen",
        "count": 51
      },
      {
        "name": "Isekai/Reborn Into Another World",
        "count": 18
      },
      {
        "name": "Anime Adaptation",
        "count": 17
      },
      {
        "name": "Josei",
        "count": 15
      },
      {
        "name": "Media Tie-In",
        "count": 10
      },
      {
        "name": "Slice of Life",
        "count": 9
      },
      {
        "name": "Shoujo",
        "count": 9
      },
      {
        "name": "Marriage Pact",
        "count": 6
      }
    ]
  },
  {
    "id": "yuri-gl-f-f",
    "name": "Yuri (GL: F/F)",
    "shortName": "Yuri",
    "count": 105,
    "subs": [
      {
        "name": "School Life",
        "count": 37
      },
      {
        "name": "Anime Adaptation",
        "count": 15
      },
      {
        "name": "Full Color",
        "count": 7
      },
      {
        "name": "Workplace Romance",
        "count": 4
      },
      {
        "name": "Media Tie-In",
        "count": 4
      },
      {
        "name": "Adventure",
        "count": 2
      },
      {
        "name": "Battle",
        "count": 2
      },
      {
        "name": "Supernatural",
        "count": 2
      }
    ]
  },
  {
    "id": "historical",
    "name": "Historical",
    "shortName": "Historical",
    "count": 75,
    "subs": [
      {
        "name": "Seinen",
        "count": 44
      },
      {
        "name": "Japanese",
        "count": 29
      },
      {
        "name": "Anime Adaptation",
        "count": 24
      },
      {
        "name": "Battle",
        "count": 16
      },
      {
        "name": "European/Western",
        "count": 14
      },
      {
        "name": "Shoujo",
        "count": 14
      },
      {
        "name": "Media Tie-In",
        "count": 10
      },
      {
        "name": "Marriage Pact",
        "count": 10
      }
    ]
  },
  {
    "id": "military-warfare",
    "name": "Military/Warfare",
    "shortName": "Military/Warfare",
    "count": 19,
    "subs": [
      {
        "name": "Seinen",
        "count": 16
      },
      {
        "name": "Battle",
        "count": 14
      },
      {
        "name": "Anime Adaptation",
        "count": 10
      },
      {
        "name": "Media Tie-In",
        "count": 6
      },
      {
        "name": "Isekai/Reborn Into Another World",
        "count": 2
      },
      {
        "name": "Josei",
        "count": 2
      },
      {
        "name": "Adventure",
        "count": 1
      },
      {
        "name": "Chinese",
        "count": 1
      }
    ]
  },
  {
    "id": "non-fiction",
    "name": "Non-fiction",
    "shortName": "Non-fiction",
    "count": 43,
    "subs": [
      {
        "name": "Josei",
        "count": 19
      },
      {
        "name": "Seinen",
        "count": 15
      },
      {
        "name": "Slice of Life",
        "count": 11
      },
      {
        "name": "Workplace Drama",
        "count": 7
      },
      {
        "name": "Shoujo",
        "count": 7
      },
      {
        "name": "Anime Adaptation",
        "count": 6
      },
      {
        "name": "LGBTQ+",
        "count": 5
      },
      {
        "name": "Full Color",
        "count": 5
      }
    ]
  },
  {
    "id": "art-books",
    "name": "Art Books",
    "shortName": "Art Books",
    "count": 22,
    "subs": [
      {
        "name": "Full Color",
        "count": 19
      },
      {
        "name": "Seinen",
        "count": 2
      },
      {
        "name": "School Life",
        "count": 1
      },
      {
        "name": "Josei",
        "count": 1
      },
      {
        "name": "Complete",
        "count": 6
      },
      {
        "name": "Mature (18+)",
        "count": 1
      }
    ]
  },
  {
    "id": "light-novels",
    "name": "Light Novels",
    "shortName": "Light Novels",
    "count": 280,
    "subs": [
      {
        "name": "Fantasy Novels",
        "count": 196
      },
      {
        "name": "Romance Novels",
        "count": 43
      },
      {
        "name": "Action Novels",
        "count": 42
      },
      {
        "name": "Anime Adaptation",
        "count": 32
      },
      {
        "name": "Media Tie-In",
        "count": 21
      },
      {
        "name": "Drama Novels",
        "count": 21
      },
      {
        "name": "Mystery/Suspense Novels",
        "count": 14
      },
      {
        "name": "Boys' Love Novels",
        "count": 5
      }
    ]
  },
  {
    "id": "family-friendly",
    "name": "Family-Friendly",
    "shortName": "Family-Friendly",
    "count": 39,
    "subs": [
      {
        "name": "Full Color",
        "count": 11
      },
      {
        "name": "Adventure",
        "count": 1
      },
      {
        "name": "Battle",
        "count": 1
      },
      {
        "name": "Ninja",
        "count": 1
      },
      {
        "name": "Cat",
        "count": 1
      },
      {
        "name": "Showbiz",
        "count": 1
      },
      {
        "name": "Art Book",
        "count": 1
      }
    ]
  }
];

export const CATALOG: MangaTitle[] = [
  {
    "id": "0303014393",
    "title": "Set Up With a Shaggy-Haired Shut-in",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo"
    ],
    "rating": 4.9,
    "reviews": "1,216",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "2 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014393/103030143930001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 21
  },
  {
    "id": "0303012901",
    "title": "Your Grace, Please Just Forget About This Wicked Wife!",
    "genre": "Fantasy",
    "tags": [
      "Fantasy",
      "MP Originals"
    ],
    "rating": 4.9,
    "reviews": "755",
    "isNew": false,
    "isOnly": true,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "3 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012901/103030129010001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 74
  },
  {
    "id": "0303014536",
    "title": "Ridiculed No Longer: Story of How a Peculiar Man Approached Me at the Soiree",
    "genre": "Fantasy",
    "tags": [
      "Fantasy",
      "MP Originals"
    ],
    "rating": 4.9,
    "reviews": "914",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014536/103030145360001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 34
  },
  {
    "id": "0303013019",
    "title": "My Fiancé Forgot Who I Was, So I Decided to Play Along",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo"
    ],
    "rating": 4.6,
    "reviews": "239",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013019/103030130190001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 37
  },
  {
    "id": "0303009353",
    "title": "I Don't Want to Be a Villainess, so I Became a Doctor's Assistant",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo",
      "Isekai",
      "Reijo"
    ],
    "rating": 4.8,
    "reviews": "166",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303009353/103030093530001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 46
  },
  {
    "id": "0303010890",
    "title": "The Ogre's Bride",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo",
      "Anime Adaptation",
      "Reijo"
    ],
    "rating": 4.8,
    "reviews": "5,292",
    "isNew": true,
    "isOnly": true,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303010890/103030108900001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 63
  },
  {
    "id": "0303011171",
    "title": "THE PRINCESS GROOM",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo",
      "Reijo"
    ],
    "rating": 4.7,
    "reviews": "1317",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "3 CH Free",
    "releaseDate": "Dec 21",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303011171/103030111710001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 59
  },
  {
    "id": "0303012632",
    "title": "Perfectly Fine on My Own, So My Fiance Can Twist in the Wind",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo",
      "Reijo"
    ],
    "rating": 4.6,
    "reviews": "864",
    "isNew": false,
    "isOnly": false,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "3 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012632/103030126320001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 65
  },
  {
    "id": "0303000301",
    "title": "Thank You for Erecting to Me-Full Color",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Full Color",
      "Mature(18+)",
      "Shoujo"
    ],
    "rating": 4.5,
    "reviews": "387",
    "isNew": false,
    "isOnly": false,
    "isSale": true,
    "isPremium": true,
    "isMature": true,
    "isComplete": false,
    "isFullColor": true,
    "freeLabel": "10 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303000301/103030003010001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "ScrollToons",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 59
  },
  {
    "id": "0303012567",
    "title": "The Proudly Independent, Heroic Marquess Falls Head Over Heels for the Persecuted Duke's Daughter",
    "genre": "Fantasy",
    "tags": [
      "Fantasy",
      "MP Originals"
    ],
    "rating": 4.7,
    "reviews": "409",
    "isNew": true,
    "isOnly": true,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "3 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012567/103030125670001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 65
  },
  {
    "id": "0303013028",
    "title": "I've Had Enough After 30 Years of Neglect, I'm Divorcing You!",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo"
    ],
    "rating": 4.8,
    "reviews": "316",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "2 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013028/103030130280001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 46
  },
  {
    "id": "0303012646",
    "title": "NOTORIOUS NO MORE: THE VILLAINESS ENJOYS FEIGNING INCOMPETENCE",
    "genre": "Fantasy",
    "tags": [
      "Fantasy"
    ],
    "rating": 4.8,
    "reviews": "962",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "6 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012646/103030126460001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 79
  },
  {
    "id": "0303012007",
    "title": "Forget That Night, Your Majesty-Full Color",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Full Color",
      "Shoujo"
    ],
    "rating": 4.8,
    "reviews": "17",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": true,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 21",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012007/103030120070001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "ScrollToons",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 25
  },
  {
    "id": "0303012431",
    "title": "President Naruse is Ridiculously Attentive",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo"
    ],
    "rating": 4.8,
    "reviews": "387",
    "isNew": true,
    "isOnly": true,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 21",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012431/103030124310001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 59
  },
  {
    "id": "0303012338",
    "title": "You Might As Well Be the One",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo"
    ],
    "rating": 4.8,
    "reviews": "264",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 21",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012338/103030123380001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 31
  },
  {
    "id": "0303013115",
    "title": "Down the Flowery Path of Villainy",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo"
    ],
    "rating": 4.7,
    "reviews": "222",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 21",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013115/103030131150001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 68
  },
  {
    "id": "0303012912",
    "title": "I Was Told to Leave, so Away I Go",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo"
    ],
    "rating": 4.7,
    "reviews": "48",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 21",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012912/103030129120001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 20
  },
  {
    "id": "0303014455",
    "title": "Even Though I'm a Super Timid Noble Girl, I Accepted the Bet from My Cunning Fiance",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo",
      "Anime Adaptation",
      "Isekai"
    ],
    "rating": 4.9,
    "reviews": "1465",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 24",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014455/103030144550001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 18
  },
  {
    "id": "0303012121",
    "title": "The Villainess Is Adored by the Prince of the Neighbor Kingdom",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo"
    ],
    "rating": 4.5,
    "reviews": "967",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 24",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012121/103030121210001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 74
  },
  {
    "id": "0303014076",
    "title": "Kusunoki's Garden of Gods",
    "genre": "Fantasy",
    "tags": [
      "Fantasy"
    ],
    "rating": 4.8,
    "reviews": "652",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 24",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014076/103030140760001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 29
  },
  {
    "id": "0303008433",
    "title": "My Friend's Little Sister Has It in for Me!",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo"
    ],
    "rating": 4.5,
    "reviews": "1311",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 24",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303008433/103030084330001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 61
  },
  {
    "id": "0303008471",
    "title": "The Angel Next Door Spoils Me Rotten",
    "genre": "Mystery/Suspense",
    "tags": [
      "Mystery/Suspense"
    ],
    "rating": 4.7,
    "reviews": "1577",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 24",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303008471/103030084710001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Every clue deepens the twist in this taut mystery where nobody is telling the full story.",
    "author": "Daichi Kobayashi",
    "chaptersCount": 34
  },
  {
    "id": "0303008444",
    "title": "The Genius Prince's Guide to Raising a Nation Out of Debt",
    "genre": "Fantasy",
    "tags": [
      "Fantasy"
    ],
    "rating": 4.4,
    "reviews": "1388",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 24",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303008444/103030084440001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 72
  },
  {
    "id": "0303010427",
    "title": "The Possessive CEO's Wallflower Bride",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo"
    ],
    "rating": 4.4,
    "reviews": "30",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303010427/103030104270001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 55
  },
  {
    "id": "0303004886",
    "title": "Getting Married To a Good-For-Nothing ~Would This Marriage Work?~",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo"
    ],
    "rating": 4.7,
    "reviews": "405",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303004886/103030048860001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 59
  },
  {
    "id": "0303011113",
    "title": "My Childhood Sweetheart is a Former Yakuza Boss",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo"
    ],
    "rating": 4.9,
    "reviews": "29",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303011113/103030111130001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 66
  },
  {
    "id": "0303012173",
    "title": "The Oppressed Saint and Her Loyal Duke",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo"
    ],
    "rating": 4.1,
    "reviews": "114",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012173/103030121730001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 61
  },
  {
    "id": "0303012312",
    "title": "Here She Is, the Saint in Japan.",
    "genre": "Fantasy",
    "tags": [
      "Fantasy",
      "MP Originals"
    ],
    "rating": 4.4,
    "reviews": "464",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012312/103030123120001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 70
  },
  {
    "id": "0303012830",
    "title": "I Got Reincarnated Into a Dating Sim Where All the Guys Are Frighteningly Obsessive!",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo",
      "Isekai"
    ],
    "rating": 4.6,
    "reviews": "410",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012830/103030128300001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 68
  },
  {
    "id": "0303012364",
    "title": "Abyss of Love",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Mature(18+)",
      "Shoujo"
    ],
    "rating": 4.8,
    "reviews": "828",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": true,
    "isMature": true,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012364/103030123640001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 57
  },
  {
    "id": "0303012764",
    "title": "The Sweet Bite of Marriage",
    "genre": "Fantasy",
    "tags": [
      "Fantasy",
      "MP Originals"
    ],
    "rating": 4.6,
    "reviews": "1788",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012764/103030127640001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 67
  },
  {
    "id": "0303011976",
    "title": "Figuring Out Love With the Bride-Slaying Duke-Full Color",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Full Color",
      "Shoujo"
    ],
    "rating": 4.8,
    "reviews": "1432",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": true,
    "freeLabel": "4 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303011976/103030119760001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "ScrollToons",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 19
  },
  {
    "id": "0303010454",
    "title": "The Armored Prince's Awkward Love-Full Color",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Full Color",
      "Shoujo"
    ],
    "rating": 4.8,
    "reviews": "1458",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": true,
    "freeLabel": "3 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303010454/103030104540001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "ScrollToons",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 82
  },
  {
    "id": "0303013440",
    "title": "Firefly Wedding",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Sale",
      "Shoujo"
    ],
    "rating": 4.6,
    "reviews": "1360",
    "isNew": false,
    "isOnly": false,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013440/103030134400001.jpg",
    "pricePts": 699,
    "priceUsd": 6.99,
    "format": "Volume",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 8
  },
  {
    "id": "0303013468",
    "title": "Tamon's B-Side",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Sale",
      "Shoujo"
    ],
    "rating": 4.4,
    "reviews": "1556",
    "isNew": false,
    "isOnly": false,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013468/103030134680001.jpg",
    "pricePts": 699,
    "priceUsd": 6.99,
    "format": "Volume",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 8
  },
  {
    "id": "0303013478",
    "title": "Kamisama Kiss",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Sale",
      "Shoujo"
    ],
    "rating": 4.8,
    "reviews": "1626",
    "isNew": false,
    "isOnly": false,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013478/103030134780001.jpg",
    "pricePts": 699,
    "priceUsd": 6.99,
    "format": "Volume",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 8
  },
  {
    "id": "0303013187",
    "title": "Spy x Family",
    "genre": "Drama",
    "tags": [
      "Drama",
      "Sale",
      "Josei"
    ],
    "rating": 4.5,
    "reviews": "1429",
    "isNew": false,
    "isOnly": false,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013187/103030131870001.jpg",
    "pricePts": 699,
    "priceUsd": 6.99,
    "format": "Volume",
    "synopsis": "Sharp emotions, hidden pasts, and unforgettable turning points unfold in a gripping drama readers cannot put down.",
    "author": "Renji Watanabe",
    "chaptersCount": 8
  },
  {
    "id": "0303013220",
    "title": "Nana",
    "genre": "Drama",
    "tags": [
      "Drama",
      "Sale",
      "Josei"
    ],
    "rating": 4.8,
    "reviews": "1660",
    "isNew": false,
    "isOnly": false,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013220/103030132200001.jpg",
    "pricePts": 699,
    "priceUsd": 6.99,
    "format": "Volume",
    "synopsis": "Sharp emotions, hidden pasts, and unforgettable turning points unfold in a gripping drama readers cannot put down.",
    "author": "Renji Watanabe",
    "chaptersCount": 8
  },
  {
    "id": "0303013370",
    "title": "Yona of the Dawn",
    "genre": "Fantasy",
    "tags": [
      "Fantasy",
      "Sale"
    ],
    "rating": 4.8,
    "reviews": "870",
    "isNew": false,
    "isOnly": false,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013370/103030133700001.jpg",
    "pricePts": 699,
    "priceUsd": 6.99,
    "format": "Volume",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 8
  },
  {
    "id": "0303014523",
    "title": "Your Thoughts Are Too Loud, Your Majesty! Stop Those Lewd Fantasies About Me!",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Mature(18+)",
      "Shoujo"
    ],
    "rating": 4.5,
    "reviews": "70",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": true,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 17",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014523/103030145230001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 21
  },
  {
    "id": "0303014539",
    "title": "The Wicked Dragon's Bride: The Impure Lady Is Showered in the Cursed Prince's Affection",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo"
    ],
    "rating": 4.7,
    "reviews": "14",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 17",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014539/103030145390001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 37
  },
  {
    "id": "0303014442",
    "title": "Scoundrel Love",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Mature(18+)",
      "Shoujo"
    ],
    "rating": 4.7,
    "reviews": "40",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": true,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "Dec 17",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014442/103030144420001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 70
  },
  {
    "id": "0303012434",
    "title": "The Ramparts of Ice-Full Color",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Full Color",
      "Anime Adaptation",
      "Shoujo"
    ],
    "rating": 4.6,
    "reviews": "1318",
    "isNew": false,
    "isOnly": true,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": true,
    "freeLabel": "10 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012434/103030124340001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "ScrollToons",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 62
  },
  {
    "id": "0303000005",
    "title": "Plus-sized Misadventures in Love!",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Anime Adaptation",
      "Shoujo"
    ],
    "rating": 4.9,
    "reviews": "155",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303000005/103030000050001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 23
  },
  {
    "id": "0303012853",
    "title": "Please Excuse My Younger Brothers",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Anime Adaptation",
      "Shoujo"
    ],
    "rating": 4.5,
    "reviews": "571",
    "isNew": false,
    "isOnly": false,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012853/103030128530001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 26
  },
  {
    "id": "0303009699",
    "title": "Saved By the Ice Cold Prince's Embrace",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Anime Adaptation",
      "Shoujo"
    ],
    "rating": 4.7,
    "reviews": "1333",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303009699/103030096990001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 67
  },
  {
    "id": "0303010191",
    "title": "Hi, I'm a Witch, and My Crush Wants Me to Make a Love Potion",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Shoujo"
    ],
    "rating": 4.9,
    "reviews": "1457",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303010191/103030101910001.jpg",
    "pricePts": 699,
    "priceUsd": 6.99,
    "format": "Volume",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 8
  },
  {
    "id": "0303013917",
    "title": "Meshinuma.",
    "genre": "Food and Drink",
    "tags": [
      "Food and Drink"
    ],
    "rating": 4.9,
    "reviews": "1019",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013917/103030139170001.jpg",
    "pricePts": 699,
    "priceUsd": 6.99,
    "format": "Volume",
    "synopsis": "Comforting dishes, vivid sensory storytelling, and late-night cravings steal every page.",
    "author": "Natsuki Inoue",
    "chaptersCount": 8
  },
  {
    "id": "0303014132",
    "title": "Manly Appetites: Minegishi Loves Otsu",
    "genre": "Boys' Love (BL: M/M)",
    "tags": [
      "Boys' Love (BL: M/M)"
    ],
    "rating": 4.4,
    "reviews": "1044",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014132/103030141320001.jpg",
    "pricePts": 699,
    "priceUsd": 6.99,
    "format": "Volume",
    "synopsis": "Warm chemistry, slow-burn longing, and disarming honesty bring two opposites closer than either ever imagined.",
    "author": "Yuki Hayakawa",
    "chaptersCount": 8
  },
  {
    "id": "0303012998",
    "title": "Two Sides",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo"
    ],
    "rating": 4.6,
    "reviews": "1586",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012998/103030129980001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 41
  },
  {
    "id": "0303014042",
    "title": "See You, Your Imperial Highness, I'll Be Out Enjoying My Life!",
    "genre": "Fantasy",
    "tags": [
      "Fantasy",
      "MP Originals"
    ],
    "rating": 4.4,
    "reviews": "414",
    "isNew": true,
    "isOnly": true,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014042/103030140420001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 60
  },
  {
    "id": "0303014396",
    "title": "My Worst Fate, My Devoted Mate: That Night, I Became Pregnant with My Precious Child",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo"
    ],
    "rating": 4.4,
    "reviews": "1052",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014396/103030143960001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 24
  },
  {
    "id": "0303012008",
    "title": "Don't Worry, I Won't Bite: My Love Life With an Ex-Delinquent",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo"
    ],
    "rating": 4.6,
    "reviews": "176",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012008/103030120080001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 26
  },
  {
    "id": "0303014041",
    "title": "I'll Be Dancing Alone at the Ball, Please Don't Worry About Me: I'm Going to Stop Catering to the Emotionally Abusive Heir of the Duke and Call Off the Engagement",
    "genre": "Fantasy",
    "tags": [
      "Fantasy",
      "MP Originals"
    ],
    "rating": 4.9,
    "reviews": "407",
    "isNew": true,
    "isOnly": true,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "3 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014041/103030140410001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 59
  },
  {
    "id": "0303012836",
    "title": "The Unforgiving Priestess ~Whisked Away and All Are Guilty!~",
    "genre": "Fantasy",
    "tags": [
      "Fantasy"
    ],
    "rating": 4.6,
    "reviews": "452",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012836/103030128360001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 74
  },
  {
    "id": "0303012207",
    "title": "I Was the Palace Locksmith, but I Was Banished After Hiding My Powers: The Sealed Away Demon Lord Is Running Amok, but It's Too Late Since I'm off to Conquer Dungeons With an S-Rank Adventurer",
    "genre": "Action",
    "tags": [
      "Action",
      "MP Originals",
      "Seinen"
    ],
    "rating": 4.7,
    "reviews": "1569",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012207/103030122070001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Explosive battles, relentless grit, and a hero underestimated by the world collide across every chapter.",
    "author": "Kaito Morita",
    "chaptersCount": 30
  },
  {
    "id": "0303012414",
    "title": "I Became a Legend after My 10 Year-Long Last Stand",
    "genre": "Fantasy",
    "tags": [
      "Fantasy"
    ],
    "rating": 4.4,
    "reviews": "1178",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "3 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012414/103030124140001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 42
  },
  {
    "id": "0303008427",
    "title": "I'm Glad They Kicked Me From The Hero's Party... But Why're you following me, Great Saintess?",
    "genre": "Fantasy",
    "tags": [
      "Fantasy"
    ],
    "rating": 4.5,
    "reviews": "1269",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303008427/103030084270001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 55
  },
  {
    "id": "0303008491",
    "title": "I Left my A-Rank Party to Help My Former Students Reach the Dungeon Depths!",
    "genre": "Action",
    "tags": [
      "Action",
      "Seinen"
    ],
    "rating": 4.9,
    "reviews": "1717",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303008491/103030084910001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Explosive battles, relentless grit, and a hero underestimated by the world collide across every chapter.",
    "author": "Kaito Morita",
    "chaptersCount": 54
  },
  {
    "id": "0303009984",
    "title": "Solo Leveling-Full Color",
    "genre": "Fantasy",
    "tags": [
      "Fantasy",
      "Full Color"
    ],
    "rating": 4.4,
    "reviews": "1488",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": true,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303009984/103030099840001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "ScrollToons",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 27
  },
  {
    "id": "0303005556",
    "title": "I Need to Suck Blood Tonight",
    "genre": "Boys' Love (BL: M/M)",
    "tags": [
      "Boys' Love (BL: M/M)",
      "MP Originals"
    ],
    "rating": 4.8,
    "reviews": "332",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303005556/103030055560001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Warm chemistry, slow-burn longing, and disarming honesty bring two opposites closer than either ever imagined.",
    "author": "Yuki Hayakawa",
    "chaptersCount": 54
  },
  {
    "id": "0303009301",
    "title": "The Wolf's Bride",
    "genre": "Boys' Love (BL: M/M)",
    "tags": [
      "Boys' Love (BL: M/M)",
      "MP Originals"
    ],
    "rating": 4.5,
    "reviews": "387",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303009301/103030093010001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Warm chemistry, slow-burn longing, and disarming honesty bring two opposites closer than either ever imagined.",
    "author": "Yuki Hayakawa",
    "chaptersCount": 59
  },
  {
    "id": "0303001281",
    "title": "Seven Days",
    "genre": "Boys' Love (BL: M/M)",
    "tags": [
      "Boys' Love (BL: M/M)"
    ],
    "rating": 4.9,
    "reviews": "247",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303001281/103030012810001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Warm chemistry, slow-burn longing, and disarming honesty bring two opposites closer than either ever imagined.",
    "author": "Yuki Hayakawa",
    "chaptersCount": 39
  },
  {
    "id": "0303003348",
    "title": "Breathless Momentum",
    "genre": "Boys' Love (BL: M/M)",
    "tags": [
      "Boys' Love (BL: M/M)"
    ],
    "rating": 4.4,
    "reviews": "716",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303003348/103030033480001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Warm chemistry, slow-burn longing, and disarming honesty bring two opposites closer than either ever imagined.",
    "author": "Yuki Hayakawa",
    "chaptersCount": 41
  },
  {
    "id": "0303014472",
    "title": "A Love Too Captivating",
    "genre": "Boys' Love (BL: M/M)",
    "tags": [
      "Boys' Love (BL: M/M)"
    ],
    "rating": 4.8,
    "reviews": "1584",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014472/103030144720001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Warm chemistry, slow-burn longing, and disarming honesty bring two opposites closer than either ever imagined.",
    "author": "Yuki Hayakawa",
    "chaptersCount": 35
  },
  {
    "id": "0303001975",
    "title": "Kotonoha",
    "genre": "Yuri (GL: F/F)",
    "tags": [
      "Yuri (GL: F/F)"
    ],
    "rating": 4.7,
    "reviews": "1425",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303001975/103030019750001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Glances linger and boundaries blur in this heartfelt girls' love story filled with wit, tenderness, and charm.",
    "author": "Aoi Sakamoto",
    "chaptersCount": 18
  },
  {
    "id": "0303001565",
    "title": "AYAKA is in LOVE with HIROKO!",
    "genre": "Yuri (GL: F/F)",
    "tags": [
      "Yuri (GL: F/F)",
      "MP Originals"
    ],
    "rating": 4.5,
    "reviews": "395",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303001565/103030015650001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Glances linger and boundaries blur in this heartfelt girls' love story filled with wit, tenderness, and charm.",
    "author": "Aoi Sakamoto",
    "chaptersCount": 63
  },
  {
    "id": "0303010855",
    "title": "The Guy She Was Interested In Wasn't a Guy at All",
    "genre": "Yuri (GL: F/F)",
    "tags": [
      "Yuri (GL: F/F)"
    ],
    "rating": 4.7,
    "reviews": "585",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303010855/103030108550001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Glances linger and boundaries blur in this heartfelt girls' love story filled with wit, tenderness, and charm.",
    "author": "Aoi Sakamoto",
    "chaptersCount": 28
  },
  {
    "id": "0303008994",
    "title": "She Is Also Cute Today-Full Color",
    "genre": "Yuri (GL: F/F)",
    "tags": [
      "Yuri (GL: F/F)",
      "Full Color"
    ],
    "rating": 4.8,
    "reviews": "1558",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": true,
    "freeLabel": "3 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303008994/103030089940001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "ScrollToons",
    "synopsis": "Glances linger and boundaries blur in this heartfelt girls' love story filled with wit, tenderness, and charm.",
    "author": "Aoi Sakamoto",
    "chaptersCount": 37
  },
  {
    "id": "0303007708",
    "title": "Mr. Right Turned Out To Be A Younger Woman!?",
    "genre": "Yuri (GL: F/F)",
    "tags": [
      "Yuri (GL: F/F)"
    ],
    "rating": 4.4,
    "reviews": "1396",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303007708/103030077080001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Glances linger and boundaries blur in this heartfelt girls' love story filled with wit, tenderness, and charm.",
    "author": "Aoi Sakamoto",
    "chaptersCount": 76
  },
  {
    "id": "0303009913",
    "title": "The Temp Worker And The Career Woman",
    "genre": "Yuri (GL: F/F)",
    "tags": [
      "Yuri (GL: F/F)"
    ],
    "rating": 4.5,
    "reviews": "991",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303009913/103030099130001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Glances linger and boundaries blur in this heartfelt girls' love story filled with wit, tenderness, and charm.",
    "author": "Aoi Sakamoto",
    "chaptersCount": 21
  },
  {
    "id": "0303014056",
    "title": "What a Fine Day for a Wedding! Congratulations on Your Paper Marriage",
    "genre": "Fantasy",
    "tags": [
      "Fantasy",
      "MP Originals"
    ],
    "rating": 4.6,
    "reviews": "512",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014056/103030140560001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 74
  },
  {
    "id": "0303013741",
    "title": "A Wife's Vengeance: Bewitching Ink",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo"
    ],
    "rating": 4.7,
    "reviews": "1627",
    "isNew": true,
    "isOnly": true,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013741/103030137410001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 44
  },
  {
    "id": "0303011591",
    "title": "I Wish You'd Only Look At Me",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Shoujo"
    ],
    "rating": 4.7,
    "reviews": "577",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303011591/103030115910001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 24
  },
  {
    "id": "0303013141",
    "title": "Dressing: Dr. Maria Morino, Cosmetic Surgeon",
    "genre": "Drama",
    "tags": [
      "Drama",
      "MP Originals",
      "Josei"
    ],
    "rating": 4.7,
    "reviews": "1107",
    "isNew": true,
    "isOnly": true,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "3 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013141/103030131410001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "Chapter",
    "synopsis": "Sharp emotions, hidden pasts, and unforgettable turning points unfold in a gripping drama readers cannot put down.",
    "author": "Renji Watanabe",
    "chaptersCount": 29
  },
  {
    "id": "0303012949",
    "title": "The Man in the Box",
    "genre": "Horror",
    "tags": [
      "Horror",
      "MP Originals"
    ],
    "rating": 4.5,
    "reviews": "1243",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012949/103030129490001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Creeping dread hides behind ordinary doors—once you notice what is wrong, there is no turning back.",
    "author": "Haruki Sato",
    "chaptersCount": 57
  },
  {
    "id": "0303011349",
    "title": "The Summer Hikaru Died",
    "genre": "Horror",
    "tags": [
      "Horror"
    ],
    "rating": 4.5,
    "reviews": "723",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "5 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303011349/103030113490001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Creeping dread hides behind ordinary doors—once you notice what is wrong, there is no turning back.",
    "author": "Haruki Sato",
    "chaptersCount": 42
  },
  {
    "id": "0303013029",
    "title": "Revenge Househusband: An Ex-Assassin Brings Justice to Society's Scum",
    "genre": "Drama",
    "tags": [
      "Drama",
      "MP Originals",
      "Josei"
    ],
    "rating": 4.9,
    "reviews": "323",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303013029/103030130290001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Sharp emotions, hidden pasts, and unforgettable turning points unfold in a gripping drama readers cannot put down.",
    "author": "Renji Watanabe",
    "chaptersCount": 47
  },
  {
    "id": "0303012610",
    "title": "Chronicle of a Certain Unsolved Case",
    "genre": "Drama",
    "tags": [
      "Drama",
      "MP Originals",
      "Josei"
    ],
    "rating": 4.8,
    "reviews": "710",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012610/103030126100001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Sharp emotions, hidden pasts, and unforgettable turning points unfold in a gripping drama readers cannot put down.",
    "author": "Renji Watanabe",
    "chaptersCount": 43
  },
  {
    "id": "0303007100",
    "title": "Be Very Afraid of Kanako Inuki!",
    "genre": "Horror",
    "tags": [
      "Horror"
    ],
    "rating": 4.8,
    "reviews": "820",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303007100/103030071000001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Creeping dread hides behind ordinary doors—once you notice what is wrong, there is no turning back.",
    "author": "Haruki Sato",
    "chaptersCount": 53
  },
  {
    "id": "0303014332",
    "title": "The Strange House",
    "genre": "Horror",
    "tags": [
      "Horror"
    ],
    "rating": 4.6,
    "reviews": "604",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014332/103030143320001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Creeping dread hides behind ordinary doors—once you notice what is wrong, there is no turning back.",
    "author": "Haruki Sato",
    "chaptersCount": 25
  },
  {
    "id": "0404000048",
    "title": "My Happy Marriage",
    "genre": "Light Novels",
    "tags": [
      "Light Novels"
    ],
    "rating": 4.4,
    "reviews": "456",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0404000048/104040000480001.jpg",
    "pricePts": 799,
    "priceUsd": 7.99,
    "format": "Novel",
    "synopsis": "Step into an expansive, officially translated light novel world packed with rich character arcs and dazzling illustrations.",
    "author": "Mio Kuroda",
    "chaptersCount": 5
  },
  {
    "id": "0404000218",
    "title": "The Abandoned Villainess Became a Zombie",
    "genre": "Light Novels",
    "tags": [
      "Light Novels"
    ],
    "rating": 4.6,
    "reviews": "1646",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0404000218/104040002180001.jpg",
    "pricePts": 799,
    "priceUsd": 7.99,
    "format": "Novel",
    "synopsis": "Step into an expansive, officially translated light novel world packed with rich character arcs and dazzling illustrations.",
    "author": "Mio Kuroda",
    "chaptersCount": 5
  },
  {
    "id": "0404000143",
    "title": "The Irregular at Magic High School",
    "genre": "Light Novels",
    "tags": [
      "Light Novels"
    ],
    "rating": 4.9,
    "reviews": "1121",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0404000143/104040001430001.jpg",
    "pricePts": 799,
    "priceUsd": 7.99,
    "format": "Novel",
    "synopsis": "Step into an expansive, officially translated light novel world packed with rich character arcs and dazzling illustrations.",
    "author": "Mio Kuroda",
    "chaptersCount": 5
  },
  {
    "id": "0404000112",
    "title": "So I'm a Spider, So What?",
    "genre": "Light Novels",
    "tags": [
      "Light Novels"
    ],
    "rating": 4.8,
    "reviews": "904",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0404000112/104040001120001.jpg",
    "pricePts": 799,
    "priceUsd": 7.99,
    "format": "Novel",
    "synopsis": "Step into an expansive, officially translated light novel world packed with rich character arcs and dazzling illustrations.",
    "author": "Mio Kuroda",
    "chaptersCount": 5
  },
  {
    "id": "0404000224",
    "title": "Heroine? Saint? No, I'm an All-Works Maid (And Proud of It)!",
    "genre": "Light Novels",
    "tags": [
      "Light Novels"
    ],
    "rating": 4.6,
    "reviews": "1688",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0404000224/104040002240001.jpg",
    "pricePts": 799,
    "priceUsd": 7.99,
    "format": "Novel",
    "synopsis": "Step into an expansive, officially translated light novel world packed with rich character arcs and dazzling illustrations.",
    "author": "Mio Kuroda",
    "chaptersCount": 5
  },
  {
    "id": "0404000001",
    "title": "The Rising of the Shield Hero",
    "genre": "Light Novels",
    "tags": [
      "Light Novels"
    ],
    "rating": 4.5,
    "reviews": "127",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Free Preview",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0404000001/104040000010001.jpg",
    "pricePts": 799,
    "priceUsd": 7.99,
    "format": "Novel",
    "synopsis": "Step into an expansive, officially translated light novel world packed with rich character arcs and dazzling illustrations.",
    "author": "Mio Kuroda",
    "chaptersCount": 5
  },
  {
    "id": "0303014438",
    "title": "The Tyrant Knight: Tough, Arrogant, and Sometimes Sweet-Full Color",
    "genre": "Fantasy",
    "tags": [
      "Fantasy",
      "MP Originals",
      "Full Color"
    ],
    "rating": 4.4,
    "reviews": "1346",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": true,
    "freeLabel": "3 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303014438/103030144380001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "ScrollToons",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 66
  },
  {
    "id": "0303010458",
    "title": "The Heat of the Reincarnated Villainess-Full Color",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Full Color",
      "Shoujo"
    ],
    "rating": 4.6,
    "reviews": "1486",
    "isNew": false,
    "isOnly": false,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": true,
    "freeLabel": "29 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303010458/103030104580001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "ScrollToons",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 21
  },
  {
    "id": "0303009249",
    "title": "I Was Adored by the Monster Marquess-Full Color",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Full Color",
      "Shoujo"
    ],
    "rating": 4.7,
    "reviews": "1863",
    "isNew": true,
    "isOnly": true,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": true,
    "freeLabel": "3 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303009249/103030092490001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "ScrollToons",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 72
  },
  {
    "id": "0303008363",
    "title": "The Maid and Her Favorite King of Darkness-Full Color",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Full Color",
      "Shoujo"
    ],
    "rating": 4.7,
    "reviews": "821",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": false,
    "isFullColor": true,
    "freeLabel": "4 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303008363/103030083630001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "ScrollToons",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 56
  },
  {
    "id": "0303012058",
    "title": "The Reincarnated Lady Falls For the Cunning Knight",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Isekai",
      "Shoujo"
    ],
    "rating": 4.8,
    "reviews": "526",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012058/103030120580001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 76
  },
  {
    "id": "0303011583",
    "title": "The Duke Who Hasn't Even Spoken My Name Until Today Is Now Showering Me With Love?",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Isekai",
      "Shoujo"
    ],
    "rating": 4.5,
    "reviews": "521",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303011583/103030115830001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 81
  },
  {
    "id": "0303010897",
    "title": "THE HEALER CONSORT",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Isekai",
      "Shoujo"
    ],
    "rating": 4.7,
    "reviews": "879",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "8 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303010897/103030108970001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 70
  },
  {
    "id": "0303012117",
    "title": "The Icewolf Chancellor's Cast Away Conjuror and the Flames of his Devotion",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Reijo",
      "Shoujo"
    ],
    "rating": 4.7,
    "reviews": "939",
    "isNew": false,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012117/103030121170001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 70
  },
  {
    "id": "0303009988",
    "title": "Bride of the Barrier Master",
    "genre": "Romance",
    "tags": [
      "Romance",
      "Reijo",
      "Shoujo"
    ],
    "rating": 4.8,
    "reviews": "1516",
    "isNew": true,
    "isOnly": false,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": false,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303009988/103030099880001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 31
  },
  {
    "id": "0303011346",
    "title": "Revenge Marriage: I Went Back in Time to Get Revenge on My Cheating Husband",
    "genre": "Drama",
    "tags": [
      "Drama",
      "MP Originals",
      "Complete",
      "Josei"
    ],
    "rating": 4.8,
    "reviews": "702",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": true,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303011346/103030113460001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "Sharp emotions, hidden pasts, and unforgettable turning points unfold in a gripping drama readers cannot put down.",
    "author": "Renji Watanabe",
    "chaptersCount": 39
  },
  {
    "id": "0303012568",
    "title": "The Sacrificed Bride Is Adored by the Ruthless Fox God",
    "genre": "Fantasy",
    "tags": [
      "Fantasy",
      "MP Originals",
      "Complete"
    ],
    "rating": 4.8,
    "reviews": "416",
    "isNew": true,
    "isOnly": true,
    "isSale": true,
    "isPremium": false,
    "isMature": false,
    "isComplete": true,
    "isFullColor": false,
    "freeLabel": "3 CH Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303012568/103030125680001.jpg",
    "pricePts": 99,
    "priceUsd": 0.99,
    "format": "Chapter",
    "synopsis": "Betrayed by fate and cast into high-stakes court intrigue, one resolute protagonist rewrites their destiny with wit, magic, and unlikely allies.",
    "author": "Sora Takahashi",
    "chaptersCount": 66
  },
  {
    "id": "0303000212",
    "title": "Let Me See Your World",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Complete",
      "Shoujo"
    ],
    "rating": 4.6,
    "reviews": "1604",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": true,
    "isMature": false,
    "isComplete": true,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303000212/103030002120001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 35
  },
  {
    "id": "0303008370",
    "title": "I Don't Need This Ring Anymore: Is He Even Worth Forgiving?",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Complete",
      "Shoujo"
    ],
    "rating": 4.8,
    "reviews": "870",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": true,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303008370/103030083700001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 63
  },
  {
    "id": "0303010907",
    "title": "The Dragon's Betrothed: Until the Offering Finds Happiness",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Complete",
      "Shoujo"
    ],
    "rating": 4.5,
    "reviews": "949",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": true,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303010907/103030109070001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 80
  },
  {
    "id": "0303010908",
    "title": "The Marred Lady Is Oblivious to His Excellency's Love!",
    "genre": "Romance",
    "tags": [
      "Romance",
      "MP Originals",
      "Complete",
      "Shoujo"
    ],
    "rating": 4.6,
    "reviews": "956",
    "isNew": false,
    "isOnly": true,
    "isSale": false,
    "isPremium": false,
    "isMature": false,
    "isComplete": true,
    "isFullColor": false,
    "freeLabel": "Read for Free",
    "releaseDate": "",
    "thumb": "https://c.mangaplaza.com/thumbnail/0303010908/103030109080001.jpg",
    "pricePts": 149,
    "priceUsd": 1.49,
    "format": "Chapter",
    "synopsis": "An unexpected encounter turns a guarded heart upside down as secrets, ambition, and tender affection collide in this officially localized hit.",
    "author": "Hana Fujimoto",
    "chaptersCount": 81
  }
];

export const SECTIONS: Record<string, string[]> = {
  "trending": [
    "0303014393",
    "0303012901",
    "0303014536",
    "0303013019",
    "0303009353",
    "0303010890"
  ],
  "free": [
    "0303011171",
    "0303012632",
    "0303000301",
    "0303012567",
    "0303013028",
    "0303012646"
  ],
  "hottest": [
    "0303012007",
    "0303012431",
    "0303012338",
    "0303013115",
    "0303011171",
    "0303012912"
  ],
  "newReleases": [
    "0303014455",
    "0303012121",
    "0303014076",
    "0303008433",
    "0303008471",
    "0303008444"
  ],
  "premiumBest": [
    "0303009353",
    "0303010427",
    "0303004886",
    "0303011113",
    "0303012173",
    "0303000301"
  ],
  "premiumBinge": [
    "0303012312",
    "0303012830",
    "0303012364",
    "0303012764",
    "0303011976",
    "0303010454"
  ],
  "vizSale": [
    "0303013440",
    "0303013468",
    "0303013478",
    "0303013187",
    "0303013220",
    "0303013370"
  ],
  "onlyMP": [
    "0303014523",
    "0303014539",
    "0303014442",
    "0303012912",
    "0303012431",
    "0303013115"
  ],
  "anime": [
    "0303010890",
    "0303012434",
    "0303014455",
    "0303000005",
    "0303012853",
    "0303009699"
  ],
  "volumes": [
    "0303010191",
    "0303012853",
    "0303013440",
    "0303013468",
    "0303013917",
    "0303014132"
  ],
  "romance": [
    "0303014393",
    "0303014536",
    "0303012901",
    "0303009353",
    "0303010890",
    "0303012998"
  ],
  "mpOriginals": [
    "0303014393",
    "0303014042",
    "0303014396",
    "0303012567",
    "0303012008",
    "0303014041"
  ],
  "action": [
    "0303012836",
    "0303012207",
    "0303012414",
    "0303008427",
    "0303008491",
    "0303009984"
  ],
  "bl": [
    "0303005556",
    "0303009301",
    "0303001281",
    "0303014132",
    "0303003348",
    "0303014472"
  ],
  "yuri": [
    "0303001975",
    "0303001565",
    "0303010855",
    "0303008994",
    "0303007708",
    "0303009913"
  ],
  "fantasy": [
    "0303014536",
    "0303012901",
    "0303009353",
    "0303010890",
    "0303014042",
    "0303014056"
  ],
  "drama": [
    "0303014393",
    "0303014396",
    "0303013741",
    "0303011591",
    "0303013141",
    "0303014539"
  ],
  "horror": [
    "0303012949",
    "0303011349",
    "0303013029",
    "0303012610",
    "0303007100",
    "0303014332"
  ],
  "lightNovels": [
    "0404000048",
    "0404000218",
    "0404000143",
    "0404000112",
    "0404000224",
    "0404000001"
  ],
  "fullColor": [
    "0303012434",
    "0303000301",
    "0303014438",
    "0303010458",
    "0303009249",
    "0303008363"
  ],
  "isekai": [
    "0303009353",
    "0303014455",
    "0303012058",
    "0303011583",
    "0303012830",
    "0303010897"
  ],
  "reijo": [
    "0303009353",
    "0303010890",
    "0303012117",
    "0303011171",
    "0303012632",
    "0303009988"
  ],
  "completeMP": [
    "0303011346",
    "0303012568",
    "0303000212",
    "0303008370",
    "0303010907",
    "0303010908"
  ]
};

export const STAFF_PICK_ID = '0303014536';

export const TITLE_BY_ID: Record<string, MangaTitle> = Object.fromEntries(
  CATALOG.map((item) => [item.id, item])
);

export function getTitlesByIds(ids: string[]): MangaTitle[] {
  return ids.map((id) => TITLE_BY_ID[id]).filter((item): item is MangaTitle => Boolean(item));
}
