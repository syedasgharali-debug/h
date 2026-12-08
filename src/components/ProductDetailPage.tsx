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
  const [selectedFragrance, setSelectedFragrance] = useState<string | undefined>(
    candle.fragranceVariants?.[0]
  );

  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuantity(1);
    setAddedFeedback(false);
    setActiveSlide(0);
    setSelectedFragrance(candle.fragranceVariants?.[0]);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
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

  const scrollToSlide = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const bounded = Math.max(0, Math.min(galleryFrames.length - 1, index));
    el.scrollTo({ left: bounded * el.clientWidth, behavior: 'smooth' });
    setActiveSlide(bounded);
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (nextIdx !== activeSlide && nextIdx >= 0 && nextIdx < galleryFrames.length) {
      setActiveSlide(nextIdx);
    }
  };

  const handleSelectVariant = (variant: string, variantIdx: number) => {
    setSelectedFragrance(variant);
    if (galleryFrames.length > 1) {
      scrollToSlide(variantIdx % galleryFrames.length);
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
    <div className="bg-[#D8C3A5] text-[#171717] pb-16">
      {/* Slim Top Breadcrumb Bar */}
      <div className="bg-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-4 text-xs">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] inline-flex items-center gap-2 text-[#171717] hover:text-[#064E3B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-sans font-semibold tracking-[0.06em]">Back to Shop</span>
          </button>

          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-[#171717]">
            <span>GLORYA</span>
            <span aria-hidden="true">/</span>
            <span>{candle.collection}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#064E3B] font-semibold">{candle.name}</span>
          </nav>
        </div>
      </div>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6 sm:space-y-8">
        {/* 1. TOP SECTION — UNCROPPED SWIPEABLE PRODUCT IMAGE + PURCHASE CARD */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-8 items-start">
          {/* LEFT / TOP: Uncropped 3:4 Touch-Swipe Image Slider (object-contain, zero clipping) */}
          <div className="md:col-span-6 lg:col-span-6 bg-[#FFFFFF] border border-[#171717] p-3 sm:p-4">
            <div className="relative w-full aspect-[3/4] bg-[#D8C3A5] border border-[#171717]">
              <div
                ref={carouselRef}
                onScroll={handleCarouselScroll}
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
                        onClick={() => scrollToSlide(index)}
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

          {/* RIGHT / BELOW: Purchase Controls Card */}
          <div className="md:col-span-6 lg:col-span-6 bg-[#FFFFFF] border border-[#171717] p-5 sm:p-7 lg:p-8 space-y-5">
            <div>
              <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                {candle.collection}
                {candle.productType ? ` · ${candle.productType}` : ''}
              </p>

              <h1 className="mt-2 font-serif font-semibold text-3xl sm:text-4xl tracking-tight leading-[1.12] text-[#171717]">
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
              <div className="flex items-baseline gap-2.5">
                <span className="font-sans text-2xl sm:text-3xl font-semibold text-[#171717] tabular-nums">
                  {formatINR(candle.price)}
                </span>
                {hasSale && originalPrice && (
                  <span className="font-sans text-sm text-[#171717]/60 line-through tabular-nums">
                    {formatINR(originalPrice)}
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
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
              PhonePe UPI &amp; Cash on Delivery accepted.
            </p>
          </div>
        </div>

        {/* 2. UNDERNEATH THE IMAGES — FULL, COMPLETE PRODUCT DETAILS (ZERO TRUNCATION) */}
        <div className="bg-[#FFFFFF] border border-[#171717] p-5 sm:p-8 lg:p-10 space-y-8">
          {/* A. Full Product Description */}
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
              About This Creation
            </p>
            <h2 className="mt-1 font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
              Full Product Description
            </h2>
            <div className="mt-4 space-y-4 font-sans text-sm sm:text-[15px] leading-[1.85] text-[#171717]">
              {candle.description.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {candle.highlights.length > 0 && (
              <ul className="mt-5 pt-5 border-t border-[#D8C3A5] grid grid-cols-1 md:grid-cols-2 gap-3">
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
              <p className="mt-5 p-4 bg-[#D8C3A5] border border-[#171717] font-sans text-xs sm:text-sm leading-relaxed text-[#171717]">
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
            <h2 className="mt-1 font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
              Fragrance Notes
            </h2>
            <p className="mt-2 font-sans text-sm text-[#171717]">
              <strong className="text-[#064E3B]">Signature Accord: </strong>
              {candle.fragrance ?? candle.scentSummary}
            </p>

            <dl className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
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
            <h2 className="mt-1 font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
              Dimensions, Weight &amp; Specifications
            </h2>

            <dl className="mt-4 border-t border-[#171717] divide-y divide-[#D8C3A5]">
              {fullSpecificationRows.map((row) => (
                <div
                  key={row.label}
                  className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                >
                  <dt className="sm:col-span-4 font-sans font-semibold text-[#064E3B]">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-8 font-sans text-[#171717] leading-relaxed tabular-nums">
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
            <h2 className="mt-1 font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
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

      {/* RELATED CREATIONS (2-Col Mobile Grid of Uncropped 3:4 3-Element Cards) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-10 border-t border-[#171717]">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
            You May Also Love
          </h2>
          <button
            type="button"
            onClick={onBack}
            className="min-h-[42px] px-4 bg-[#FFFFFF] border border-[#171717] font-sans text-xs font-semibold tracking-[0.08em] uppercase text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {relatedCandles.map((related) => (
            <ProductCard
              key={related.id}
              candle={related}
              onSelect={onSelectCandle}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
