import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Candle, formatINR } from '../data/candles';
import { CollectionSlug, ManagedCandle } from '../data/storeState';
import { ProductCard } from './ProductCard';

const GIFTING_BANNER_IMG =
  '/src/assets/images/jagmugg_hero_gifting_luxe_1797349067293.jpg';
const LOOKBOOK_CRAFT_IMG =
  '/src/assets/images/jagmugg_atelier_craft_1797349068612.jpg';
const LOOKBOOK_LIVING_PRODUCT_IMG =
  '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__1__47c4d6e8.jpeg';

/* ============================================================================
 * 1. REAL PRODUCT PHOTOGRAPHY HERO CAROUSEL (4 BESTSELLING SEASONAL SLIDES)
 * Authentic lit GLORYA product photography · Minimal left copy · Prev/Next arrows
 * ========================================================================== */

interface EditorialHeroProps {
  candles: ManagedCandle[];
  onShopNow: () => void;
  onSelectCandle: (candle: Candle) => void;
  onNavigateCollection?: (slug: CollectionSlug) => void;
}

interface HeroSlideConfig {
  id: string;
  kicker: string;
  heroImage: string;
}

const HERO_SLIDE_CONFIG: readonly HeroSlideConfig[] = [
  {
    id: 'glorya-13',
    kicker: 'Christmas Bestseller · Flat 30% OFF',
    heroImage: '/src/assets/images/hero_glorya_merry_bowl_1797350376989.jpg',
  },
  {
    id: 'glorya-11',
    kicker: 'Holiday Favorite · Flat 30% OFF',
    heroImage: '/src/assets/images/hero_glorya_pine_tree_1797350378866.jpg',
  },
  {
    id: 'glorya-15',
    kicker: 'Winter Spice Reserve · Flat 30% OFF',
    heroImage: '/src/assets/images/hero_glorya_spiced_wide_1797350410517.jpg',
  },
  {
    id: 'glorya-06',
    kicker: 'New Year Centerpiece · Flat 30% OFF',
    heroImage: '/src/assets/images/hero_glorya_lotus_wide_1797350413328.jpg',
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
      kicker: cfg.kicker,
      heroImage: cfg.heroImage || candle.image || '',
      candle,
    };
  }).filter((s): s is NonNullable<typeof s> => s !== null);

  const slides =
    configuredSlides.length > 0
      ? configuredSlides
      : candles.slice(0, 4).map((candle) => ({
          id: candle.id,
          kicker: 'Festive Bestseller · Flat 30% OFF',
          heroImage: candle.galleryImages?.[1] || candle.image || '',
          candle,
        }));

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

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
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  if (slideCount === 0) return null;

  const beginDrag = (clientX: number) => {
    dragStartX.current = clientX;
    isDraggingRef.current = true;
    setIsPaused(true);
    setDragOffsetPx(0);
  };

  const moveDrag = (clientX: number) => {
    if (!isDraggingRef.current || dragStartX.current === null) return;
    const delta = clientX - dragStartX.current;
    // Clamp live drag distance smoothly
    const clamped = Math.max(-220, Math.min(220, delta));
    setDragOffsetPx(clamped);
  };

  const endDrag = (clientX?: number) => {
    if (!isDraggingRef.current || dragStartX.current === null) return;
    const finalDelta =
      typeof clientX === 'number' ? clientX - dragStartX.current : dragOffsetPx;
    if (Math.abs(finalDelta) > 45) {
      if (finalDelta < 0) goNext();
      else goPrev();
    }
    dragStartX.current = null;
    isDraggingRef.current = false;
    setDragOffsetPx(0);
    setIsPaused(false);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="GLORYA Seasonal Bestselling Candles"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        if (isDraggingRef.current) endDrag();
        setIsPaused(false);
      }}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={(e) => {
        const x = e.touches[0]?.clientX;
        if (typeof x === 'number') beginDrag(x);
      }}
      onTouchMove={(e) => {
        const x = e.touches[0]?.clientX;
        if (typeof x === 'number') moveDrag(x);
      }}
      onTouchEnd={(e) => {
        const x = e.changedTouches[0]?.clientX;
        endDrag(x);
      }}
      onMouseDown={(e) => {
        // Only start swipe-drag when not clicking buttons directly
        if ((e.target as HTMLElement).closest('button')) return;
        beginDrag(e.clientX);
      }}
      onMouseMove={(e) => {
        if (!isDraggingRef.current) return;
        moveDrag(e.clientX);
      }}
      onMouseUp={(e) => {
        if (!isDraggingRef.current) return;
        endDrag(e.clientX);
      }}
      className="relative w-full h-[520px] sm:h-[580px] lg:h-[calc(100dvh-102px)] lg:min-h-[540px] lg:max-h-[720px] bg-[#171717] text-[#FFFFFF] border-b border-[#171717] overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
    >
      {/* Smooth Horizontal Swipeable Slide Track */}
      <div
        className={`flex h-full w-full ${
          dragOffsetPx === 0 ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]' : ''
        }`}
        style={{
          transform: `translate3d(calc(-${safeIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
        }}
      >
        {slides.map((slide, idx) => {
          const candle = slide.candle;
          const originalPrice = candle.originalPrice;
          const hasSale =
            typeof originalPrice === 'number' && originalPrice > candle.price;
          const discountPct =
            hasSale && originalPrice
              ? Math.round(((originalPrice - candle.price) / originalPrice) * 100)
              : 30;

          return (
            <div
              key={slide.id}
              aria-hidden={idx !== safeIndex}
              className="relative w-full h-full shrink-0 overflow-hidden"
            >
              {/* Full-Bleed Edge-to-Edge Real GLORYA Product Scene */}
              <img
                src={slide.heroImage}
                alt={`${candle.name} — GLORYA handcrafted seasonal candle`}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-[76%_center] sm:object-center"
              />

              {/* Directional Editorial Scrim: Clear Candle on Right · Crisp Copy on Left */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-[#171717]/30 to-transparent sm:bg-gradient-to-r sm:from-[#171717]/88 sm:via-[#171717]/40 sm:to-transparent"
              />

              {/* Clean Minimal Product Copy & CTAs */}
              <div className="relative z-10 max-w-[1440px] mx-auto h-full px-5 sm:px-16 lg:px-20 pb-12 sm:pb-10 flex flex-col justify-end sm:justify-center">
                <div className="max-w-md lg:max-w-lg">
                  <p className="font-sans text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#D8C3A5]">
                    {slide.kicker}
                  </p>

                  <h1
                    className="mt-2 sm:mt-3 font-serif font-semibold text-3xl sm:text-5xl lg:text-[56px] leading-[1.04] tracking-tight text-[#FFFFFF]"
                    style={{ textWrap: 'balance' }}
                  >
                    {candle.name}
                  </h1>

                  <div className="mt-3 sm:mt-4 flex items-baseline gap-2.5 tabular-nums">
                    <span className="font-sans text-xl sm:text-2xl font-semibold text-[#FFFFFF]">
                      {formatINR(candle.price)}
                    </span>
                    {hasSale && originalPrice && (
                      <span className="font-sans text-sm text-[#D8C3A5]/80 line-through">
                        {formatINR(originalPrice)}
                      </span>
                    )}
                    <span className="font-sans text-[11px] font-semibold tracking-[0.1em] uppercase text-[#D8C3A5]">
                      · {discountPct}% OFF
                    </span>
                  </div>

                  <div className="mt-5 sm:mt-7 flex items-center gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      tabIndex={idx === safeIndex ? 0 : -1}
                      onClick={() => onSelectCandle(candle)}
                      className="min-h-[44px] sm:min-h-[48px] px-5 sm:px-7 bg-[#FFFFFF] border border-[#FFFFFF] text-[#171717] font-sans text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 cursor-pointer hover:bg-[#D8C3A5] hover:border-[#D8C3A5] transition-colors whitespace-nowrap"
                    >
                      <span>Shop This Piece</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      tabIndex={idx === safeIndex ? 0 : -1}
                      onClick={onShopNow}
                      className="min-h-[44px] sm:min-h-[48px] px-4 sm:px-6 bg-[#171717]/40 border border-[#FFFFFF]/75 text-[#FFFFFF] font-sans text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center cursor-pointer hover:bg-[#FFFFFF] hover:text-[#171717] transition-colors whitespace-nowrap"
                    >
                      Shop All ({candles.length})
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Left & Right Carousel Arrows */}
      {slideCount > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous bestselling candle slide"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 bg-[#171717]/55 hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#171717] border border-[#FFFFFF]/35 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#D8C3A5]"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.7} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next bestselling candle slide"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 bg-[#171717]/55 hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#171717] border border-[#FFFFFF]/35 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#D8C3A5]"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.7} aria-hidden="true" />
          </button>
        </>
      )}

      {/* Minimal Bottom Slide Indicator Bars */}
      <div
        role="tablist"
        aria-label="Choose featured candle slide"
        className="absolute bottom-4 inset-x-0 z-20 max-w-[220px] mx-auto px-4 grid gap-2"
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
              className="py-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D8C3A5]"
            >
              <span
                className={`block w-full h-[3px] transition-colors ${
                  isCurrent ? 'bg-[#FFFFFF]' : 'bg-[#FFFFFF]/35 hover:bg-[#FFFFFF]/70'
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================================
 * 2. MOST LOVED — CLEAN 4-COLUMN EDGE-TO-EDGE PRODUCT GRID
 * ========================================================================== */

interface MostLovedSectionProps {
  candles: ManagedCandle[];
  onSelectCandle: (candle: Candle) => void;
  onQuickAdd?: (candle: Candle) => void;
  onViewAll: () => void;
}

const MOST_LOVED_IDS = ['glorya-05', 'glorya-13', 'glorya-15', 'glorya-08'] as const;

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
      className="bg-[#FFFFFF] border-b border-[#171717]/15"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-10 sm:py-14">
        <div className="flex items-end justify-between gap-4">
          <h2
            id="most-loved-heading"
            className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[36px] leading-none tracking-tight text-[#171717]"
          >
            Most Loved
          </h2>
          <button
            type="button"
            onClick={onViewAll}
            className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-[#171717] hover:text-[#064E3B] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
          >
            <span>Shop All</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 sm:mt-7 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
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
      </div>
    </section>
  );
}

/* ============================================================================
 * 3. SHOP BY COLLECTION — FULL-BLEED VISUAL TILES (ZERO EMPTY MARGINS)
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
    image: string;
    alt: string;
  }[] = [
    {
      slug: 'festive',
      title: 'Festive',
      image: byId('glorya-12')?.image || byId('glorya-05')?.image || LOOKBOOK_LIVING_PRODUCT_IMG,
      alt: 'Festive coconut shell and holiday soy candle collection',
    },
    {
      slug: 'sculptural',
      title: 'Sculptural',
      image: byId('glorya-03')?.image || byId('glorya-14')?.image || LOOKBOOK_LIVING_PRODUCT_IMG,
      alt: 'Sculptural fluted pillar and architectural wax candles',
    },
    {
      slug: 'not-edible',
      title: 'Café & Mithai',
      image: byId('glorya-08')?.image || byId('glorya-07')?.image || LOOKBOOK_LIVING_PRODUCT_IMG,
      alt: 'Iced coffee latte and artisanal mithai sculptural candles',
    },
    {
      slug: 'gift-sets',
      title: 'Gift Sets',
      image: byId('glorya-04')?.image || GIFTING_BANNER_IMG,
      alt: 'Handcrafted candle gift sets in keepsake packaging',
    },
  ];

  return (
    <section
      aria-labelledby="shop-by-collection-heading"
      className="bg-[#FAF7F2] border-b border-[#171717]/15"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-10 sm:py-14">
        <div className="flex items-end justify-between gap-4">
          <h2
            id="shop-by-collection-heading"
            className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[36px] leading-none tracking-tight text-[#171717]"
          >
            Shop by Collection
          </h2>
          <button
            type="button"
            onClick={() => onNavigateCollection('candles')}
            className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-[#171717] hover:text-[#064E3B] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
          >
            <span>Explore</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 sm:mt-7 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {cards.map((card) => (
            <button
              key={card.slug}
              type="button"
              onClick={() => onNavigateCollection(card.slug)}
              className="group relative aspect-[4/5] w-full overflow-hidden bg-[#171717] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
            >
              <img
                src={card.image}
                alt={card.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 flex items-center justify-between gap-2 text-[#FFFFFF]">
                <h3 className="font-serif font-semibold text-xl sm:text-2xl leading-none tracking-tight">
                  {card.title}
                </h3>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 4. VISUAL CRAFT & HOME DECOR LOOKBOOK DIPTYCH (REPLACES BULKY SPOTLIGHTS)
 * ========================================================================== */

interface FeaturedProductSpotlightsProps {
  candles: ManagedCandle[];
  onSelectCandle: (candle: Candle) => void;
  onAddToCart: (candle: Candle) => void;
  onNavigateCraftsmanship?: () => void;
  onNavigateCollection?: (slug: CollectionSlug) => void;
}

export function FeaturedProductSpotlights({
  candles,
  onSelectCandle,
  onNavigateCraftsmanship,
  onNavigateCollection,
}: FeaturedProductSpotlightsProps) {
  const flagship = candles.find((c) => c.id === 'glorya-06') ?? candles[0];

  return (
    <section
      aria-label="GLORYA Craftsmanship and Home Styling Lookbook"
      className="bg-[#FFFFFF] border-b border-[#171717]/15"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5">
          {/* Tile 1: Artisan Hand-Poured Craft */}
          <button
            type="button"
            onClick={() => {
              if (onNavigateCraftsmanship) onNavigateCraftsmanship();
              else if (flagship) onSelectCandle(flagship);
            }}
            className="group relative aspect-[4/3] w-full overflow-hidden bg-[#171717] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
          >
            <img
              src={LOOKBOOK_CRAFT_IMG}
              alt="Artisan hand-pouring molten creamy soy wax into matte ceramic and clear glass vessels"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/15 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4 text-[#FFFFFF]">
              <div>
                <p className="font-sans text-[10px] font-semibold tracking-[0.18em] uppercase text-[#D8C3A5]">
                  Small-Batch Soy Wax
                </p>
                <h3 className="mt-1 font-serif font-semibold text-2xl sm:text-3xl leading-tight">
                  Hand-Poured in India
                </h3>
              </div>
              <span className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-1.5 shrink-0 border-b border-[#FFFFFF]/70 pb-0.5">
                <span>Our Craft</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
              </span>
            </div>
          </button>

          {/* Tile 2: Sculptural Living Space Styling */}
          <button
            type="button"
            onClick={() => {
              if (onNavigateCollection) onNavigateCollection('sculptural');
              else if (flagship) onSelectCandle(flagship);
            }}
            className="group relative aspect-[4/3] w-full overflow-hidden bg-[#171717] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
          >
            <img
              src={LOOKBOOK_LIVING_PRODUCT_IMG}
              alt="Lit GLORYA Crimson Holly Bubble Cube candle styled on a walnut coffee table in a warm living room"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/15 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4 text-[#FFFFFF]">
              <div>
                <p className="font-sans text-[10px] font-semibold tracking-[0.18em] uppercase text-[#D8C3A5]">
                  Sculptural Decor
                </p>
                <h3 className="mt-1 font-serif font-semibold text-2xl sm:text-3xl leading-tight">
                  Designed for Warm Spaces
                </h3>
              </div>
              <span className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-1.5 shrink-0 border-b border-[#FFFFFF]/70 pb-0.5">
                <span>Shop Look</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 5. GIFTS UNDER ₹499 — TIGHT 4-COLUMN GRID
 * ========================================================================== */

interface PremiumGiftingSectionProps {
  candles: ManagedCandle[];
  onSelectCandle: (candle: Candle) => void;
  onQuickAdd?: (candle: Candle) => void;
  onNavigateGifts: () => void;
}

const GIFTING_CORNER_IDS = ['glorya-11', 'glorya-16', 'glorya-17', 'glorya-18'] as const;

export function PremiumGiftingSection({
  candles,
  onSelectCandle,
  onQuickAdd,
  onNavigateGifts,
}: PremiumGiftingSectionProps) {
  const curated = GIFTING_CORNER_IDS.map((id) => candles.find((c) => c.id === id)).filter(
    (c): c is ManagedCandle => Boolean(c)
  );
  const displayCandles = curated.length === 4 ? curated : candles.slice(0, 4);

  return (
    <section
      aria-labelledby="gifting-corner-heading"
      className="bg-[#FAF7F2] border-b border-[#171717]/15"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-10 sm:py-14">
        <div className="flex items-end justify-between gap-4">
          <h2
            id="gifting-corner-heading"
            className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[36px] leading-none tracking-tight text-[#171717]"
          >
            Curated Gifts
          </h2>
          <button
            type="button"
            onClick={onNavigateGifts}
            className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-[#171717] hover:text-[#064E3B] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
          >
            <span>Under ₹499</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 sm:mt-7 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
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
      </div>
    </section>
  );
}

/* ============================================================================
 * 6. FULL-BLEED HOLIDAY GIFTING BANNER (COMPACT & PHOTOGRAPHY-LED)
 * ========================================================================== */

interface FestiveGiftingBannerProps {
  onShopNow: () => void;
}

export function FestiveGiftingBanner({ onShopNow }: FestiveGiftingBannerProps) {
  return (
    <section
      aria-labelledby="festive-gifting-banner-heading"
      className="relative w-full min-h-[280px] sm:min-h-[340px] lg:min-h-[380px] bg-[#171717] overflow-hidden flex items-center"
    >
      <img
        src={GIFTING_BANNER_IMG}
        alt="GLORYA kraft gift box tied with emerald ribbon and handcrafted sculptural soy candles"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#171717]/88 via-[#171717]/55 to-[#171717]/20"
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-14 py-10 sm:py-14">
        <div className="max-w-md">
          <p className="font-sans text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#D8C3A5]">
            Christmas &amp; New Year · Flat 30% OFF
          </p>
          <h2
            id="festive-gifting-banner-heading"
            className="mt-2 font-serif font-semibold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] tracking-tight text-[#FFFFFF]"
          >
            Complimentary Kraft Box &amp; Holiday Note
          </h2>
          <div className="mt-5">
            <button
              type="button"
              onClick={onShopNow}
              className="min-h-[44px] sm:min-h-[46px] px-7 bg-[#FFFFFF] border border-[#FFFFFF] text-[#171717] font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 cursor-pointer hover:bg-[#D8C3A5] hover:border-[#D8C3A5] transition-colors whitespace-nowrap"
            >
              <span>Shop Gift Sets</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
