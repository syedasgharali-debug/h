import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Candle, formatINR } from '../data/candles';
import { CollectionSlug, ManagedCandle } from '../data/storeState';
import { CandleArtwork } from './CandleArtwork';
import { ProductCard } from './ProductCard';

const GIFTING_BANNER_IMAGE =
  '/src/assets/images/banner_festive_gifting_kraft_1796905139594.jpg';

/* ============================================================================
 * 1. ZERO-SCROLL 5-SLIDE SPLIT-SCREEN HERO CAROUSEL
 * 100% of the active slide fits inside the initial viewport (mobile & desktop)
 * ========================================================================== */

interface EditorialHeroProps {
  candles: ManagedCandle[];
  onShopNow: () => void;
  onSelectCandle: (candle: Candle) => void;
}

interface HeroSlideConfig {
  id: string;
  eyebrow: string;
  backdropClass: 'bg-[#064E3B]' | 'bg-[#D8C3A5]';
  summary: string;
}

const HERO_SLIDE_CONFIG: readonly HeroSlideConfig[] = [
  {
    id: 'glorya-05',
    eyebrow: 'Festive Collection',
    backdropClass: 'bg-[#064E3B]',
    summary:
      'Snow-white textured ceramic vessel crowned with sculpted miniature Christmas trees, subtle golden detailing, and a warm crackling wooden wick.',
  },
  {
    id: 'glorya-06',
    eyebrow: 'Sculptural Collection',
    backdropClass: 'bg-[#D8C3A5]',
    summary:
      'Hand-molded pink lotus blossoms and gold-veined lily pads suspended in translucent teal gel wax inside a reusable brushed-gold bowl.',
  },
  {
    id: 'glorya-07',
    eyebrow: 'Festive Gift Collection',
    backdropClass: 'bg-[#064E3B]',
    summary:
      'Five hand-sculpted festive mithai delicacies gilded with silver leaf and scattered rose petals on a reusable scalloped brushed-gold tray.',
  },
  {
    id: 'glorya-08',
    eyebrow: 'Sculptural Café Series',
    backdropClass: 'bg-[#D8C3A5]',
    summary:
      'Realistic iced espresso latte candle poured with marbled cream wax and translucent mineral gel ice cubes in a heavy-base clear glass tumbler.',
  },
  {
    id: 'glorya-01',
    eyebrow: 'Sculptural Gift Set',
    backdropClass: 'bg-[#064E3B]',
    summary:
      'Four hand-poured pastel mini bubble candles presented in a clear keepsake ribboned gift box — ready for celebrations and effortless gifting.',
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
      eyebrow: String(candle.collection || cfg.eyebrow),
      backdropClass: cfg.backdropClass as 'bg-[#064E3B]' | 'bg-[#D8C3A5]',
      summary: candle.shortSummary || cfg.summary,
      candle,
    };
  }).filter((s): s is NonNullable<typeof s> => s !== null);

  // Fallback safely if an admin removed all 5 featured candles
  const slides =
    configuredSlides.length > 0
      ? configuredSlides
      : candles.slice(0, 5).map((candle, idx) => ({
          id: candle.id,
          eyebrow: candle.collection,
          backdropClass: (idx % 2 === 0 ? 'bg-[#064E3B]' : 'bg-[#D8C3A5]') as
            | 'bg-[#064E3B]'
            | 'bg-[#D8C3A5]',
          summary: candle.shortSummary || candle.tagline,
          candle,
        }));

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
  const hasSale = typeof originalPrice === 'number' && originalPrice > activeCandle.price;
  const discountPct =
    hasSale && originalPrice
      ? Math.round(((originalPrice - activeCandle.price) / originalPrice) * 100)
      : 0;

  const primaryWeight = activeCandle.specs.netWeight.split('/')[0].trim();
  const formattedSlideIndex = String(safeIndex + 1).padStart(2, '0');
  const formattedSlideTotal = String(slideCount).padStart(2, '0');

  return (
    <section
      aria-roledescription="carousel"
      aria-label="GLORYA Featured Product Showcase Carousel"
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
      className="relative w-full h-[calc(100dvh-104px)] sm:h-[calc(100dvh-110px)] min-h-[520px] max-h-[820px] bg-[#FFFFFF] text-[#171717] border-b border-[#171717] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto h-full flex flex-col lg:grid lg:grid-cols-12 overflow-hidden">
        {/* IMAGE STAGE: Top 44% on Mobile | Left 50% (lg:col-span-6) Full-Height on Desktop */}
        <div
          className={`relative h-[44%] lg:h-full lg:col-span-6 shrink-0 ${activeSlide.backdropClass} flex items-center justify-center overflow-hidden`}
        >
          <button
            type="button"
            onClick={() => onSelectCandle(activeCandle)}
            aria-label={`View ${activeCandle.name} product details`}
            className="block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#171717]"
          >
            {activeCandle.image ? (
              <img
                src={activeCandle.image}
                alt={`${activeCandle.name} — GLORYA handcrafted candle`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-4">
                <CandleArtwork candle={activeCandle} fit="contain" />
              </div>
            )}
          </button>

          {/* Compact Mobile Quick-Tap Arrows (36x36px, zero gradients/shadows) */}
          {slideCount > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous featured candle"
                className="lg:hidden absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 bg-[#FFFFFF] border border-[#171717] text-[#171717] flex items-center justify-center cursor-pointer active:bg-[#064E3B] active:text-[#FFFFFF] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next featured candle"
                className="lg:hidden absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 bg-[#FFFFFF] border border-[#171717] text-[#171717] flex items-center justify-center cursor-pointer active:bg-[#064E3B] active:text-[#FFFFFF] transition-colors"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* EDITORIAL DETAILS STAGE: Bottom 56% on Mobile | Right 50% (lg:col-span-6) on Desktop */}
        <div className="h-[56%] lg:h-full lg:col-span-6 bg-[#FFFFFF] border-t lg:border-t-0 lg:border-l border-[#171717] px-4 py-3 sm:px-8 sm:py-5 lg:p-10 xl:p-12 flex flex-col justify-between overflow-hidden min-w-0">
          {/* Top Row: Collection Eyebrow + Slide Counter */}
          <div className="flex items-center justify-between gap-3 shrink-0">
            <p className="font-sans text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#064E3B] truncate">
              {activeSlide.eyebrow}
            </p>
            <span className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#171717] tabular-nums shrink-0">
              <span className="text-[#064E3B]">{formattedSlideIndex}</span>
              <span className="mx-1">/</span>
              <span>{formattedSlideTotal}</span>
            </span>
          </div>

          {/* Center Editorial Block */}
          <div className="flex-1 flex flex-col justify-center min-h-0 py-1.5 sm:py-3 lg:py-4">
            <h1
              className="font-serif font-semibold text-[22px] sm:text-3xl lg:text-4xl xl:text-[48px] leading-[1.08] tracking-tight text-[#171717] line-clamp-2"
              style={{ textWrap: 'balance' }}
            >
              {activeCandle.name}
            </h1>

            <p className="mt-1.5 sm:mt-3 font-sans text-xs sm:text-sm lg:text-[15px] leading-[1.45] sm:leading-[1.6] text-[#171717] line-clamp-2 max-w-xl">
              {activeSlide.summary}
            </p>

            {/* Mobile Compact Price & Burn Time Strip */}
            <div className="lg:hidden mt-2.5 sm:mt-3.5 border border-[#171717] grid grid-cols-12 bg-[#FFFFFF]">
              <div className="col-span-7 px-2.5 py-1.5 sm:px-3 sm:py-2 bg-[#D8C3A5] border-r border-[#171717] flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 tabular-nums">
                <span className="font-sans text-sm sm:text-base font-semibold text-[#171717]">
                  {formatINR(activeCandle.price)}
                </span>
                {hasSale && originalPrice && (
                  <span className="font-sans text-[11px] text-[#171717]/65 line-through">
                    {formatINR(originalPrice)}
                  </span>
                )}
                {hasSale && discountPct > 0 && (
                  <span className="font-sans text-[10px] font-semibold tracking-[0.06em] uppercase text-[#064E3B]">
                    {discountPct}% OFF
                  </span>
                )}
              </div>
              <div className="col-span-5 px-2.5 py-1.5 sm:px-3 sm:py-2 flex flex-col justify-center min-w-0">
                <span className="font-sans text-[9px] font-semibold tracking-[0.12em] uppercase text-[#064E3B] leading-none">
                  Burn Time
                </span>
                <span className="mt-0.5 font-sans text-[11px] sm:text-xs font-semibold text-[#171717] tabular-nums truncate">
                  {activeCandle.specs.burnTime}
                </span>
              </div>
            </div>

            {/* Desktop Key Specs Strip (Burn Time · Weight · Price) */}
            <dl className="hidden lg:grid lg:grid-cols-3 mt-5 border border-[#171717] bg-[#FFFFFF]">
              <div className="p-3.5 border-r border-[#171717]">
                <dt className="font-sans text-[10px] font-semibold tracking-[0.14em] uppercase text-[#064E3B]">
                  Burn Time
                </dt>
                <dd className="mt-1 font-sans text-sm font-semibold text-[#171717] tabular-nums">
                  {activeCandle.specs.burnTime}
                </dd>
              </div>
              <div className="p-3.5 border-r border-[#171717]">
                <dt className="font-sans text-[10px] font-semibold tracking-[0.14em] uppercase text-[#064E3B]">
                  Net Weight
                </dt>
                <dd className="mt-1 font-sans text-sm font-semibold text-[#171717] tabular-nums">
                  {primaryWeight}
                </dd>
              </div>
              <div className="p-3.5 bg-[#D8C3A5]">
                <dt className="font-sans text-[10px] font-semibold tracking-[0.14em] uppercase text-[#064E3B]">
                  Price {hasSale && discountPct > 0 ? `(${discountPct}% OFF)` : ''}
                </dt>
                <dd className="mt-1 flex flex-wrap items-baseline gap-1.5 tabular-nums">
                  <span className="font-sans text-base font-semibold text-[#171717]">
                    {formatINR(activeCandle.price)}
                  </span>
                  {hasSale && originalPrice && (
                    <span className="font-sans text-xs text-[#171717]/65 line-through">
                      {formatINR(originalPrice)}
                    </span>
                  )}
                </dd>
              </div>
            </dl>

            {/* Desktop Dual Action Buttons */}
            <div className="hidden lg:flex items-center gap-3 mt-6">
              <button
                type="button"
                onClick={() => onSelectCandle(activeCandle)}
                className="min-h-[46px] px-7 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors whitespace-nowrap"
              >
                <span>Shop This Piece</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onShopNow}
                className="min-h-[46px] px-6 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
              >
                View All Candles
              </button>
            </div>
          </div>

          {/* Bottom Controls: Pinned Cleanly at Bottom on Both Mobile & Desktop */}
          <div className="shrink-0 space-y-2 lg:space-y-3 lg:pt-4 lg:border-t lg:border-[#171717]">
            {/* Mobile Action Row: View & Buy + Prev / Next */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={() => onSelectCandle(activeCandle)}
                className="flex-1 min-h-[42px] px-3 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-[11px] font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors whitespace-nowrap"
              >
                <span>View &amp; Buy</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="min-h-[42px] px-2.5 border border-[#171717] bg-[#FFFFFF] text-[#171717] font-sans text-[11px] font-semibold tracking-[0.06em] uppercase inline-flex items-center justify-center gap-1 cursor-pointer active:bg-[#064E3B] active:text-[#FFFFFF] transition-colors shrink-0"
              >
                <ChevronLeft className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="min-h-[42px] px-2.5 border border-[#171717] bg-[#FFFFFF] text-[#171717] font-sans text-[11px] font-semibold tracking-[0.06em] uppercase inline-flex items-center justify-center gap-1 cursor-pointer active:bg-[#064E3B] active:text-[#FFFFFF] transition-colors shrink-0"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>

            {/* Desktop Prev / Next + Live Catalog Link */}
            <div className="hidden lg:flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="min-h-[40px] px-4 border border-[#171717] bg-[#FFFFFF] text-[#171717] font-sans text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="min-h-[40px] px-4 border border-[#171717] bg-[#FFFFFF] text-[#171717] font-sans text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>

              <span className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#171717] tabular-nums">
                {candles.length} Handcrafted Creations
              </span>
            </div>

            {/* 5-Segment Horizontal Progress Bar (#064E3B active, #D8C3A5 inactive) */}
            <div
              role="tablist"
              aria-label="Choose featured product slide"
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
                    aria-label={`Go to slide ${idx + 1}: ${slide.candle.name}`}
                    onClick={() => setActiveIndex(idx)}
                    className="py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#064E3B]"
                  >
                    <span
                      className={`block w-full h-1.5 transition-colors ${
                        isCurrent ? 'bg-[#064E3B]' : 'bg-[#D8C3A5] hover:bg-[#171717]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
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
          <h2
            id="most-loved-heading"
            className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] tracking-tight text-[#171717]"
          >
            Most Loved Candles
          </h2>
          <p className="mt-2 font-serif italic text-lg sm:text-xl text-[#064E3B]">
            A new light for quiet moments.
          </p>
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
              className="group block w-full aspect-[4/4] sm:aspect-[4/4] max-h-[540px] bg-[#D8C3A5] border border-[#171717] cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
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
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              {indexLabel} · {candle.collection}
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
                  ({discountPct}% OFF)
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
          indexLabel="Featured Product"
          imageSide="left"
          surfaceClass="bg-[#D8C3A5]"
          onSelectCandle={onSelectCandle}
          onAddToCart={onAddToCart}
        />
      )}
      {spotlightTwo && (
        <SpotlightRow
          candle={spotlightTwo}
          indexLabel="Featured Product"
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
          <h2
            id="gifting-corner-heading"
            className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] tracking-tight text-[#171717]"
          >
            The Premium Gifting Corner
          </h2>
          <p className="mt-2 font-sans text-sm sm:text-base text-[#171717]">
            Ready-to-gift sculptural candles &amp; festive sets under ₹499 — 30% OFF applied.
          </p>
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
      subtitle: 'Winter Vessels, Mithai Sets & Seasonal Editions',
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
          <h2
            id="shop-by-collection-heading"
            className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] tracking-tight text-[#171717]"
          >
            Shop by Collection
          </h2>
          <p className="mt-2 font-serif italic text-lg sm:text-xl text-[#064E3B]">
            Explore by form, scent family, and mood.
          </p>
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
 * 6. SECTION 6 — "SECRET SANTA & FESTIVE GIFTING" BANNER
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
          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[360px] lg:min-h-[420px] bg-[#D8C3A5] border-b lg:border-b-0 lg:border-r border-[#171717]">
            <img
              src={GIFTING_BANNER_IMAGE}
              alt="GLORYA complimentary gift-ready kraft boxes with spiced citrus wooden bowl candle, sculpted bubble candles, and handwritten holiday note card"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#FFFFFF]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              Secret Santa &amp; Festive Gifting · 30% OFF
            </p>

            <h2
              id="festive-gifting-banner-heading"
              className="mt-3 font-serif font-semibold text-3xl sm:text-4xl leading-[1.1] tracking-tight text-[#171717]"
              style={{ textWrap: 'balance' }}
            >
              Gift-Ready Kraft Boxes &amp; Personal Holiday Notes
            </h2>

            <p className="mt-4 font-sans text-sm leading-[1.7] text-[#171717]">
              Every GLORYA holiday order arrives nestled in complimentary eco-luxe kraft packaging with cream crinkle cushioning. Add a complimentary handwritten gift note right inside your shopping bag before checkout.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onShopNow}
                className="min-h-[48px] px-9 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors whitespace-nowrap"
              >
                SHOP NOW
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
