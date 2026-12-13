import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Candle, formatINR } from '../data/candles';
import { CollectionSlug, ManagedCandle } from '../data/storeState';
import { CandleArtwork } from './CandleArtwork';
import { ProductCard } from './ProductCard';

const GIFTING_BANNER_IMAGE =
  '/src/assets/images/banner_festive_gifting_kraft_1796905139594.jpg';

/* ============================================================================
 * 1. 3-SLIDE EDITORIAL PRODUCT HERO CAROUSEL
 * ========================================================================== */

interface EditorialHeroProps {
  candles: ManagedCandle[];
  onShopNow: () => void;
  onSelectCandle: (candle: Candle) => void;
}

const HERO_SLIDE_CONFIG = [
  {
    id: 'glorya-15',
    kicker: 'Holiday Centerpiece · 30% OFF',
    shortLabel: 'Merry Christmas Dough Bowl',
    headline: 'Merry Christmas Wooden Dough Bowl Candle',
    subcopy:
      'Hand-carved solid wood filled with creamy ivory wax, a piped evergreen pine wreath, and twin braided cotton wicks.',
  },
  {
    id: 'glorya-11',
    kicker: 'Ready-to-Gift Kraft Box · 30% OFF',
    shortLabel: 'Spiced Citrus Wood Bowl',
    headline: 'Spiced Citrus & Wood Bowl Gift Candle',
    subcopy:
      'Dark-stained mango wood crowned with dried blood-orange, Ceylon cinnamon, and whole star anise—ready to gift out of the box.',
  },
  {
    id: 'glorya-12',
    kicker: 'Festive Sculptural Edit · 30% OFF',
    shortLabel: 'Crimson Holly Bubble Cube',
    headline: 'Crimson Holly & Bell Bubble Cube Candle',
    subcopy:
      'Two-tone ivory and crimson 27-sphere sculptural cube finished with hand-sculpted holly leaves and a miniature gold bell.',
  },
] as const;

export function EditorialHero({
  candles,
  onShopNow,
  onSelectCandle,
}: EditorialHeroProps) {
  const slides = HERO_SLIDE_CONFIG.map((cfg, idx) => ({
    ...cfg,
    candle: candles.find((c) => c.id === cfg.id) ?? candles[idx] ?? candles[0],
  })).filter((s) => Boolean(s.candle));

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slideCount = slides.length;
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slideCount);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const activeSlide = slides[activeIndex] ?? slides[0];
  if (!activeSlide || !activeSlide.candle) return null;

  const { candle } = activeSlide;
  const originalPrice = candle.originalPrice;
  const hasSale = typeof originalPrice === 'number' && originalPrice > candle.price;
  const discountPct =
    hasSale && originalPrice
      ? Math.round(((originalPrice - candle.price) / originalPrice) * 100)
      : 0;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="GLORYA Featured Holiday Products Carousel"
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
          if (Math.abs(deltaX) > 45) {
            if (deltaX < 0) goNext();
            else goPrev();
          }
          touchStartX.current = null;
        }
        setIsPaused(false);
      }}
      className="relative w-full bg-[#171717] text-[#FFFFFF] border-b border-[#171717]"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Product Photograph Stage (Top on Mobile, Right on Desktop — 100% Uncropped) */}
        <div className="lg:col-span-6 lg:order-2 relative bg-[#D8C3A5] border-b lg:border-b-0 lg:border-l border-[#171717] flex items-center justify-center p-5 sm:p-8 lg:p-10 min-h-[300px] sm:min-h-[380px] lg:min-h-[560px]">
          <button
            type="button"
            onClick={() => onSelectCandle(candle)}
            aria-label={`View ${candle.name}`}
            className="group w-full max-w-[440px] aspect-[4/4] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
          >
            <CandleArtwork candle={candle} fit="contain" />
          </button>

          {/* Left / Right Slide Arrow Controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous hero product"
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 bg-[#FFFFFF] border border-[#171717] text-[#171717] flex items-center justify-center cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-[#064E3B]"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next hero product"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 bg-[#FFFFFF] border border-[#171717] text-[#171717] flex items-center justify-center cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-[#064E3B]"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {/* Editorial Copy & CTAs (Below Image on Mobile, Left on Desktop) */}
        <div className="lg:col-span-6 lg:order-1 px-5 sm:px-8 lg:px-14 py-9 sm:py-12 lg:py-16 flex flex-col justify-between bg-[#171717]">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#D8C3A5] uppercase tabular-nums">
              0{activeIndex + 1} / 0{slideCount} · {activeSlide.kicker}
            </p>

            <h1
              className="mt-3.5 font-serif font-medium text-3xl sm:text-4xl lg:text-[52px] leading-[1.06] tracking-tight text-[#FFFFFF]"
              style={{ textWrap: 'balance' }}
            >
              {activeSlide.headline}
            </h1>

            <p className="mt-4 font-sans text-sm sm:text-base leading-[1.68] text-[#D8C3A5] max-w-lg">
              {activeSlide.subcopy}
            </p>

            {/* Compare-At + Selling Price + 30% OFF */}
            <div className="mt-5 flex flex-wrap items-baseline gap-2.5">
              {hasSale && originalPrice && (
                <span className="font-sans text-sm sm:text-base text-[#D8C3A5]/70 line-through tabular-nums">
                  {formatINR(originalPrice)}
                </span>
              )}
              <span className="font-sans text-2xl sm:text-3xl font-semibold text-[#FFFFFF] tabular-nums">
                {formatINR(candle.price)}
              </span>
              {hasSale && discountPct > 0 && (
                <span className="font-sans text-xs font-semibold tracking-[0.12em] text-[#D8C3A5] uppercase tabular-nums">
                  · {discountPct}% OFF
                </span>
              )}
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectCandle(candle)}
                className="min-h-[48px] px-8 bg-[#064E3B] border border-[#FFFFFF] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#FFFFFF] hover:text-[#171717] transition-colors whitespace-nowrap"
              >
                <span>SHOP THIS CANDLE</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onShopNow}
                className="min-h-[48px] px-7 bg-transparent border border-[#D8C3A5] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center cursor-pointer hover:bg-[#D8C3A5] hover:text-[#171717] transition-colors whitespace-nowrap"
              >
                SHOP ALL COLLECTION
              </button>
            </div>
          </div>

          {/* 3-Page Slide Selector Bar */}
          <div
            role="tablist"
            aria-label="Select featured hero product"
            className="mt-9 pt-5 border-t border-[#D8C3A5]/35 grid grid-cols-3 gap-3"
          >
            {slides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left pt-2.5 border-t-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D8C3A5] ${
                    isCurrent
                      ? 'border-[#FFFFFF] text-[#FFFFFF]'
                      : 'border-[#D8C3A5]/30 text-[#D8C3A5]/70 hover:text-[#FFFFFF] hover:border-[#D8C3A5]'
                  }`}
                >
                  <span className="block font-sans text-[10px] font-semibold tracking-[0.14em] uppercase tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="mt-0.5 block font-serif text-sm sm:text-[15px] leading-snug truncate">
                    {slide.shortLabel}
                  </span>
                </button>
              );
            })}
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

const MOST_LOVED_IDS = ['glorya-15', 'glorya-08', 'glorya-07', 'glorya-11'] as const;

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
  const spotlightOne = candles.find((c) => c.id === 'glorya-15') ?? candles[0];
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

const GIFTING_CORNER_IDS = ['glorya-11', 'glorya-05', 'glorya-04', 'glorya-01'] as const;

export function PremiumGiftingSection({
  candles,
  onSelectCandle,
  onQuickAdd,
  onNavigateGifts,
}: PremiumGiftingSectionProps) {
  const curated = GIFTING_CORNER_IDS.map((id) => candles.find((c) => c.id === id)).filter(
    (c): c is ManagedCandle => Boolean(c)
  );
  const displayCandles = curated.length === 4 ? curated : candles.filter((c) => c.price <= 499).slice(0, 4);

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
      subtitle: 'Holiday Bowls, Holly Cubes & Winter Editions',
      candle: byId('glorya-12') ?? byId('glorya-05'),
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
      subtitle: 'Spiced Woods, Pine & Crushed Herbs',
      candle: byId('glorya-11') ?? byId('glorya-13'),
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
