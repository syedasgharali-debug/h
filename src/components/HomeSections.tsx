import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Candle, formatINR } from '../data/candles';
import { CollectionSlug, ManagedCandle } from '../data/storeState';
import { CandleArtwork } from './CandleArtwork';
import { ProductCard } from './ProductCard';
import {
  FestiveSectionDivider,
  FestiveStarIcon,
  HolidayCornerAccent,
  PineSprigIcon,
} from './FestiveMotifs';

const GIFTING_BANNER_IMAGE =
  '/src/assets/images/banner_newyear_offer_1797296159672.jpg';

/* ============================================================================
 * 1. UNIFIED SINGLE-BACKGROUND CHRISTMAS & NEW YEAR HERO CAROUSEL
 * Single full-bleed holiday backdrop · Left editorial copy · Right framed product
 * Fits cleanly above the fold on both mobile and desktop with Prev/Next arrows
 * ========================================================================== */

interface EditorialHeroProps {
  candles: ManagedCandle[];
  onShopNow: () => void;
  onSelectCandle: (candle: Candle) => void;
}

interface HeroSlideConfig {
  id: string;
  seasonTag: string;
  offerTag: string;
  backgroundImage: string;
  backgroundAlt: string;
  summary: string;
}

const HERO_SLIDE_CONFIG: readonly HeroSlideConfig[] = [
  {
    id: 'glorya-05',
    seasonTag: 'Christmas Eve Edition',
    offerTag: 'Flat 30% OFF',
    backgroundImage:
      '/src/assets/images/hero_christmas_evergreen_1797296155902.jpg',
    backgroundAlt:
      'Festive frosted evergreen pine boughs with warm golden Christmas lights and deep emerald velvet ambiance',
    summary:
      'Snow-white textured ceramic vessel crowned with sculpted miniature Christmas trees, golden detailing, and a crackling wooden wick.',
  },
  {
    id: 'glorya-06',
    seasonTag: 'New Year 2026 Edition',
    offerTag: 'Flat 30% OFF',
    backgroundImage:
      '/src/assets/images/hero_newyear_midnight_1797296158031.jpg',
    backgroundAlt:
      'Champagne gold New Year celebration bokeh with delicate brass starburst accents over deep emerald tones',
    summary:
      'Hand-molded pink lotus blossoms and gold-veined lily pads suspended in translucent teal gel wax inside a reusable brushed-gold bowl.',
  },
  {
    id: 'glorya-07',
    seasonTag: 'Holiday Banquet Edit',
    offerTag: 'Flat 30% OFF',
    backgroundImage:
      '/src/assets/images/hero_festive_spice_1797296157024.jpg',
    backgroundAlt:
      'Warm festive holiday tablescape with golden candlelight, cedarwood twigs, cinnamon sticks, and dried citrus slices',
    summary:
      'Five hand-sculpted festive mithai delicacies gilded with silver leaf and rose petals on a reusable scalloped brushed-gold tray.',
  },
  {
    id: 'glorya-01',
    seasonTag: 'Christmas & New Year Gifting',
    offerTag: 'Flat 30% OFF',
    backgroundImage:
      '/src/assets/images/hero_winter_gifting_1797296157739.jpg',
    backgroundAlt:
      'Luxury holiday gift boxes tied with emerald satin ribbons, frosted pinecones, and soft winter snowfall glow',
    summary:
      'Four hand-poured pastel mini bubble candles presented in a clear ribboned keepsake box — ready for Christmas and New Year gifting.',
  },
] as const;

export function EditorialHero({
  candles,
  onShopNow,
  onSelectCandle,
}: EditorialHeroProps) {
  const configuredSlides = HERO_SLIDE_CONFIG.map((cfg) => {
    const candle = candles.find((c) => c.id === cfg.id);
    if (!candle) return null;
    return {
      id: candle.id,
      seasonTag: cfg.seasonTag,
      offerTag: cfg.offerTag,
      backgroundImage: cfg.backgroundImage,
      backgroundAlt: cfg.backgroundAlt,
      summary: candle.shortSummary || cfg.summary,
      candle,
    };
  }).filter((s): s is NonNullable<typeof s> => s !== null);

  // Fallback safely if an admin removed the curated holiday candles
  const slides =
    configuredSlides.length > 0
      ? configuredSlides
      : candles.slice(0, 4).map((candle, idx) => {
          const fallbackCfg = HERO_SLIDE_CONFIG[idx % HERO_SLIDE_CONFIG.length];
          return {
            id: candle.id,
            seasonTag: fallbackCfg.seasonTag,
            offerTag: fallbackCfg.offerTag,
            backgroundImage: fallbackCfg.backgroundImage,
            backgroundAlt: fallbackCfg.backgroundAlt,
            summary: candle.shortSummary || candle.tagline,
            candle,
          };
        });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slideCount = slides.length;
  const safeIndex = slideCount > 0 ? activeIndex % slideCount : 0;

  useEffect(() => {
    if (activeIndex >= slideCount && slideCount > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, slideCount]);

  const goNext = () => {
    if (slideCount <= 1) return;
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  const goPrev = () => {
    if (slideCount <= 1) return;
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const activeSlide = slides[safeIndex];
  if (!activeSlide) return null;

  const activeCandle = activeSlide.candle;
  const originalPrice = activeCandle.originalPrice;
  const hasSale =
    typeof originalPrice === 'number' && originalPrice > activeCandle.price;
  const discountPct =
    hasSale && originalPrice
      ? Math.round(((originalPrice - activeCandle.price) / originalPrice) * 100)
      : 30;

  const primaryWeight = activeCandle.specs.netWeight.split('/')[0].trim();
  const formattedSlideIndex = String(safeIndex + 1).padStart(2, '0');
  const formattedSlideTotal = String(slideCount).padStart(2, '0');

  return (
    <>
      <section
        aria-roledescription="carousel"
        aria-label="GLORYA Christmas and New Year 2026 Featured Showcase"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
          setIsPaused(true);
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current !== null) {
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const deltaX = endX - touchStartX.current;
            if (Math.abs(deltaX) > 40) {
              if (deltaX < 0) goNext();
              else goPrev();
            }
            touchStartX.current = null;
          }
          setIsPaused(false);
        }}
        className="relative w-full h-[calc(100dvh-102px)] sm:h-[calc(100dvh-108px)] min-h-[540px] max-h-[820px] bg-[#064E3B] text-[#FFFFFF] border-b border-[#171717] overflow-hidden"
      >
        {/* UNIFIED SINGLE FULL-BLEED CHRISTMAS & NEW YEAR GRAPHIC BACKDROP */}
        <div className="absolute inset-0" aria-hidden="true">
          {slides.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.backgroundImage}
              alt={slide.backgroundAlt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-out ${
                idx === safeIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          {/* Measured directional scrim: unified atmosphere + crisp WCAG AA+ legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#064E3B]/78 via-[#064E3B]/64 to-[#171717]/90 md:bg-gradient-to-r md:from-[#064E3B]/92 md:via-[#064E3B]/66 md:to-[#171717]/38" />
        </div>

        {/* DESKTOP LEFT & RIGHT CAROUSEL ARROWS */}
        {slideCount > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous festive candle slide"
              className="hidden md:flex absolute left-3 xl:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-[#064E3B]/85 border border-[#D8C3A5] text-[#FFFFFF] items-center justify-center cursor-pointer hover:bg-[#D8C3A5] hover:text-[#171717] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8C3A5]"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next festive candle slide"
              className="hidden md:flex absolute right-3 xl:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-[#064E3B]/85 border border-[#D8C3A5] text-[#FFFFFF] items-center justify-center cursor-pointer hover:bg-[#D8C3A5] hover:text-[#171717] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8C3A5]"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </>
        )}

        {/* FOREGROUND STAGE OVER UNIFIED BACKDROP */}
        <div className="relative z-10 max-w-[1360px] mx-auto h-full px-4 sm:px-8 md:px-16 xl:px-20 py-3 sm:py-5 lg:py-7 flex flex-col justify-between">
          {/* Top Holiday Meta Strip */}
          <div className="flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <FestiveStarIcon className="w-3 h-3 text-[#D8C3A5] shrink-0" />
              <p className="font-sans text-[10px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#D8C3A5] truncate">
                {activeSlide.seasonTag} · {activeSlide.offerTag}
              </p>
            </div>
            <span className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#FFFFFF] tabular-nums shrink-0">
              <span className="text-[#D8C3A5]">{formattedSlideIndex}</span>
              <span className="mx-1 text-[#FFFFFF]/60">/</span>
              <span>{formattedSlideTotal}</span>
            </span>
          </div>

          {/* MAIN HERO CONTENT: Text Left (md:col-span-7) · Product Right (md:col-span-5) */}
          <div className="flex-1 min-h-0 flex flex-col justify-center md:grid md:grid-cols-12 md:items-center gap-3 sm:gap-5 lg:gap-10 py-1.5 sm:py-3">
            {/* RIGHT ON DESKTOP / TOP COMPACT FRAME ON MOBILE: Product Showcase in Front of Holiday Background */}
            <div className="md:order-2 md:col-span-5 flex items-center justify-center min-h-0 relative">
              {/* Mobile Quick Prev / Next Arrows flanking product frame */}
              {slideCount > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous festive candle slide"
                    className="md:hidden absolute left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-[#064E3B]/90 border border-[#D8C3A5] text-[#FFFFFF] flex items-center justify-center cursor-pointer active:bg-[#D8C3A5] active:text-[#171717] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next festive candle slide"
                    className="md:hidden absolute right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-[#064E3B]/90 border border-[#D8C3A5] text-[#FFFFFF] flex items-center justify-center cursor-pointer active:bg-[#D8C3A5] active:text-[#171717] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => onSelectCandle(activeCandle)}
                aria-label={`View ${activeCandle.name} product details`}
                className="group relative w-[186px] sm:w-[235px] md:w-full md:max-w-[380px] lg:max-w-[430px] bg-[#FFFFFF]/95 p-1.5 sm:p-2.5 border border-[#D8C3A5] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8C3A5] transition-transform duration-300 ease-out hover:-translate-y-0.5"
              >
                <HolidayCornerAccent position="tl" className="text-[#064E3B]/65 z-10" />
                <HolidayCornerAccent position="tr" className="text-[#064E3B]/65 z-10" />
                <HolidayCornerAccent position="bl" className="text-[#064E3B]/65 z-10" />
                <HolidayCornerAccent position="br" className="text-[#064E3B]/65 z-10" />

                <div className="relative aspect-[4/3] md:aspect-[4/4] w-full bg-[#F8F5F0] overflow-hidden border border-[#171717]/15">
                  {activeCandle.image ? (
                    <img
                      src={activeCandle.image}
                      alt={`${activeCandle.name} — GLORYA Christmas & New Year handcrafted candle`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-3">
                      <CandleArtwork candle={activeCandle} fit="contain" />
                    </div>
                  )}
                </div>

                {/* Compact Caption Bar Inside Product Frame */}
                <div className="pt-1.5 sm:pt-2 px-1 flex items-center justify-between gap-2 text-[#171717]">
                  <span className="inline-flex items-center gap-1 font-sans text-[9px] sm:text-[10px] font-semibold tracking-[0.12em] uppercase text-[#064E3B] truncate">
                    <PineSprigIcon className="w-3.5 h-2.5 shrink-0 hidden sm:inline" />
                    <span className="truncate">{activeCandle.collection}</span>
                  </span>
                  <span className="font-sans text-[9px] sm:text-[10px] font-semibold tracking-[0.1em] uppercase text-[#171717] tabular-nums shrink-0">
                    {discountPct}% OFF
                  </span>
                </div>
              </button>
            </div>

            {/* LEFT ON DESKTOP / BOTTOM ON MOBILE: Editorial Copy, Offer Specs & Actions */}
            <div className="md:order-1 md:col-span-7 flex flex-col justify-center min-w-0 text-left">
              <div className="hidden sm:flex items-center gap-2 text-[#D8C3A5] mb-2">
                <PineSprigIcon className="w-5 h-3 -scale-x-100" />
                <span className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase">
                  Christmas &amp; New Year 2026 Collection
                </span>
                <PineSprigIcon className="w-5 h-3" />
              </div>

              <h1
                className="font-serif font-semibold text-[24px] sm:text-4xl lg:text-[50px] xl:text-[56px] leading-[1.06] tracking-tight text-[#FFFFFF] line-clamp-2"
                style={{ textWrap: 'balance' }}
              >
                {activeCandle.name}
              </h1>

              <p className="mt-1.5 sm:mt-3 font-sans text-xs sm:text-sm lg:text-[15px] leading-[1.5] sm:leading-[1.65] text-[#FFFFFF]/90 line-clamp-2 max-w-xl">
                {activeSlide.summary}
              </p>

              {/* Festive Price & Craft Specs Bar */}
              <div className="mt-2.5 sm:mt-5 grid grid-cols-12 border border-[#D8C3A5]/55 bg-[#171717]/65 backdrop-blur-xs max-w-xl">
                <div className="col-span-7 sm:col-span-5 px-3 py-2 sm:px-4 sm:py-3 border-r border-[#D8C3A5]/40 flex flex-col justify-center">
                  <span className="font-sans text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] uppercase text-[#D8C3A5]">
                    Holiday Offer · {discountPct}% OFF
                  </span>
                  <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
                    <span className="font-sans text-base sm:text-xl font-semibold text-[#FFFFFF]">
                      {formatINR(activeCandle.price)}
                    </span>
                    {hasSale && originalPrice && (
                      <span className="font-sans text-xs text-[#D8C3A5]/75 line-through">
                        {formatINR(originalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-span-5 sm:col-span-4 px-3 py-2 sm:px-4 sm:py-3 sm:border-r sm:border-[#D8C3A5]/40 flex flex-col justify-center min-w-0">
                  <span className="font-sans text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] uppercase text-[#D8C3A5]">
                    Burn Time
                  </span>
                  <span className="mt-0.5 font-sans text-xs sm:text-sm font-semibold text-[#FFFFFF] tabular-nums truncate">
                    {activeCandle.specs.burnTime}
                  </span>
                </div>

                <div className="hidden sm:flex sm:col-span-3 px-4 py-3 flex-col justify-center min-w-0">
                  <span className="font-sans text-[10px] font-semibold tracking-[0.14em] uppercase text-[#D8C3A5]">
                    Net Weight
                  </span>
                  <span className="mt-0.5 font-sans text-sm font-semibold text-[#FFFFFF] tabular-nums truncate">
                    {primaryWeight}
                  </span>
                </div>
              </div>

              {/* Dual Action Buttons */}
              <div className="mt-3 sm:mt-6 flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => onSelectCandle(activeCandle)}
                  className="flex-1 sm:flex-none min-h-[42px] sm:min-h-[48px] px-4 sm:px-7 bg-[#D8C3A5] border border-[#D8C3A5] text-[#171717] font-sans text-[11px] sm:text-xs font-semibold tracking-[0.13em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#FFFFFF] hover:border-[#FFFFFF] transition-colors whitespace-nowrap"
                >
                  <span>Shop This Piece</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onShopNow}
                  className="flex-1 sm:flex-none min-h-[42px] sm:min-h-[48px] px-4 sm:px-6 bg-[#171717]/40 border border-[#FFFFFF]/80 text-[#FFFFFF] font-sans text-[11px] sm:text-xs font-semibold tracking-[0.13em] uppercase inline-flex items-center justify-center cursor-pointer hover:bg-[#FFFFFF] hover:text-[#171717] transition-colors whitespace-nowrap"
                >
                  Shop All ({candles.length})
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Progress Indicator Bar & Slide Selectors */}
          <div className="shrink-0 pt-2 border-t border-[#D8C3A5]/30 flex flex-col gap-1.5">
            <div className="hidden sm:flex items-center justify-between text-[11px] font-sans tracking-[0.12em] uppercase text-[#D8C3A5]">
              <span>Complimentary Holiday Gift Box &amp; Handwritten Note</span>
              <span className="tabular-nums text-[#FFFFFF]/85">
                {candles.length} Handcrafted Creations · Flat 30% OFF
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Choose Christmas and New Year featured slide"
              className="grid gap-1.5 sm:gap-2"
              style={{ gridTemplateColumns: `repeat(${slideCount}, minmax(0, 1fr))` }}
            >
              {slides.map((slide, idx) => {
                const isCurrent = idx === safeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Slide ${idx + 1}: ${slide.candle.name}`}
                    onClick={() => setActiveIndex(idx)}
                    className="py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D8C3A5]"
                  >
                    <span
                      className={`block w-full h-1.5 transition-colors ${
                        isCurrent
                          ? 'bg-[#D8C3A5]'
                          : 'bg-[#FFFFFF]/30 hover:bg-[#FFFFFF]/65'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH CHRISTMAS & NEW YEAR 30% OFF HOLIDAY RIBBON */}
      <div
        aria-label="Christmas and New Year Sale Highlights"
        className="bg-[#064E3B] text-[#FFFFFF] border-b border-[#171717]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-center">
          <span className="inline-flex items-center gap-2 font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D8C3A5]">
            <FestiveStarIcon className="w-2.5 h-2.5 shrink-0" />
            <span>Christmas &amp; New Year 2026 Sale</span>
          </span>
          <span className="hidden sm:inline text-[#D8C3A5]/45" aria-hidden="true">
            |
          </span>
          <span className="font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#FFFFFF]">
            Flat 30% OFF Sitewide — Auto Applied
          </span>
          <span className="hidden md:inline text-[#D8C3A5]/45" aria-hidden="true">
            |
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5 font-sans text-[11px] font-medium tracking-[0.12em] uppercase text-[#FFFFFF]/90">
            <PineSprigIcon className="w-4 h-2.5 text-[#D8C3A5]" />
            <span>Eco-Luxe Festive Kraft Packaging &amp; Gift Note</span>
          </span>
          <span className="hidden xl:inline text-[#D8C3A5]/45" aria-hidden="true">
            |
          </span>
          <span className="hidden xl:inline font-sans text-[11px] font-medium tracking-[0.12em] uppercase text-[#D8C3A5]">
            Free Pan-India Prepaid Delivery
          </span>
        </div>
      </div>
    </>
  );
}

/* ============================================================================
 * 2. SECTION 1 — "MOST LOVED CANDLES"
 * ========================================================================== */

interface MostLovedSectionProps {
  candles: ManagedCandle[];
  onSelectCandle: (candle: Candle) => void;
  onQuickAdd?: (candle: Candle) => void;
  onViewAll: () => void;
}

const MOST_LOVED_IDS = ['glorya-05', 'glorya-08', 'glorya-07', 'glorya-06'] as const;

export function MostLovedSection({
  candles,
  onSelectCandle,
  onQuickAdd,
  onViewAll,
}: MostLovedSectionProps) {
  const curated = MOST_LOVED_IDS.map((id) => candles.find((c) => c.id === id)).filter(
    (c): c is ManagedCandle => Boolean(c)
  );
  const displayCandles = curated.length === 4 ? curated : candles.slice(0, 4);

  return (
    <section
      aria-labelledby="most-loved-heading"
      className="bg-[#FFFFFF] border-b border-[#171717]"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-12 sm:py-20 lg:py-24">
        <div className="text-center max-w-xl mx-auto">
          <p className="font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#064E3B]">
            Christmas &amp; New Year Favorites · Flat 30% OFF
          </p>
          <h2
            id="most-loved-heading"
            className="mt-2 font-serif font-semibold text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] tracking-tight text-[#171717]"
          >
            Most Loved Candles
          </h2>
          <p className="mt-2 font-serif italic text-lg sm:text-xl text-[#064E3B]">
            A warm holiday glow for Christmas evenings &amp; New Year gatherings.
          </p>
          <FestiveSectionDivider tone="emerald" className="mt-4" />
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-7">
          {displayCandles.map((candle) => (
            <ProductCard
              key={candle.id}
              candle={candle}
              compactMobile
              onSelect={onSelectCandle}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>

        <div className="mt-10 sm:mt-12 flex justify-center">
          <button
            type="button"
            onClick={onViewAll}
            className="min-h-[46px] px-8 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
          >
            <span>VIEW ALL CANDLES</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 3. SECTION 2 & 3 — TWO "FEATURED PRODUCT" SPLIT SPOTLIGHTS
 * ========================================================================== */

interface FeaturedProductSpotlightsProps {
  candles: ManagedCandle[];
  onSelectCandle: (candle: Candle) => void;
  onAddToCart: (candle: Candle) => void;
}

interface SpotlightRowProps {
  candle: ManagedCandle;
  indexLabel: string;
  imageSide: 'left' | 'right';
  surfaceClass: string;
  onSelectCandle: (candle: Candle) => void;
  onAddToCart: (candle: Candle) => void;
}

function SpotlightRow({
  candle,
  indexLabel,
  imageSide,
  surfaceClass,
  onSelectCandle,
  onAddToCart,
}: SpotlightRowProps) {
  const [justAdded, setJustAdded] = useState(false);
  const originalPrice = candle.originalPrice;
  const hasSale = typeof originalPrice === 'number' && originalPrice > candle.price;
  const discountPct =
    hasSale && originalPrice
      ? Math.round(((originalPrice - candle.price) / originalPrice) * 100)
      : 0;

  const handleAdd = () => {
    if (!candle.available) return;
    onAddToCart(candle);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <section
      aria-label={`Featured Product: ${candle.name}`}
      className={`${surfaceClass} border-b border-[#171717]`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Uncropped Product Image */}
          <div
            className={`lg:col-span-6 ${
              imageSide === 'right' ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectCandle(candle)}
              aria-label={`Explore ${candle.name}`}
              className="group relative block w-full aspect-[4/4] sm:aspect-[4/4] max-h-[540px] bg-[#D8C3A5] border border-[#171717] cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
            >
              <CandleArtwork candle={candle} fit="contain" />
            </button>
          </div>

          {/* Editorial Copy + Price + Add to Cart / View Product */}
          <div
            className={`lg:col-span-6 ${
              imageSide === 'right' ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
            }`}
          >
            <p className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              <FestiveStarIcon className="w-3 h-3 shrink-0" />
              <span>
                {indexLabel} · {candle.collection}
              </span>
            </p>

            <h2
              className="mt-3 font-serif font-semibold text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] tracking-tight text-[#171717]"
              style={{ textWrap: 'balance' }}
            >
              {candle.name}
            </h2>

            {/* Struck-through Compare-At + Bold Selling Price + 30% OFF */}
            <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
              {hasSale && originalPrice && (
                <span className="font-sans text-base sm:text-lg text-[#171717]/60 line-through tabular-nums">
                  {formatINR(originalPrice)}
                </span>
              )}
              <span className="font-sans text-2xl sm:text-3xl font-semibold text-[#171717] tabular-nums">
                {formatINR(candle.price)}
              </span>
              {hasSale && discountPct > 0 && (
                <span className="font-sans text-xs font-semibold tracking-[0.1em] text-[#064E3B] uppercase tabular-nums">
                  ({discountPct}% OFF · Holiday Sale)
                </span>
              )}
            </div>

            <p className="mt-5 font-sans text-sm sm:text-base leading-[1.7] text-[#171717] max-w-xl">
              {candle.shortSummary ?? candle.description[0]}
            </p>

            <p className="mt-4 font-sans text-xs text-[#064E3B] font-medium">
              {candle.scentSummary} · {candle.specs.burnTime}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleAdd}
                disabled={!candle.available}
                className={`min-h-[48px] px-8 border font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                  !candle.available
                    ? 'bg-[#D8C3A5] border-[#171717] text-[#171717] cursor-not-allowed'
                    : 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF] cursor-pointer hover:bg-[#171717] hover:border-[#171717]'
                }`}
              >
                {!candle.available ? (
                  <span>SOLD OUT</span>
                ) : justAdded ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>ADDED TO CART</span>
                  </>
                ) : (
                  <span>ADD TO CART</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onSelectCandle(candle)}
                className="min-h-[48px] px-8 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
              >
                <span>VIEW PRODUCT</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProductSpotlights({
  candles,
  onSelectCandle,
  onAddToCart,
}: FeaturedProductSpotlightsProps) {
  const spotlightOne = candles.find((c) => c.id === 'glorya-05') ?? candles[0];
  const spotlightTwo = candles.find((c) => c.id === 'glorya-06') ?? candles[5] ?? candles[1];

  return (
    <>
      {spotlightOne && (
        <SpotlightRow
          candle={spotlightOne}
          indexLabel="Christmas Spotlight"
          imageSide="left"
          surfaceClass="bg-[#D8C3A5]"
          onSelectCandle={onSelectCandle}
          onAddToCart={onAddToCart}
        />
      )}
      {spotlightTwo && (
        <SpotlightRow
          candle={spotlightTwo}
          indexLabel="New Year 2026 Spotlight"
          imageSide="right"
          surfaceClass="bg-[#FFFFFF]"
          onSelectCandle={onSelectCandle}
          onAddToCart={onAddToCart}
        />
      )}
    </>
  );
}

/* ============================================================================
 * 4. SECTION 4 — "THE PREMIUM GIFTING CORNER"
 * ========================================================================== */

interface PremiumGiftingSectionProps {
  candles: ManagedCandle[];
  onSelectCandle: (candle: Candle) => void;
  onQuickAdd?: (candle: Candle) => void;
  onNavigateGifts: () => void;
}

const GIFTING_CORNER_IDS = ['glorya-02', 'glorya-05', 'glorya-04', 'glorya-01'] as const;

export function PremiumGiftingSection({
  candles,
  onSelectCandle,
  onQuickAdd,
  onNavigateGifts,
}: PremiumGiftingSectionProps) {
  const curated = GIFTING_CORNER_IDS.map((id) => candles.find((c) => c.id === id)).filter(
    (c): c is ManagedCandle => Boolean(c)
  );
  const under499 = candles.filter((c) => c.price <= 499).slice(0, 4);
  const displayCandles =
    curated.length === 4 ? curated : under499.length > 0 ? under499 : candles.slice(0, 4);

  return (
    <section
      aria-labelledby="gifting-corner-heading"
      className="bg-[#D8C3A5] border-b border-[#171717]"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-12 sm:py-20 lg:py-24">
        <div className="text-center max-w-xl mx-auto">
          <p className="font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#064E3B]">
            Secret Santa · Christmas &amp; New Year Gifts
          </p>
          <h2
            id="gifting-corner-heading"
            className="mt-2 font-serif font-semibold text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] tracking-tight text-[#171717]"
          >
            The Premium Gifting Corner
          </h2>
          <p className="mt-2 font-sans text-sm sm:text-base text-[#171717]">
            Ready-to-gift sculptural candles &amp; festive sets under ₹499 — Flat 30% OFF applied.
          </p>
          <FestiveSectionDivider tone="emerald" className="mt-4" />
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-7">
          {displayCandles.map((candle) => (
            <ProductCard
              key={candle.id}
              candle={candle}
              compactMobile
              onSelect={onSelectCandle}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>

        <div className="mt-10 sm:mt-12 flex justify-center">
          <button
            type="button"
            onClick={onNavigateGifts}
            className="min-h-[46px] px-8 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors whitespace-nowrap"
          >
            <span>SHOP ALL GIFTS UNDER ₹499</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 5. SECTION 5 — "SHOP BY COLLECTION" (4-CARD VISUAL GRID)
 * ========================================================================== */

interface ShopByCollectionSectionProps {
  candles: ManagedCandle[];
  onNavigateCollection: (slug: CollectionSlug) => void;
}

export function ShopByCollectionSection({
  candles,
  onNavigateCollection,
}: ShopByCollectionSectionProps) {
  const byId = (id: string) => candles.find((c) => c.id === id);

  const cards: {
    slug: CollectionSlug;
    title: string;
    subtitle: string;
    candle?: ManagedCandle;
  }[] = [
    {
      slug: 'festive',
      title: 'Festive Collection',
      subtitle: 'Christmas Vessels, New Year Sets & Seasonal Editions',
      candle: byId('glorya-05') ?? byId('glorya-07'),
    },
    {
      slug: 'sculptural',
      title: 'Sculptural Collection',
      subtitle: 'Fluted Pillars & Architectural Wax Forms',
      candle: byId('glorya-03') ?? byId('glorya-06'),
    },
    {
      slug: 'not-edible',
      title: 'Not Edible, Though',
      subtitle: 'Iced Latte & Mithai Series',
      candle: byId('glorya-08') ?? byId('glorya-07'),
    },
    {
      slug: 'woody-botanical',
      title: 'Woody & Botanical',
      subtitle: 'Spiced Woods, Matcha & Botanical Notes',
      candle: byId('glorya-10') ?? byId('glorya-03'),
    },
  ];

  return (
    <section
      aria-labelledby="shop-by-collection-heading"
      className="bg-[#FFFFFF] border-b border-[#171717]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="text-center max-w-xl mx-auto">
          <p className="font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#064E3B]">
            Curated Holiday Moods · 30% OFF Everything
          </p>
          <h2
            id="shop-by-collection-heading"
            className="mt-2 font-serif font-semibold text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] tracking-tight text-[#171717]"
          >
            Shop by Collection
          </h2>
          <p className="mt-2 font-serif italic text-lg sm:text-xl text-[#064E3B]">
            Explore by form, scent family, and festive celebration.
          </p>
          <FestiveSectionDivider tone="emerald" className="mt-4" />
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
          {cards.map((card) => (
            <button
              key={card.slug}
              type="button"
              onClick={() => onNavigateCollection(card.slug)}
              className="group min-w-0 text-left flex flex-col bg-[#FFFFFF] border border-[#171717] cursor-pointer transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
            >
              <div className="w-full aspect-[3/4] bg-[#D8C3A5] border-b border-[#171717] flex items-center justify-center overflow-hidden">
                {card.candle ? (
                  <CandleArtwork candle={card.candle} compact fit="contain" />
                ) : (
                  <div className="w-full h-full bg-[#D8C3A5]" />
                )}
              </div>

              <div className="w-full px-3.5 py-4 sm:px-4 sm:py-5 bg-[#FFFFFF]">
                <h3 className="font-serif font-semibold text-lg sm:text-xl lg:text-[22px] leading-tight text-[#171717] group-hover:text-[#064E3B] transition-colors">
                  {card.title}
                </h3>
                <p className="mt-1 font-sans text-[11px] sm:text-xs text-[#064E3B]">
                  {card.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 6. SECTION 6 — "CHRISTMAS & NEW YEAR 2026 GIFTING" BANNER
 * ========================================================================== */

interface FestiveGiftingBannerProps {
  onShopNow: () => void;
}

export function FestiveGiftingBanner({ onShopNow }: FestiveGiftingBannerProps) {
  return (
    <section
      aria-labelledby="festive-gifting-banner-heading"
      className="bg-[#D8C3A5] border-b border-[#171717]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="bg-[#FFFFFF] border border-[#171717] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden">
          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[360px] lg:min-h-[430px] bg-[#064E3B] border-b lg:border-b-0 lg:border-r border-[#171717]">
            <img
              src={GIFTING_BANNER_IMAGE}
              alt="GLORYA Christmas and New Year 2026 eco-luxe kraft gift boxes tied with emerald satin ribbons alongside glowing handcrafted candles and evergreen wreath"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#FFFFFF]">
            <p className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              <FestiveStarIcon className="w-3 h-3 shrink-0" />
              <span>Christmas &amp; New Year Gifting · Flat 30% OFF</span>
            </p>

            <h2
              id="festive-gifting-banner-heading"
              className="mt-3 font-serif font-semibold text-3xl sm:text-4xl leading-[1.1] tracking-tight text-[#171717]"
              style={{ textWrap: 'balance' }}
            >
              Gift-Ready Kraft Boxes &amp; Personal Holiday Notes
            </h2>

            <p className="mt-4 font-sans text-sm leading-[1.7] text-[#171717]">
              Celebrate Christmas Eve and welcome New Year 2026 with Flat 30% OFF sitewide. Every GLORYA order arrives nestled in complimentary eco-luxe kraft packaging with cream crinkle cushioning and a handwritten festive note card inside your bag.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onShopNow}
                className="min-h-[48px] px-9 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors whitespace-nowrap"
              >
                <span>SHOP HOLIDAY SALE</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
