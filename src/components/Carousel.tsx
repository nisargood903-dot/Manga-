import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { BannerItem } from '../types';
import { BannerArtwork } from './BannerArtwork';

interface HeroCarouselProps {
  banners: BannerItem[];
  onBannerClick: (banner: BannerItem) => void;
}

export function HeroCarousel({ banners, onBannerClick }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || banners.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [paused, banners.length]);

  const go = (delta: number) => {
    setIndex((prev) => (prev + delta + banners.length) % banners.length);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-md">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {banners.map((banner) => (
            <div key={banner.id} className="w-full shrink-0">
              <BannerArtwork banner={banner} onClick={() => onBannerClick(banner)} variant="hero" />
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous banner"
        className="absolute left-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1F1F1F] shadow hover:bg-white sm:left-3 sm:h-9 sm:w-9"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next banner"
        className="absolute right-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1F1F1F] shadow hover:bg-white sm:right-3 sm:h-9 sm:w-9"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="mt-2.5 flex items-center justify-center gap-1.5">
        {banners.map((b, i) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show banner ${i + 1}: ${b.title}`}
            className={`h-2 rounded-full transition-all ${
              i === index ? 'w-5 bg-[#FF9204]' : 'w-2 bg-[#D4D4D4] hover:bg-[#A3A3A3]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

interface HorizontalSliderProps {
  children: React.ReactNode;
  ariaLabel: string;
}

export function HorizontalSlider({ children, ariaLabel }: HorizontalSliderProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(240, el.clientWidth * 0.72), behavior: 'smooth' });
  };

  return (
    <div className="relative" aria-label={ariaLabel}>
      <button
        type="button"
        onClick={() => scrollBy(-1)}
        aria-label={`Scroll ${ariaLabel} left`}
        className="absolute -left-2 top-[40%] z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E5E5] bg-white/95 text-[#1F1F1F] shadow hover:bg-[#FF9204] hover:text-white sm:flex"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <div
        ref={scrollerRef}
        className="no-scrollbar flex gap-3 overflow-x-auto pb-2 scroll-smooth snap-x"
      >
        {children}
      </div>
      <button
        type="button"
        onClick={() => scrollBy(1)}
        aria-label={`Scroll ${ariaLabel} right`}
        className="absolute -right-2 top-[40%] z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E5E5] bg-white/95 text-[#1F1F1F] shadow hover:bg-[#FF9204] hover:text-white sm:flex"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
