import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus } from 'lucide-react';
import { Candle, CANDLES, formatINR } from '../data/candles';
import { FREE_SHIPPING_THRESHOLD_INR } from '../data/orders';
import { ManagedCandle } from '../data/storeState';
import { CandleArtwork } from './CandleArtwork';
import { ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  candle: ManagedCandle | Candle;
  allCandles?: ManagedCandle[];
  onBack: () => void;
  onSelectCandle: (candle: Candle) => void;
  onAddToCart: (
    candle: Candle,
    quantity: number,
    selectedFragrance?: string,
    options?: { openCart?: boolean; startCheckout?: boolean }
  ) => void;
}

type GalleryFrame =
  | { type: 'photo'; src: string; label: string }
  | { type: 'studio'; label: string };

type MobileTab = 'overview' | 'specs' | 'care';

export function ProductDetailPage({
  candle,
  allCandles,
  onBack,
  onSelectCandle,
  onAddToCart,
}: ProductDetailPageProps) {
  const available = 'available' in candle ? candle.available : true;
  const originalPrice = 'originalPrice' in candle ? candle.originalPrice : undefined;
  const hasSale = typeof originalPrice === 'number' && originalPrice > candle.price;
  const discountPct =
    hasSale && originalPrice
      ? Math.round(((originalPrice - candle.price) / originalPrice) * 100)
      : 0;

  // Dynamic Schema.org Product JSON-LD for SEO rich snippets
  useEffect(() => {
    const scriptId = 'glorya-product-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: candle.name,
      brand: {
        '@type': 'Brand',
        name: candle.brand ?? 'GLORYA',
      },
      category: candle.collection,
      description: candle.shortSummary ?? candle.description[0],
      sku: candle.id,
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: String(candle.price),
        availability: available
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        url: window.location.href,
      },
    };
    scriptEl.textContent = JSON.stringify(jsonLd);
    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [candle, available]);

  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileTab, setMobileTab] = useState<MobileTab>('overview');
  const [selectedFragrance, setSelectedFragrance] = useState<string | undefined>(
    candle.fragranceVariants?.[0]
  );

  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const desktopCarouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuantity(1);
    setAddedFeedback(false);
    setActiveSlide(0);
    setMobileTab('overview');
    setSelectedFragrance(candle.fragranceVariants?.[0]);
    if (mobileCarouselRef.current) {
      mobileCarouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
    if (desktopCarouselRef.current) {
      desktopCarouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [candle.id, candle.fragranceVariants]);

  const galleryFrames = useMemo<GalleryFrame[]>(() => {
    if (candle.galleryImages && candle.galleryImages.length > 0) {
      return candle.galleryImages.map((src, idx) => {
        const defaultLabels = ['Studio View', 'Editorial View', 'Detail View'];
        const label = candle.galleryLabels?.[idx] ?? defaultLabels[idx] ?? `View ${idx + 1}`;
        return { type: 'photo', src, label };
      });
    }
    if (candle.image) {
      return [{ type: 'photo', src: candle.image, label: 'Studio View' }];
    }
    return [{ type: 'studio', label: 'Studio Study' }];
  }, [candle]);

  const scrollToSlide = (index: number, target: 'mobile' | 'desktop' | 'both' = 'both') => {
    const bounded = Math.max(0, Math.min(galleryFrames.length - 1, index));
    if ((target === 'mobile' || target === 'both') && mobileCarouselRef.current) {
      const el = mobileCarouselRef.current;
      el.scrollTo({ left: bounded * el.clientWidth, behavior: 'smooth' });
    }
    if ((target === 'desktop' || target === 'both') && desktopCarouselRef.current) {
      const el = desktopCarouselRef.current;
      el.scrollTo({ left: bounded * el.clientWidth, behavior: 'smooth' });
    }
    setActiveSlide(bounded);
  };

  const handleCarouselScroll = (ref: React.RefObject<HTMLDivElement | null>) => {
    const el = ref.current;
    if (!el || el.clientWidth === 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (nextIdx !== activeSlide && nextIdx >= 0 && nextIdx < galleryFrames.length) {
      setActiveSlide(nextIdx);
    }
  };

  const handleSelectVariant = (variant: string, variantIdx: number) => {
    setSelectedFragrance(variant);
    if (galleryFrames.length > 1) {
      scrollToSlide(variantIdx % galleryFrames.length, 'both');
    }
  };

  // Full complete specification list — never truncated
  const fullSpecificationRows = useMemo<{ label: string; value: string }[]>(() => {
    if (candle.specRows && candle.specRows.length > 0) {
      return candle.specRows;
    }

    const dimText = candle.specs.dimensions;
    const diameterMatch = dimText.match(
      /(\d+(?:\.\d+)?\s*(?:cm|mm)(?:\s*\([^)]+\))?)\s*(?:Ø|dia|diameter|wide|×)/i
    );
    const heightMatch = dimText.match(
      /(?:×|x)\s*(\d+(?:\.\d+)?\s*(?:cm|mm)(?:\s*\([^)]+\))?)/i
    );

    const rows: { label: string; value: string }[] = [];
    if (diameterMatch && heightMatch) {
      rows.push({ label: 'Diameter', value: diameterMatch[1] });
      rows.push({ label: 'Height', value: heightMatch[1] });
    } else {
      rows.push({ label: 'Dimensions', value: dimText });
    }

    rows.push(
      { label: 'Net Wax Weight', value: candle.specs.netWeight },
      { label: 'Estimated Burn Time', value: candle.specs.burnTime },
      { label: 'Wicks', value: candle.specs.wick },
      { label: 'Wax Composition', value: candle.specs.wax },
      { label: 'Vessel Material', value: candle.specs.vessel },
      { label: 'Handmade', value: 'Yes — Small-Batch Hand-Poured in India' }
    );

    return rows;
  }, [candle]);

  // Complete candle care & safety instructions — never truncated
  const fullCareInstructions = useMemo<{ title?: string; items: string[] }[]>(() => {
    if (candle.careList && candle.careList.length > 0) {
      return [{ items: candle.careList }];
    }
    return candle.careTabs.map((tab) => ({
      title: tab.title,
      items: tab.steps,
    }));
  }, [candle]);

  const relatedCandles = useMemo(() => {
    const source = allCandles && allCandles.length > 0 ? allCandles : CANDLES;
    const sameCollection = source.filter(
      (item) => item.collection === candle.collection && item.id !== candle.id
    );
    const otherCollections = source.filter(
      (item) => item.collection !== candle.collection && item.id !== candle.id
    );
    return [...sameCollection, ...otherCollections].slice(0, 4);
  }, [candle, allCandles]);

  const handleAddToCart = () => {
    if (!available) return;
    onAddToCart(candle, quantity, selectedFragrance, { openCart: true, startCheckout: false });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1500);
  };

  const handleBuyNow = () => {
    if (!available) return;
    onAddToCart(candle, quantity, selectedFragrance, { openCart: true, startCheckout: true });
  };

  return (
    <div className="bg-[#D8C3A5] text-[#171717] pb-24 lg:pb-16">
      {/* Slim Top Breadcrumb Bar */}
      <div className="bg-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1280px] mx-auto px-3.5 sm:px-6 lg:px-8 py-1 lg:py-1.5 flex items-center justify-between gap-4 text-xs">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] lg:min-h-[44px] inline-flex items-center gap-1.5 lg:gap-2 text-[#171717] hover:text-[#064E3B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-sans font-semibold tracking-[0.06em]">Back to Shop</span>
          </button>

          <span className="lg:hidden font-sans text-[10px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase truncate">
            {candle.collection}
          </span>

          <nav aria-label="Breadcrumb" className="hidden lg:flex items-center gap-2 text-[#171717]">
            <span>GLORYA</span>
            <span aria-hidden="true">/</span>
            <span>{candle.collection}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#064E3B] font-semibold">{candle.name}</span>
          </nav>
        </div>
      </div>

      {/* =====================================================================
       * MOBILE-ONLY (< lg) ZERO-SCROLL ABOVE-THE-FOLD PRODUCT EXPERIENCE
       * Compact 240px/300px swipe gallery + immediate title, price & variants
       * + compact 3-tab details + persistent fixed bottom action bar
       * =================================================================== */}
      <div className="lg:hidden">
        {/* 1. Compact Mobile Swipeable Image Carousel (240px / 300px) */}
        <div className="relative w-full h-[240px] sm:h-[300px] bg-[#D8C3A5] border-b border-[#171717]">
          <div
            ref={mobileCarouselRef}
            onScroll={() => handleCarouselScroll(mobileCarouselRef)}
            role="region"
            aria-roledescription="carousel"
            aria-label={`${candle.name} mobile images`}
            className="w-full h-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
          >
            {galleryFrames.map((frame, index) => (
              <div
                key={`m-${frame.label}-${index}`}
                className="w-full h-full shrink-0 snap-center snap-always bg-[#D8C3A5]"
              >
                {frame.type === 'photo' ? (
                  <img
                    src={frame.src}
                    alt={`${candle.name} — ${frame.label}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <CandleArtwork candle={candle} compact />
                )}
              </div>
            ))}
          </div>

          {/* Compact Overlaid Swipe Dots */}
          {galleryFrames.length > 1 && (
            <div
              role="tablist"
              aria-label="Mobile image pagination"
              className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2.5 py-1 bg-[#FFFFFF]/90 border border-[#171717]"
            >
              {galleryFrames.map((frame, index) => {
                const isActive = index === activeSlide;
                return (
                  <button
                    key={`m-dot-${frame.label}-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View image ${index + 1} of ${galleryFrames.length}`}
                    onClick={() => scrollToSlide(index, 'mobile')}
                    className="min-w-[16px] min-h-[16px] flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-200 ${
                        isActive
                          ? 'w-4 bg-[#064E3B]'
                          : 'w-1.5 bg-[#D8C3A5] border border-[#171717]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 2. Above-the-Fold Title, Collection Badge, ₹ Price & Variant Pills */}
        <div className="bg-[#FFFFFF] border-b border-[#171717] px-3.5 py-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-block px-2 py-0.5 bg-[#D8C3A5] border border-[#171717] font-sans text-[10px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase truncate">
              {candle.collection}
            </span>
            <span className="font-sans text-[11px] font-semibold text-[#064E3B] shrink-0">
              {available ? 'In Stock · GST Incl.' : 'Out of Stock'}
            </span>
          </div>

          <h1 className="font-serif font-semibold text-[24px] sm:text-3xl leading-[1.12] tracking-tight text-[#171717]">
            {candle.name}
          </h1>

          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-1.5">
              {hasSale && originalPrice && (
                <span className="font-sans text-xs sm:text-sm text-[#171717]/60 line-through tabular-nums">
                  {formatINR(originalPrice)}
                </span>
              )}
              <span className="font-sans text-xl sm:text-2xl font-semibold text-[#171717] tabular-nums">
                {formatINR(candle.price)}
              </span>
              {hasSale && discountPct > 0 && (
                <span className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.08em] text-[#064E3B] uppercase tabular-nums">
                  · {discountPct}% OFF
                </span>
              )}
            </div>
            <span className="font-sans text-[11px] text-[#171717] tabular-nums">
              {candle.specs.netWeight.split('/')[0].trim()} · {candle.specs.burnTime}
            </span>
          </div>

          {/* Compact Tactile Variant Selector Pills */}
          {candle.fragranceVariants && candle.fragranceVariants.length > 0 && (
            <div className="pt-2 border-t border-[#D8C3A5]">
              <div className="flex items-center justify-between text-[11px] mb-1.5">
                <span className="font-sans font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                  Variant
                </span>
                <span className="font-sans font-semibold text-[#171717] truncate max-w-[65%]">
                  {selectedFragrance}
                </span>
              </div>
              <div className="flex overflow-x-auto no-scrollbar gap-2 pb-0.5">
                {candle.fragranceVariants.map((variant, idx) => {
                  const isSelected = selectedFragrance === variant;
                  return (
                    <button
                      key={`m-var-${variant}`}
                      type="button"
                      onClick={() => handleSelectVariant(variant, idx)}
                      aria-pressed={isSelected}
                      className={`shrink-0 min-h-[34px] px-3 inline-flex items-center gap-1.5 border font-sans text-[11px] font-semibold tracking-[0.04em] uppercase cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] border-[#171717] text-[#171717]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rounded-full border ${
                          isSelected
                            ? 'bg-[#D8C3A5] border-[#FFFFFF]'
                            : idx % 2 === 0
                              ? 'bg-[#064E3B] border-[#171717]'
                              : 'bg-[#D8C3A5] border-[#171717]'
                        }`}
                      />
                      <span>{variant}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Compact Mobile Trust Line */}
          <div className="pt-2 border-t border-[#D8C3A5] flex items-center justify-between gap-1.5 text-[10px] font-sans font-semibold text-[#171717] tracking-[0.03em]">
            <span>100% Hand-Poured</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#064E3B]">Razorpay &amp; COD</span>
            <span aria-hidden="true">·</span>
            <span>Free Prepaid Ship</span>
          </div>
        </div>

        {/* 3. Compact Tabbed Details (Overview | Specifications | Care Guide) */}
        <div className="mt-3 mx-3 bg-[#FFFFFF] border border-[#171717]">
          <div
            role="tablist"
            aria-label="Product details tabs"
            className="grid grid-cols-3 border-b border-[#171717] divide-x divide-[#171717]"
          >
            {(
              [
                { id: 'overview', label: 'Overview' },
                { id: 'specs', label: 'Specifications' },
                { id: 'care', label: 'Care Guide' },
              ] as const
            ).map((tab) => {
              const active = mobileTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileTab(tab.id)}
                  className={`min-h-[42px] px-2 font-sans text-[11px] font-semibold tracking-[0.06em] uppercase cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#064E3B] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#171717] active:bg-[#D8C3A5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-4">
            {mobileTab === 'overview' && (
              <div className="space-y-4">
                {candle.tagline && (
                  <p className="font-serif italic text-base text-[#064E3B] leading-snug">
                    {candle.tagline}
                  </p>
                )}

                <div className="space-y-2.5 font-sans text-xs sm:text-sm leading-relaxed text-[#171717]">
                  {candle.description.map((paragraph, idx) => (
                    <p key={`m-desc-${idx}`}>{paragraph}</p>
                  ))}
                </div>

                {/* Scent Pyramid Summary */}
                <div className="pt-3 border-t border-[#D8C3A5] space-y-2">
                  <p className="font-sans text-[10px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                    Fragrance Notes — {candle.fragrance ?? candle.scentSummary}
                  </p>
                  <dl className="grid grid-cols-1 gap-2">
                    <div className="p-2.5 bg-[#D8C3A5] border border-[#171717]">
                      <dt className="font-sans text-[10px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                        Top Notes
                      </dt>
                      <dd className="mt-0.5 font-sans text-xs text-[#171717]">
                        {candle.scentPyramid.top}
                      </dd>
                    </div>
                    <div className="p-2.5 bg-[#D8C3A5] border border-[#171717]">
                      <dt className="font-sans text-[10px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                        Heart Notes
                      </dt>
                      <dd className="mt-0.5 font-sans text-xs text-[#171717]">
                        {candle.scentPyramid.heart}
                      </dd>
                    </div>
                    <div className="p-2.5 bg-[#D8C3A5] border border-[#171717]">
                      <dt className="font-sans text-[10px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                        Base Notes
                      </dt>
                      <dd className="mt-0.5 font-sans text-xs text-[#171717]">
                        {candle.scentPyramid.base}
                      </dd>
                    </div>
                  </dl>
                </div>

                {candle.highlights.length > 0 && (
                  <ul className="pt-3 border-t border-[#D8C3A5] space-y-1.5">
                    {candle.highlights.map((item, idx) => (
                      <li
                        key={`m-hl-${item}`}
                        className="flex items-baseline gap-2 font-sans text-xs text-[#171717] leading-relaxed"
                      >
                        <span className="font-semibold text-[#064E3B] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {mobileTab === 'specs' && (
              <dl className="divide-y divide-[#D8C3A5] text-xs">
                {fullSpecificationRows.map((row) => (
                  <div key={`m-spec-${row.label}`} className="py-2.5 grid grid-cols-12 gap-2">
                    <dt className="col-span-5 font-sans font-semibold text-[#064E3B]">
                      {row.label}
                    </dt>
                    <dd className="col-span-7 font-sans text-[#171717] leading-snug tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {mobileTab === 'care' && (
              <div className="space-y-4">
                {fullCareInstructions.map((group, groupIdx) => (
                  <div key={`m-care-${group.title ?? groupIdx}`} className="space-y-2">
                    {group.title && (
                      <p className="font-sans text-[10px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                        {group.title}
                      </p>
                    )}
                    <ul className="space-y-2">
                      {group.items.map((step, idx) => (
                        <li
                          key={`m-care-step-${groupIdx}-${idx}`}
                          className="flex items-baseline gap-2.5 font-sans text-xs leading-relaxed text-[#171717]"
                        >
                          <span className="font-semibold text-[#064E3B] tabular-nums shrink-0">
                            0{idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {candle.artisanNote && (
                  <p className="p-3 bg-[#D8C3A5] border border-[#171717] font-sans text-xs leading-relaxed text-[#171717]">
                    <strong className="text-[#064E3B] uppercase tracking-[0.06em]">
                      Artisan Note:{' '}
                    </strong>
                    {candle.artisanNote}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 4. Persistent Sticky Bottom Action Bar on Mobile */}
        <div className="no-print fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[#FFFFFF] border-t border-[#171717] px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center gap-2">
            {/* Compact Quantity Stepper (- 1 +) */}
            <div
              className="inline-flex items-center border border-[#171717] bg-[#FFFFFF] shrink-0"
              aria-label="Mobile quantity selector"
            >
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-[42px] flex items-center justify-center text-[#171717] active:bg-[#D8C3A5] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
              <span className="w-6 text-center font-sans text-xs font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="w-8 h-[42px] flex items-center justify-center text-[#171717] active:bg-[#D8C3A5] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Add to Bag Button */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!available}
              className={`flex-1 min-w-0 min-h-[44px] px-2 border font-sans text-[11px] font-semibold tracking-[0.06em] uppercase flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${
                !available
                  ? 'bg-[#D8C3A5] border-[#171717] text-[#171717] cursor-not-allowed'
                  : 'border-[#171717] bg-[#FFFFFF] text-[#171717] cursor-pointer active:bg-[#D8C3A5]'
              }`}
            >
              {addedFeedback ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <span>Add to Bag</span>
              )}
            </button>

            {/* Buy Now Button */}
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={!available}
              className={`flex-1 min-w-0 min-h-[44px] px-2 border font-sans text-[11px] font-semibold tracking-[0.06em] uppercase flex items-center justify-center whitespace-nowrap transition-colors ${
                !available
                  ? 'bg-[#D8C3A5] border-[#171717] text-[#171717] cursor-not-allowed'
                  : 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF] cursor-pointer active:bg-[#171717] active:border-[#171717]'
              }`}
            >
              {available ? 'Buy Now' : 'Sold Out'}
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================================
       * DESKTOP-ONLY (lg+) PRODUCT DETAIL LAYOUT — 100% UNCHANGED
       * =================================================================== */}
      <section className="hidden lg:block max-w-[1280px] mx-auto px-8 pt-8 space-y-8">
        {/* 1. TOP SECTION — UNCROPPED SWIPEABLE PRODUCT IMAGE + PURCHASE CARD */}
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* LEFT: Uncropped 3:4 Touch-Swipe Image Slider (object-contain, zero clipping) */}
          <div className="col-span-6 bg-[#FFFFFF] border border-[#171717] p-4">
            <div className="relative w-full aspect-[3/4] bg-[#D8C3A5] border border-[#171717]">
              <div
                ref={desktopCarouselRef}
                onScroll={() => handleCarouselScroll(desktopCarouselRef)}
                role="region"
                aria-roledescription="carousel"
                aria-label={`${candle.name} product images`}
                className="w-full h-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
              >
                {galleryFrames.map((frame, index) => (
                  <div
                    key={`${frame.label}-${index}`}
                    className="w-full h-full shrink-0 snap-center snap-always bg-[#D8C3A5] flex items-center justify-center"
                  >
                    {frame.type === 'photo' ? (
                      <CandleArtwork
                        candle={candle}
                        imageOverride={frame.src}
                        compact
                        fit="contain"
                      />
                    ) : (
                      <CandleArtwork candle={candle} compact fit="contain" />
                    )}
                  </div>
                ))}
              </div>

              {/* Small Pagination Dots overlaid cleanly near bottom center */}
              {galleryFrames.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Product image pagination"
                  className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2.5 py-1 bg-[#FFFFFF]/90 border border-[#171717]"
                >
                  {galleryFrames.map((frame, index) => {
                    const isActive = index === activeSlide;
                    return (
                      <button
                        key={`${frame.label}-dot-${index}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View image ${index + 1} of ${galleryFrames.length}`}
                        onClick={() => scrollToSlide(index, 'desktop')}
                        className="min-w-[18px] min-h-[18px] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#064E3B]"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all duration-200 ${
                            isActive
                              ? 'w-4 bg-[#064E3B]'
                              : 'w-1.5 bg-[#D8C3A5] border border-[#171717]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Purchase Controls Card */}
          <div className="col-span-6 bg-[#FFFFFF] border border-[#171717] p-8 space-y-5">
            <div>
              <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                {candle.collection}
                {candle.productType ? ` · ${candle.productType}` : ''}
              </p>

              <h1 className="mt-2 font-serif font-semibold text-4xl tracking-tight leading-[1.12] text-[#171717]">
                {candle.name}
              </h1>

              {candle.tagline && (
                <p className="mt-2 font-serif italic text-lg leading-relaxed text-[#171717]">
                  {candle.tagline}
                </p>
              )}
            </div>

            {/* Product Price */}
            <div className="py-4 border-y border-[#171717] flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2.5">
                {hasSale && originalPrice && (
                  <span className="font-sans text-base text-[#171717]/60 line-through tabular-nums">
                    {formatINR(originalPrice)}
                  </span>
                )}
                <span className="font-sans text-3xl font-semibold text-[#171717] tabular-nums">
                  {formatINR(candle.price)}
                </span>
                {hasSale && discountPct > 0 && (
                  <span className="font-sans text-xs font-semibold tracking-[0.08em] text-[#064E3B] uppercase tabular-nums">
                    · {discountPct}% OFF
                  </span>
                )}
              </div>
              <span className="font-sans text-xs font-semibold text-[#064E3B]">
                {available ? 'Incl. of all taxes (18% GST)' : 'Out of Stock'}
              </span>
            </div>

            {/* Variant Swatches (if applicable) */}
            {candle.fragranceVariants && candle.fragranceVariants.length > 0 && (
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-sans font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                    Fragrance Variant
                  </span>
                  <span className="font-sans font-semibold text-[#171717]">
                    {selectedFragrance}
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {candle.fragranceVariants.map((variant, idx) => {
                    const isSelected = selectedFragrance === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => handleSelectVariant(variant, idx)}
                        aria-pressed={isSelected}
                        className={`min-h-[42px] px-3.5 inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.06em] uppercase border cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                          isSelected
                            ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#D8C3A5]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-2.5 h-2.5 rounded-full border ${
                            isSelected
                              ? 'bg-[#D8C3A5] border-[#FFFFFF]'
                              : idx % 2 === 0
                                ? 'bg-[#064E3B] border-[#171717]'
                                : 'bg-[#D8C3A5] border-[#171717]'
                          }`}
                        />
                        <span>{variant}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Stepper (- 1 +) */}
            <div className="flex items-center justify-between">
              <span className="font-sans text-xs font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                Quantity
              </span>
              <div
                className="inline-flex items-center border border-[#171717] bg-[#FFFFFF]"
                aria-label="Quantity selector"
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#171717] hover:bg-[#D8C3A5] transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" strokeWidth={1.6} />
                </button>
                <span className="w-10 text-center font-sans text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#171717] hover:bg-[#D8C3A5] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>

            {/* Add to Cart + Buy Now Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!available}
                className={`min-h-[48px] px-5 border font-sans text-xs font-semibold tracking-[0.1em] uppercase flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                  !available
                    ? 'bg-[#D8C3A5] border-[#171717] text-[#171717] cursor-not-allowed'
                    : 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF] cursor-pointer hover:bg-[#171717] hover:border-[#171717]'
                }`}
              >
                {!available ? (
                  <span>Out of Stock</span>
                ) : addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <span className="tabular-nums">
                    Add to Cart — {formatINR(candle.price * quantity)}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!available}
                className={`min-h-[48px] px-5 border font-sans text-xs font-semibold tracking-[0.1em] uppercase flex items-center justify-center transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                  !available
                    ? 'bg-[#FFFFFF] border-[#171717] text-[#171717]/50 cursor-not-allowed'
                    : 'bg-[#171717] border-[#171717] text-[#FFFFFF] cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B]'
                }`}
              >
                Buy Now
              </button>
            </div>

            <p className="font-sans text-xs text-[#171717] leading-relaxed pt-2 border-t border-[#D8C3A5]">
              Complimentary Pan-India shipping above{' '}
              <strong className="tabular-nums">{formatINR(FREE_SHIPPING_THRESHOLD_INR)}</strong> ·
              Razorpay (UPI, Cards, NetBanking) &amp; Cash on Delivery accepted.
            </p>
          </div>
        </div>

        {/* 2. UNDERNEATH THE IMAGES — FULL, COMPLETE PRODUCT DETAILS (DESKTOP UNCHANGED) */}
        <div className="bg-[#FFFFFF] border border-[#171717] p-10 space-y-8">
          {/* A. Full Product Description */}
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
              About This Creation
            </p>
            <h2 className="mt-1 font-serif font-semibold text-3xl text-[#171717]">
              Full Product Description
            </h2>
            <div className="mt-4 space-y-4 font-sans text-[15px] leading-[1.85] text-[#171717]">
              {candle.description.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {candle.highlights.length > 0 && (
              <ul className="mt-5 pt-5 border-t border-[#D8C3A5] grid grid-cols-2 gap-3">
                {candle.highlights.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 font-sans text-sm leading-relaxed text-[#171717]"
                  >
                    <span className="font-sans text-xs font-semibold text-[#064E3B] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {candle.artisanNote && (
              <p className="mt-5 p-4 bg-[#D8C3A5] border border-[#171717] font-sans text-sm leading-relaxed text-[#171717]">
                <strong className="text-[#064E3B] uppercase tracking-[0.08em]">
                  Artisan Note:{' '}
                </strong>
                {candle.artisanNote}
              </p>
            )}
          </div>

          {/* B. Fragrance Notes (Top, Heart, Base) */}
          <div className="pt-8 border-t border-[#171717]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
              Olfactory Pyramid
            </p>
            <h2 className="mt-1 font-serif font-semibold text-3xl text-[#171717]">
              Fragrance Notes
            </h2>
            <p className="mt-2 font-sans text-sm text-[#171717]">
              <strong className="text-[#064E3B]">Signature Accord: </strong>
              {candle.fragrance ?? candle.scentSummary}
            </p>

            <dl className="mt-4 grid grid-cols-3 gap-4">
              <div className="p-4 bg-[#D8C3A5] border border-[#171717]">
                <dt className="font-sans text-xs font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                  Top Notes
                </dt>
                <dd className="mt-1.5 font-sans text-sm leading-relaxed text-[#171717]">
                  {candle.scentPyramid.top}
                </dd>
              </div>
              <div className="p-4 bg-[#D8C3A5] border border-[#171717]">
                <dt className="font-sans text-xs font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                  Heart Notes
                </dt>
                <dd className="mt-1.5 font-sans text-sm leading-relaxed text-[#171717]">
                  {candle.scentPyramid.heart}
                </dd>
              </div>
              <div className="p-4 bg-[#D8C3A5] border border-[#171717]">
                <dt className="font-sans text-xs font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                  Base Notes
                </dt>
                <dd className="mt-1.5 font-sans text-sm leading-relaxed text-[#171717]">
                  {candle.scentPyramid.base}
                </dd>
              </div>
            </dl>
          </div>

          {/* C. Complete Dimensions, Weight & Specifications */}
          <div className="pt-8 border-t border-[#171717]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
              Technical Specifications
            </p>
            <h2 className="mt-1 font-serif font-semibold text-3xl text-[#171717]">
              Dimensions, Weight &amp; Specifications
            </h2>

            <dl className="mt-4 border-t border-[#171717] divide-y divide-[#D8C3A5]">
              {fullSpecificationRows.map((row) => (
                <div
                  key={row.label}
                  className="py-3 grid grid-cols-12 gap-4 text-sm"
                >
                  <dt className="col-span-4 font-sans font-semibold text-[#064E3B]">
                    {row.label}
                  </dt>
                  <dd className="col-span-8 font-sans text-[#171717] leading-relaxed tabular-nums">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* D. Complete Candle Care & Safety */}
          <div className="pt-8 border-t border-[#171717]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
              Burn Ritual &amp; Longevity
            </p>
            <h2 className="mt-1 font-serif font-semibold text-3xl text-[#171717]">
              Candle Care &amp; Safety
            </h2>

            <div className="mt-4 space-y-5">
              {fullCareInstructions.map((group, groupIdx) => (
                <div key={group.title ?? groupIdx} className="space-y-2.5">
                  {group.title && (
                    <h3 className="font-sans text-xs font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                      {group.title}
                    </h3>
                  )}
                  <ul className="space-y-2.5">
                    {group.items.map((step, idx) => (
                      <li
                        key={`${groupIdx}-${idx}`}
                        className="flex items-baseline gap-3 font-sans text-sm leading-relaxed text-[#171717]"
                      >
                        <span className="font-sans text-xs font-semibold text-[#064E3B] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RELATED CREATIONS (2-Col Mobile Grid with compact gap-2.5, Desktop 4-Col unchanged) */}
      <section className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 mt-8 lg:mt-12 pt-7 lg:pt-10 border-t border-[#171717]">
        <div className="flex items-center justify-between gap-4 mb-4 lg:mb-6">
          <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
            You May Also Love
          </h2>
          <button
            type="button"
            onClick={onBack}
            className="min-h-[38px] lg:min-h-[42px] px-3.5 lg:px-4 bg-[#FFFFFF] border border-[#171717] font-sans text-[11px] lg:text-xs font-semibold tracking-[0.08em] uppercase text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
          {relatedCandles.map((related) => (
            <ProductCard
              key={related.id}
              candle={related}
              onSelect={onSelectCandle}
              onQuickAdd={(item) =>
                onAddToCart(item, 1, item.fragranceVariants?.[0], {
                  openCart: true,
                  startCheckout: false,
                })
              }
            />
          ))}
        </div>
      </section>
    </div>
  );
}
