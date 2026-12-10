import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Candle, formatINR, STUDIO_IMAGERY } from '../data/candles';
import {
  COLLECTION_META_MAP,
  CollectionSlug,
  getCandlesForCollection,
  ManagedCandle,
} from '../data/storeState';
import { ProductCard } from './ProductCard';
import {
  GLORYA_SOCIAL_HANDLE,
  INSTAGRAM_URL,
  InstagramIcon,
  WHATSAPP_CONCIERGE_URL,
} from './SocialIcons';
import heroSanctuaryImg from '../assets/images/hero_atelier_sanctuary_1796489808476.jpg';
import heroPillarsImg from '../assets/images/hero_sculptural_pillars_1796489808953.jpg';
import heroGiftingImg from '../assets/images/hero_luxury_gifting_1796489770433.jpg';
import aboutAtelierImg from '../assets/images/about_glorya_atelier_1796464711594.jpg';

/* ============================================================================
 * SECTION 1 — FULL-WIDTH EDITORIAL HERO BANNER CAROUSEL
 * ========================================================================== */
interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  primaryLabel: string;
  secondaryLabel: string;
  image: string;
  imageAlt: string;
  candleId: string;
  actionType: 'shop' | 'candle' | 'gift-sets';
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'atelier-sanctuary',
    eyebrow: 'GLORYA ATELIER · HANDCRAFTED IN INDIA',
    headline: 'Sculpted Light & Fine Home Fragrance',
    subtitle:
      'Small-batch scented candles hand-poured in clean-burning soy wax and botanical blends. Crafted for serene interiors and quiet daily rituals.',
    primaryLabel: 'Shop Now',
    secondaryLabel: 'Discover Our Story',
    image: heroSanctuaryImg,
    imageAlt:
      'GLORYA white wooden-wick ceramic candles and ivory & deep emerald mini bubble candles styled on warm beige travertine',
    candleId: 'glorya-05',
    actionType: 'shop',
  },
  {
    id: 'sculptural-pillars',
    eyebrow: 'SCULPTURAL COLLECTION · SIGNATURE FORMS',
    headline: 'Architectural Pillars. Quiet Elegance.',
    subtitle:
      'Tall 24 cm hand-poured fluted pillars in deep burgundy with lavender and velvet rose botanicals — statement pieces for modern dining and living spaces.',
    primaryLabel: 'Explore Fluted Pillar',
    secondaryLabel: 'Shop All Candles',
    image: heroPillarsImg,
    imageAlt:
      'Two tall GLORYA deep burgundy fluted sculptural pillar candles with ivory satin ribbons on sunlit beige stone',
    candleId: 'glorya-03',
    actionType: 'candle',
  },
  {
    id: 'art-of-gifting',
    eyebrow: 'PREMIUM GIFT COLLECTION · CURATED BOXES',
    headline: 'Keepsake Gift Sets for Every Celebration',
    subtitle:
      'Handcrafted Snowflake Floral and Festive sets finished with satin ribbons and refined fragrance blends — made for weddings, Diwali, and housewarmings.',
    primaryLabel: 'Shop Gift Sets',
    secondaryLabel: 'Shop All Candles',
    image: heroGiftingImg,
    imageAlt:
      'Open GLORYA luxury gift box holding three white sculpted snowflake floral candles with gold beads and champagne ribbon',
    candleId: 'glorya-04',
    actionType: 'gift-sets',
  },
];

const ATELIER_TRUST_ITEMS = [
  {
    label: '100% Hand-Poured',
    detail: 'Small-batch soy & botanical wax',
  },
  {
    label: 'Clean Fine Fragrance',
    detail: 'Phthalate-free botanical oils',
  },
  {
    label: 'Free Pan-India Delivery',
    detail: 'Complimentary above ₹3,000',
  },
  {
    label: 'Gift-Ready Presentation',
    detail: 'Curated boxes & GST invoicing',
  },
] as const;

export function EditorialHero({
  candles,
  onShopNow,
  onDiscoverStory,
  onOpenGiftSets,
  onSelectCandle,
}: {
  candles: ManagedCandle[];
  onShopNow: () => void;
  onDiscoverStory: () => void;
  onOpenGiftSets: () => void;
  onSelectCandle: (candle: Candle) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];
  const featuredCandle =
    candles.find((c) => c.id === activeSlide.candleId) ?? candles[0];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % slideCount);

  const handlePrimaryAction = () => {
    if (activeSlide.actionType === 'candle' && featuredCandle) {
      onSelectCandle(featuredCandle);
    } else if (activeSlide.actionType === 'gift-sets') {
      onOpenGiftSets();
    } else {
      onShopNow();
    }
  };

  const handleSecondaryAction = () => {
    if (activeSlide.actionType === 'shop') {
      onDiscoverStory();
    } else {
      onShopNow();
    }
  };

  return (
    <section
      aria-label="GLORYA Featured Collections"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="w-full bg-[#D8C3A5] border-b border-[#171717]"
    >
      {/* Full-Width Widescreen Hero Banner Stage */}
      <div className="relative w-full overflow-hidden bg-[#D8C3A5]">
        {/* Mobile (< md): Clean Full-Width Campaign Photograph Above Editorial Text */}
        <div className="md:hidden relative w-full aspect-[16/10] bg-[#D8C3A5] border-b border-[#171717] overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.imageAlt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover object-right transition-opacity duration-700 ease-out ${
                idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          ))}

          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 z-10">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous hero banner"
              className="w-9 h-9 bg-[#FFFFFF] border border-[#171717] text-[#171717] flex items-center justify-center cursor-pointer active:bg-[#064E3B] active:text-[#FFFFFF]"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next hero banner"
              className="w-9 h-9 bg-[#FFFFFF] border border-[#171717] text-[#171717] flex items-center justify-center cursor-pointer active:bg-[#064E3B] active:text-[#FFFFFF]"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Desktop & Tablet (md+): Full-Bleed Widescreen Background Stage */}
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.imageAlt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover object-right transition-opacity duration-700 ease-out ${
                idx === activeIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>

        {/* Editorial Typography & CTA Layer */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 md:px-14 lg:px-20 py-7 sm:py-9 md:py-0 md:h-[490px] lg:h-[560px] xl:h-[600px] flex items-center">
          <div className="w-full md:max-w-[460px] lg:max-w-[520px]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#064E3B] uppercase">
              {activeSlide.eyebrow}
            </p>

            <h1 className="mt-3 font-serif font-semibold text-[34px] sm:text-[42px] md:text-[46px] lg:text-[56px] tracking-[-0.015em] leading-[1.06] text-[#171717]">
              {activeSlide.headline}
            </h1>

            <p className="mt-4 font-sans font-medium text-sm sm:text-[15px] leading-[1.7] text-[#171717] max-w-[42ch]">
              {activeSlide.subtitle}
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handlePrimaryAction}
                className="min-h-[48px] px-7 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.15em] uppercase inline-flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
              >
                <span>{activeSlide.primaryLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleSecondaryAction}
                className="min-h-[48px] px-6 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center whitespace-nowrap cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
              >
                {activeSlide.secondaryLabel}
              </button>
            </div>

            {featuredCandle && (
              <div className="mt-6 pt-4 border-t border-[#171717]/25 inline-flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectCandle(featuredCandle)}
                  className="group inline-flex items-center gap-2 font-sans text-xs font-semibold text-[#171717] hover:text-[#064E3B] transition-colors cursor-pointer"
                >
                  <span>
                    Featured: {featuredCandle.name} ·{' '}
                    <span className="tabular-nums">{formatINR(featuredCandle.price)}</span>
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#064E3B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Desktop Carousel Arrows */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous featured banner"
          className="hidden md:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#FFFFFF] border border-[#171717] text-[#171717] items-center justify-center cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next featured banner"
          className="hidden md:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#FFFFFF] border border-[#171717] text-[#171717] items-center justify-center cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
        </button>

        {/* Bottom-Center Minimalist Slide Indicator Bars */}
        <div
          role="tablist"
          aria-label="Hero banner slides"
          className="relative md:absolute md:bottom-5 md:left-1/2 md:-translate-x-1/2 z-20 px-5 pb-5 md:p-0 flex items-center justify-center gap-3"
        >
          <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#171717] tabular-nums">
            0{activeIndex + 1} / 0{slideCount}
          </span>
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show slide ${idx + 1}: ${slide.headline}`}
                  onClick={() => setActiveIndex(idx)}
                  className="py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
                >
                  <span
                    className={`block h-[2.5px] transition-all duration-300 ${
                      active ? 'w-10 bg-[#064E3B]' : 'w-6 bg-[#171717]/35 hover:bg-[#171717]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Signature 4-Pillar Luxury Brand Value Strip */}
      <div className="bg-[#FFFFFF] border-t border-[#171717]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#171717]">
          {ATELIER_TRUST_ITEMS.map((item) => (
            <div
              key={item.label}
              className="px-4 sm:px-6 py-4 flex flex-col items-center text-center justify-center"
            >
              <p className="font-serif font-semibold text-lg sm:text-xl leading-tight text-[#064E3B]">
                {item.label}
              </p>
              <p className="mt-0.5 font-sans font-medium text-[11px] sm:text-xs text-[#171717]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 2 — SHOP BY CATEGORY
 * Exact 4 categories linking directly to dedicated /collections/* pages:
 * Candles, Bath & Body, Gift Sets, Festive Collection
 * ========================================================================== */
export function CategoryShowcase({
  candles,
  onNavigateCollection,
}: {
  candles: ManagedCandle[];
  onNavigateCollection: (slug: CollectionSlug) => void;
}) {
  const categories: {
    slug: CollectionSlug;
    title: string;
    subtitle: string;
    badge: string;
    image: string;
  }[] = [
    {
      slug: 'candles',
      title: 'Candles',
      subtitle: 'All 20 handcrafted vessels & pillars',
      badge: `${candles.length} Pieces`,
      image: candles[4]?.image ?? STUDIO_IMAGERY.heroWinter,
    },
    {
      slug: 'bath-body',
      title: 'Bath & Body',
      subtitle: 'Botanical ritual editions in formulation',
      badge: 'Preview',
      image: STUDIO_IMAGERY.atelierPouring,
    },
    {
      slug: 'gift-sets',
      title: 'Gift Sets',
      subtitle: 'Ribboned boxes & celebration keepsakes',
      badge: `${getCandlesForCollection(candles, 'gift-sets').length} Sets`,
      image: candles[3]?.image ?? STUDIO_IMAGERY.winterSculpted,
    },
    {
      slug: 'festive',
      title: 'Festive Collection',
      subtitle: 'Mini Bubble, Ladoo Luxe & Winter Village',
      badge: `${getCandlesForCollection(candles, 'festive').length} Editions`,
      image: candles[0]?.image ?? STUDIO_IMAGERY.winterEmeraldGlass,
    },
  ];

  return (
    <section
      aria-labelledby="shop-category-heading"
      className="bg-[#FFFFFF] border-b border-[#171717] py-12 sm:py-16"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="pb-5 sm:pb-6 border-b border-[#171717] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              CURATED UNIVERSES
            </p>
            <h2
              id="shop-category-heading"
              className="mt-1.5 font-serif font-semibold text-3xl sm:text-4xl tracking-tight text-[#171717]"
            >
              Shop by Category
            </h2>
          </div>
          <p className="font-sans text-xs text-[#171717]">
            Explore signature candles, festive sets, keepsake gifting, and upcoming studio rituals
          </p>
        </div>

        <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => onNavigateCollection(cat.slug)}
              className="group text-left bg-[#FFFFFF] border border-[#171717] flex flex-col cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] min-w-0"
            >
              <div className="w-full aspect-[4/3] bg-[#D8C3A5] border-b border-[#171717] overflow-hidden">
                <img
                  src={cat.image}
                  alt={`${cat.title} — GLORYA`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif font-semibold text-lg sm:text-2xl leading-tight tracking-tight text-[#171717] group-hover:text-[#064E3B] transition-colors">
                      {cat.title}
                    </h3>
                    <span className="font-sans text-[10px] sm:text-xs text-[#064E3B] font-semibold tabular-nums shrink-0">
                      {cat.badge}
                    </span>
                  </div>
                  <p className="mt-1 font-sans text-[11px] sm:text-xs text-[#171717] leading-relaxed">
                    {cat.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                  <span>Explore</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 3 — FEATURED PRODUCTS (STRICTLY 4–6 ADMIN-SELECTED CREATIONS ONLY)
 * Directs visitors to /shop for the full 20-product catalogue
 * ========================================================================== */
export function FeaturedProductsShowcase({
  featuredCandles,
  totalProductCount,
  onSelectCandle,
  onQuickAdd,
  onViewAllProducts,
}: {
  featuredCandles: ManagedCandle[];
  totalProductCount: number;
  onSelectCandle: (candle: Candle) => void;
  onQuickAdd: (candle: Candle) => void;
  onViewAllProducts: () => void;
}) {
  const displayList = featuredCandles.slice(0, 6);
  const gridColsClass =
    displayList.length === 6 || displayList.length === 5
      ? 'grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-2 lg:grid-cols-4';

  return (
    <section
      aria-labelledby="featured-products-heading"
      className="bg-[#D8C3A5] border-b border-[#171717] py-12 sm:py-16"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="pb-5 sm:pb-6 border-b border-[#171717] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              ATELIER SELECTION
            </p>
            <h2
              id="featured-products-heading"
              className="mt-1.5 font-serif font-semibold text-3xl sm:text-4xl tracking-tight text-[#171717]"
            >
              Featured Creations
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAllProducts}
            className="min-h-[46px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            <span>View All {totalProductCount} Products</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </div>

        <div className={`mt-6 lg:mt-7 grid ${gridColsClass} gap-2.5 sm:gap-4 lg:gap-6`}>
          {displayList.map((candle) => (
            <ProductCard
              key={candle.id}
              candle={candle}
              compactMobile
              onSelect={onSelectCandle}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onViewAllProducts}
            className="min-h-[48px] px-8 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2.5 cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors"
          >
            <span>Explore Complete Shop Catalogue ({totalProductCount})</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 4 — FEATURED COLLECTION SPOTLIGHT
 * Large editorial visual highlighting one curated collection
 * ========================================================================== */
export function FeaturedCollectionSpotlight({
  collectionSlug,
  candles,
  onExploreCollection,
}: {
  collectionSlug: CollectionSlug;
  candles: ManagedCandle[];
  onExploreCollection: (slug: CollectionSlug) => void;
}) {
  const meta = COLLECTION_META_MAP[collectionSlug] ?? COLLECTION_META_MAP['premium-gifts'];
  const collectionItems = getCandlesForCollection(candles, meta.slug);
  const startingPrice =
    collectionItems.length > 0
      ? Math.min(...collectionItems.map((c) => c.price))
      : undefined;

  return (
    <section
      aria-labelledby="featured-collection-heading"
      className="bg-[#FFFFFF] border-b border-[#171717] py-12 sm:py-16"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#171717] bg-[#D8C3A5]">
          {/* Large Editorial Image */}
          <div className="lg:col-span-7 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[420px] border-b lg:border-b-0 lg:border-r border-[#171717] overflow-hidden bg-[#D8C3A5]">
            <img
              src={meta.bannerImage}
              alt={`${meta.title} — GLORYA Featured Collection`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="lg:absolute lg:inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Editorial Description & CTA */}
          <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 bg-[#FFFFFF] flex flex-col justify-between gap-6">
            <div>
              <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#064E3B] uppercase">
                FEATURED COLLECTION · {meta.eyebrow}
              </p>
              <h2
                id="featured-collection-heading"
                className="mt-3 font-serif font-semibold text-3xl sm:text-4xl lg:text-[44px] tracking-tight leading-[1.08] text-[#171717]"
              >
                {meta.title}
              </h2>
              <p className="mt-4 font-sans text-sm sm:text-[15px] leading-[1.8] text-[#171717]">
                {meta.description}
              </p>

              <div className="mt-6 pt-5 border-t border-[#D8C3A5] grid grid-cols-2 gap-4">
                <div>
                  <p className="font-sans text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                    CURATED PIECES
                  </p>
                  <p className="mt-1 font-serif font-semibold text-2xl text-[#171717] tabular-nums">
                    {collectionItems.length}{' '}
                    {collectionItems.length === 1 ? 'Edition' : 'Editions'}
                  </p>
                </div>
                {startingPrice !== undefined && (
                  <div>
                    <p className="font-sans text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                      STARTING FROM
                    </p>
                    <p className="mt-1 font-serif font-semibold text-2xl text-[#171717] tabular-nums">
                      {formatINR(startingPrice)}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onExploreCollection(meta.slug)}
                className="w-full sm:w-auto min-h-[48px] px-7 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
              >
                <span>Explore {meta.title}</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 5 — THE GLORYA EXPERIENCE
 * Concise editorial introduction linking to dedicated /our-story page
 * (Does NOT repeat the full About Us or Our Story pages)
 * ========================================================================== */
export function GloryaExperienceSection({
  onDiscoverOurStory,
  onOpenAboutUs,
}: {
  onDiscoverOurStory: () => void;
  onOpenAboutUs: () => void;
}) {
  return (
    <section
      aria-labelledby="glorya-experience-heading"
      className="bg-[#D8C3A5] border-b border-[#171717] py-12 sm:py-16"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#171717] bg-[#FFFFFF]">
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#171717]">
            <div>
              <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#064E3B] uppercase">
                THE GLORYA EXPERIENCE
              </p>
              <h2
                id="glorya-experience-heading"
                className="mt-3 font-serif font-semibold text-3xl sm:text-4xl lg:text-[46px] tracking-tight leading-[1.08] text-[#171717]"
              >
                Little Details, Beautiful Moments.
              </h2>
              <p className="mt-4 font-sans text-sm sm:text-[15px] leading-[1.85] text-[#171717] max-w-[56ch]">
                At our Raipur studio, fragrance is treated as quiet architecture. Each batch is
                hand-poured in small quantities using clean-burning soy and botanical waxes,
                balanced for an unhurried glow and layered scent throw that lingers gracefully
                through living spaces.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onDiscoverOurStory}
                className="min-h-[48px] px-7 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors whitespace-nowrap"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={onOpenAboutUs}
                className="min-h-[48px] px-6 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
              >
                About GLORYA
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-[#D8C3A5] overflow-hidden">
            <img
              src={aboutAtelierImg}
              alt="Hand-pouring pure soy wax at the GLORYA Raipur studio"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="lg:absolute lg:inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 6 — THE ART OF GIFTING
 * ========================================================================== */
export function ArtOfGiftingSection({
  candles,
  onShopGifts,
  onSelectCandle,
}: {
  candles: ManagedCandle[];
  onShopGifts: () => void;
  onSelectCandle: (candle: Candle) => void;
}) {
  const snowflakeGift = candles.find((c) => c.id === 'glorya-04') ?? candles[3];
  const ladooGift = candles.find((c) => c.id === 'glorya-02') ?? candles[1];
  const gifts = [snowflakeGift, ladooGift].filter(Boolean) as ManagedCandle[];

  return (
    <section
      aria-labelledby="art-of-gifting-heading"
      className="bg-[#064E3B] text-[#FFFFFF] border-b border-[#171717] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#D8C3A5] bg-[#064E3B]">
          <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#D8C3A5]">
            <div>
              <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#D8C3A5] uppercase">
                THE ART OF GIFTING
              </p>
              <h2
                id="art-of-gifting-heading"
                className="mt-3 font-serif font-semibold text-4xl sm:text-5xl tracking-tight leading-[1.08] text-[#FFFFFF]"
              >
                Keepsake Boxes for Every Celebration
              </h2>
              <p className="mt-5 font-sans text-sm sm:text-[15px] leading-[1.8] text-[#D8C3A5]">
                Whether curating Diwali hampers, wedding favours, or an intimate housewarming
                gift, GLORYA gift sets arrive in refined presentation boxes finished with satin
                ribbon detailing and botanical fragrance blends.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D8C3A5] flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onShopGifts}
                className="min-h-[46px] px-6 bg-[#FFFFFF] border border-[#FFFFFF] text-[#171717] font-sans text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#D8C3A5] hover:border-[#D8C3A5] transition-colors whitespace-nowrap"
              >
                <span>Shop Gifts</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
              <a
                href={WHATSAPP_CONCIERGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-5 bg-[#064E3B] border border-[#D8C3A5] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center justify-center gap-2 hover:bg-[#171717] hover:border-[#FFFFFF] transition-colors whitespace-nowrap"
              >
                <span>Bulk &amp; Wedding Orders</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#D8C3A5] bg-[#FFFFFF] text-[#171717]">
            {gifts.map((gift) => (
              <button
                key={gift.id}
                type="button"
                onClick={() => onSelectCandle(gift)}
                className="group flex flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#064E3B]"
              >
                <div className="w-full aspect-square bg-[#D8C3A5] overflow-hidden border-b border-[#171717]">
                  <img
                    src={gift.image ?? STUDIO_IMAGERY.winterSculpted}
                    alt={`${gift.name} — GLORYA Gift Presentation`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-2 bg-[#FFFFFF]">
                  <div>
                    <p className="font-sans text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                      {gift.editionNote ?? gift.collection}
                    </p>
                    <h3 className="mt-1 font-serif font-semibold text-2xl leading-snug tracking-tight text-[#171717] group-hover:text-[#064E3B] transition-colors">
                      {gift.name}
                    </h3>
                  </div>
                  <div className="pt-2 border-t border-[#D8C3A5] flex items-center justify-between text-xs">
                    <span className="flex items-baseline gap-1.5 tabular-nums">
                      <span className="font-semibold">{formatINR(gift.price)}</span>
                      {gift.originalPrice && gift.originalPrice > gift.price && (
                        <span className="text-[11px] text-[#171717]/60 line-through">
                          {formatINR(gift.originalPrice)}
                        </span>
                      )}
                    </span>
                    <span className="font-semibold tracking-[0.08em] text-[#064E3B] uppercase">
                      View Details →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 7 — CRAFTSMANSHIP PREVIEW
 * Concise 3-pillar summary linking to dedicated /craftsmanship page
 * ========================================================================== */
const CRAFT_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Small-Batch Hand-Pouring',
    summary:
      'Every vessel and sculptural pillar is poured by hand in Raipur and inspected for clean wax finish.',
  },
  {
    number: '02',
    title: 'Clean-Burning Wax Blends',
    summary:
      'Pure soy and botanical wax formulations paired with unbleached cotton and crackling wooden wicks.',
  },
  {
    number: '03',
    title: 'Layered Botanical Scent',
    summary:
      'Balanced top, heart, and base notes engineered for serene cold and hot throw without harsh smoke.',
  },
] as const;

export function CraftsmanshipPreviewSection({
  onLearnMore,
  onOpenCareGuide,
}: {
  onLearnMore: () => void;
  onOpenCareGuide: () => void;
}) {
  return (
    <section
      aria-labelledby="home-craft-heading"
      className="bg-[#FFFFFF] border-b border-[#171717] py-12 sm:py-16"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="pb-5 sm:pb-6 border-b border-[#171717] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              ATELIER CRAFTSMANSHIP
            </p>
            <h2
              id="home-craft-heading"
              className="mt-1.5 font-serif font-semibold text-3xl sm:text-4xl tracking-tight text-[#171717]"
            >
              Crafted Slowly, Poured by Hand
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onLearnMore}
              className="min-h-[44px] px-5 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
            >
              <span>Learn More</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={onOpenCareGuide}
              className="min-h-[44px] px-5 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
            >
              Candle Care Guide
            </button>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#171717]">
          {CRAFT_HIGHLIGHTS.map((item) => (
            <div
              key={item.number}
              className="p-6 sm:p-8 border-r border-b border-[#171717] bg-[#D8C3A5] flex flex-col justify-between gap-4"
            >
              <span className="font-sans text-xs font-semibold tracking-[0.16em] text-[#064E3B] tabular-nums">
                {item.number}
              </span>
              <div>
                <h3 className="font-serif font-semibold text-2xl text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#171717]">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 8 — AUTHENTIC STUDIO LOOKBOOK (@glorya_candle)
 * Authentic product photography only (zero fake reviews/ratings fabricated)
 * ========================================================================== */
export function InstagramGallerySection({ candles }: { candles: ManagedCandle[] }) {
  const galleryItems = [
    { src: candles[0]?.image, alt: 'GLORYA Mini Bubble Candle Set of 4 on marble tray' },
    { src: candles[1]?.image, alt: 'GLORYA Ladoo Luxe Candle Set in gift boxes' },
    { src: candles[2]?.image, alt: 'GLORYA Sculpted Fluted Pillar Candles in deep burgundy' },
    { src: candles[3]?.image, alt: 'GLORYA Snowflake Floral Candle Set in ribboned box' },
    { src: candles[4]?.image, alt: 'GLORYA Winter Wonderland Ceramic Vessel Candle' },
  ].filter((item): item is { src: string; alt: string } => Boolean(item.src));

  return (
    <section
      aria-labelledby="instagram-gallery-heading"
      className="bg-[#D8C3A5] border-b border-[#171717] py-12 sm:py-16"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="pb-5 sm:pb-6 border-b border-[#171717] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              ATELIER JOURNAL ON INSTAGRAM
            </p>
            <h2
              id="instagram-gallery-heading"
              className="mt-1.5 font-serif font-semibold text-3xl sm:text-4xl tracking-tight text-[#171717]"
            >
              In the Studio · {GLORYA_SOCIAL_HANDLE}
            </h2>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-5 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-xs font-semibold tracking-[0.08em] inline-flex items-center gap-2 hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            <InstagramIcon className="w-4 h-4 shrink-0" />
            <span>Follow {GLORYA_SOCIAL_HANDLE}</span>
          </a>
        </div>

        <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {galleryItems.map((item, idx) => (
            <a
              key={item.src}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${item.alt} on GLORYA Instagram`}
              className={`group relative aspect-square bg-[#FFFFFF] border border-[#171717] overflow-hidden block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute bottom-2.5 right-2.5 w-8 h-8 bg-[#FFFFFF] border border-[#171717] text-[#171717] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 9 — HOMEPAGE NEWSLETTER SUBSCRIPTION
 * Connected directly to real persisted GLORYA subscriber storage (visible in #admin)
 * ========================================================================== */
export function HomeNewsletterSection({
  onSubscribe,
}: {
  onSubscribe: (email: string, source: 'homepage') => { ok: boolean; message: string };
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus({ ok: false, message: 'Please enter a valid email address.' });
      return;
    }
    const res = onSubscribe(trimmed, 'homepage');
    setStatus(res);
    if (res.ok) setEmail('');
  };

  return (
    <section
      aria-labelledby="home-newsletter-heading"
      className="bg-[#FFFFFF] py-12 sm:py-16"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="border border-[#171717] bg-[#D8C3A5] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#064E3B] uppercase">
              ATELIER DISPATCH
            </p>
            <h2
              id="home-newsletter-heading"
              className="mt-2 font-serif font-semibold text-3xl sm:text-4xl tracking-tight text-[#171717]"
            >
              Notes from the Raipur Studio
            </h2>
            <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#171717] max-w-[48ch]">
              Receive early access to seasonal Indian editions, festive gift box openings, and our
              upcoming Bath &amp; Body launch.
            </p>
          </div>

          <div className="lg:col-span-6">
            {status?.ok ? (
              <div className="p-4 bg-[#064E3B] border border-[#171717] text-[#FFFFFF] flex items-center gap-2.5 text-xs font-medium">
                <Check className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{status.message}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="home-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="home-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status) setStatus(null);
                    }}
                    placeholder="Enter your email address"
                    className="flex-1 min-w-0 min-h-[48px] px-4 bg-[#FFFFFF] border border-[#171717] font-sans text-sm text-[#171717] placeholder:text-[#171717]/65 focus:border-[#064E3B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-[48px] px-7 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
                  >
                    Subscribe
                  </button>
                </div>
                {status && !status.ok && (
                  <p role="alert" className="text-xs font-semibold text-[#171717]">
                    {status.message}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
