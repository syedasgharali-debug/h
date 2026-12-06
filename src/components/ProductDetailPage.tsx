import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus } from 'lucide-react';
import { Candle, CANDLES, formatINR } from '../data/candles';
import { FREE_SHIPPING_THRESHOLD_INR } from '../data/orders';
import { ManagedCandle } from '../data/storeState';
import { CandleArtwork, CandleBlueprintView } from './CandleArtwork';
import { CareTabs } from './CareTabs';
import { ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  candle: ManagedCandle | Candle;
  allCandles?: ManagedCandle[];
  onBack: () => void;
  onSelectCandle: (candle: Candle) => void;
  onAddToCart: (candle: Candle, quantity: number, selectedFragrance?: string) => void;
}

type GalleryFrame =
  | { type: 'photo'; src: string; label: string }
  | { type: 'studio'; label: string }
  | { type: 'blueprint'; label: string };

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
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [selectedFragrance, setSelectedFragrance] = useState<string | undefined>(
    candle.fragranceVariants?.[0]
  );

  useEffect(() => {
    setQuantity(1);
    setAddedFeedback(false);
    setActiveFrameIndex(0);
    setSelectedFragrance(candle.fragranceVariants?.[0]);
  }, [candle.id, candle.fragranceVariants]);

  const galleryFrames = useMemo<GalleryFrame[]>(() => {
    const frames: GalleryFrame[] = [];
    if (candle.galleryImages && candle.galleryImages.length > 0) {
      candle.galleryImages.forEach((src, idx) => {
        const defaultLabels = ['Studio View', 'Editorial View', 'Detail View'];
        const label = candle.galleryLabels?.[idx] ?? defaultLabels[idx] ?? `View ${idx + 1}`;
        frames.push({
          type: 'photo',
          src,
          label,
        });
      });
    } else {
      frames.push({ type: 'studio', label: 'Studio Study' });
    }
    frames.push({ type: 'blueprint', label: 'Architecture' });
    return frames;
  }, [candle]);

  const activeFrame = galleryFrames[activeFrameIndex] ?? galleryFrames[0];

  const specificationRows = useMemo<{ label: string; value: string }[]>(() => {
    if (candle.specRows && candle.specRows.length > 0) {
      return candle.specRows;
    }
    return [
      { label: 'Burn Time', value: candle.specs.burnTime },
      { label: 'Wax Blend', value: candle.specs.wax },
      { label: 'Wick', value: candle.specs.wick },
      { label: 'Net Weight', value: candle.specs.netWeight },
      { label: 'Vessel', value: candle.specs.vessel },
      { label: 'Dimensions', value: candle.specs.dimensions },
    ];
  }, [candle]);

  const relatedCandles = useMemo(() => {
    const source = allCandles && allCandles.length > 0 ? allCandles : CANDLES;
    const sameCollection = source.filter(
      (item) => item.collection === candle.collection && item.id !== candle.id
    );
    const otherCollections = source.filter(
      (item) => item.collection !== candle.collection && item.id !== candle.id
    );
    return [...sameCollection, ...otherCollections].slice(0, 3);
  }, [candle, allCandles]);

  const handleAdd = () => {
    onAddToCart(candle, quantity, selectedFragrance);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div className="bg-[#D8C3A5] text-[#171717] pb-24 md:pb-16">
      {/* Top Breadcrumb Navigation Bar */}
      <div className="bg-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-2 flex items-center justify-between gap-4 text-xs">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] inline-flex items-center gap-2 text-[#171717] hover:text-[#064E3B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
            <span className="tracking-[0.06em]">Back to Catalogue</span>
          </button>

          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-[#171717]">
            <span>GLORYA</span>
            <span aria-hidden="true">/</span>
            <span>{candle.collection}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#064E3B] font-medium">{candle.name}</span>
          </nav>
        </div>
      </div>

      {/* SECTION 1: BALANCED PRODUCT HERO (Matched Height Left Photo & Right Summary — Zero Scroll Next to Image) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-10 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#171717] bg-[#FFFFFF]">
          {/* Left Half: Product Photo & Gallery View Switcher */}
          <div className="lg:col-span-6 bg-[#D8C3A5] border-b lg:border-b-0 lg:border-r border-[#171717] flex flex-col">
            <div className="w-full aspect-square sm:aspect-[4/4] lg:aspect-[5/4] flex-1 bg-[#D8C3A5] overflow-hidden">
              {activeFrame.type === 'photo' && (
                <CandleArtwork candle={candle} imageOverride={activeFrame.src} />
              )}
              {activeFrame.type === 'studio' && <CandleArtwork candle={candle} />}
              {activeFrame.type === 'blueprint' && <CandleBlueprintView candle={candle} />}
            </div>

            {galleryFrames.length > 1 && (
              <div className="px-4 py-3 bg-[#FFFFFF] border-t border-[#171717] flex items-center gap-2 overflow-x-auto no-scrollbar">
                {galleryFrames.map((frame, index) => {
                  const isSelected = index === activeFrameIndex;
                  return (
                    <button
                      key={frame.label}
                      type="button"
                      onClick={() => setActiveFrameIndex(index)}
                      className={`min-h-[40px] px-4 text-xs font-medium tracking-[0.06em] uppercase border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF]'
                      }`}
                    >
                      {frame.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Half: Matched-Height Essential Purchase Summary */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 bg-[#FFFFFF] flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.1em] text-[#171717]">
                <span className="tabular-nums">NO. {candle.number}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#064E3B] font-semibold uppercase">
                  {candle.collection}
                </span>
                {candle.productType && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{candle.productType}</span>
                  </>
                )}
              </div>

              <h1 className="mt-3 font-serif font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.08] text-[#171717]">
                {candle.name}
              </h1>

              <p className="mt-2.5 font-serif italic text-lg sm:text-xl leading-relaxed text-[#171717]">
                {candle.tagline}
              </p>

              {/* Price & Availability Bar */}
              <div className="mt-5 py-4 border-y border-[#171717] flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <span className="text-2xl sm:text-3xl font-semibold text-[#171717] tabular-nums">
                    {formatINR(candle.price)}
                  </span>
                  <span className="ml-2 text-xs text-[#171717]">
                    Incl. of all taxes (18% GST)
                  </span>
                </div>
                <span className="text-xs font-semibold tracking-[0.08em] text-[#064E3B] uppercase">
                  In Stock
                </span>
              </div>

              {/* Concise Summary */}
              <p className="mt-5 text-sm leading-[1.7] text-[#171717]">
                {candle.shortSummary ?? candle.description[0]}
              </p>

              {/* Compact Key Scent Notes Strip */}
              <div className="mt-5 pt-4 border-t border-[#171717]">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
                  {candle.fragrance ? `FRAGRANCE · ${candle.fragrance.toUpperCase()}` : 'KEY SCENT NOTES'}
                </p>
                <p className="mt-1.5 text-sm text-[#171717]">{candle.scentSummary}</p>

                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="p-3 bg-[#D8C3A5] border border-[#171717]">
                    <dt className="text-[10px] font-semibold tracking-[0.08em] text-[#171717]">
                      TOP NOTES
                    </dt>
                    <dd className="mt-1 text-xs text-[#171717]">{candle.scentPyramid.top}</dd>
                  </div>
                  <div className="p-3 bg-[#D8C3A5] border border-[#171717]">
                    <dt className="text-[10px] font-semibold tracking-[0.08em] text-[#171717]">
                      HEART NOTES
                    </dt>
                    <dd className="mt-1 text-xs text-[#171717]">{candle.scentPyramid.heart}</dd>
                  </div>
                  <div className="p-3 bg-[#D8C3A5] border border-[#171717]">
                    <dt className="text-[10px] font-semibold tracking-[0.08em] text-[#171717]">
                      BASE NOTES
                    </dt>
                    <dd className="mt-1 text-xs text-[#171717]">{candle.scentPyramid.base}</dd>
                  </div>
                </dl>

                {candle.fragranceVariants && candle.fragranceVariants.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-[#171717]">
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
                      SELECT FRAGRANCE OPTION
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      {candle.fragranceVariants.map((variant) => {
                        const isSelected = selectedFragrance === variant;
                        return (
                          <button
                            key={variant}
                            type="button"
                            onClick={() => setSelectedFragrance(variant)}
                            aria-pressed={isSelected}
                            className={`min-h-[42px] px-5 text-xs font-medium tracking-[0.08em] uppercase border cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                                : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF]'
                            }`}
                          >
                            {variant}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Purchase Action Footer aligned cleanly with bottom of product image */}
            <div className="pt-5 border-t border-[#171717]">
              <div className="flex flex-col sm:flex-row items-stretch gap-3">
                <div className="inline-flex items-center justify-between sm:justify-start border border-[#171717] bg-[#FFFFFF]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="min-w-[44px] min-h-[48px] flex items-center justify-center text-[#171717] hover:bg-[#D8C3A5] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" strokeWidth={1.25} />
                  </button>
                  <span className="w-12 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="min-w-[44px] min-h-[48px] flex items-center justify-center text-[#171717] hover:bg-[#D8C3A5] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" strokeWidth={1.25} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={!available}
                  className={`w-full sm:flex-1 min-h-[48px] px-6 border text-xs font-semibold tracking-[0.1em] flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                    !available
                      ? 'bg-[#D8C3A5] border-[#171717] text-[#171717] cursor-not-allowed'
                      : 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF] cursor-pointer hover:bg-[#171717] hover:border-[#171717]'
                  }`}
                >
                  {!available ? (
                    <span>CURRENTLY OUT OF STOCK</span>
                  ) : addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                      <span>ADDED TO BAG</span>
                    </>
                  ) : (
                    <span className="tabular-nums">
                      ADD TO BAG — {formatINR(candle.price * quantity)}
                      {hasSale && originalPrice ? ` (MRP ${formatINR(originalPrice * quantity)})` : ''}
                    </span>
                  )}
                </button>
              </div>

              <p className="mt-3 text-xs text-[#171717]">
                Complimentary Pan-India courier above {formatINR(FREE_SHIPPING_THRESHOLD_INR)} · PhonePe UPI & Cash on Delivery accepted.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ALL DETAILED PRODUCT CONTENT BELOW THE HERO SECTION */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mt-8 sm:mt-10 space-y-8">
        {/* Full Description + Product Highlights Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#171717] bg-[#FFFFFF]">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-[#171717]">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
              ABOUT THIS CREATION
            </p>
            <h2 className="mt-2 font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
              Description
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-[1.85] text-[#171717]">
              {candle.description.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-[#FFFFFF]">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
              KEY ATTRIBUTES
            </p>
            <h2 className="mt-2 font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
              Product Highlights
            </h2>
            <ul className="mt-4 divide-y divide-[#171717] border-y border-[#171717]">
              {candle.highlights.map((item, idx) => (
                <li key={item} className="py-3 flex items-baseline gap-3.5 text-sm text-[#171717]">
                  <span className="text-xs font-semibold text-[#064E3B] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full-Width Product Specifications Table */}
        <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b border-[#171717]">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
                TECHNICAL DOSSIER
              </p>
              <h2 className="mt-1.5 font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
                Product Specifications
              </h2>
            </div>
            <span className="text-xs text-[#171717] tabular-nums">
              {specificationRows.length} Specifications
            </span>
          </div>

          <div className="mt-6 overflow-x-auto border border-[#171717]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#171717] text-[#FFFFFF] text-[11px] tracking-[0.12em] uppercase">
                  <th
                    scope="col"
                    className="w-2/5 sm:w-1/3 px-4 sm:px-6 py-3.5 font-semibold border-r border-[#D8C3A5]"
                  >
                    Field
                  </th>
                  <th scope="col" className="px-4 sm:px-6 py-3.5 font-semibold">
                    Specification
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717] text-sm">
                {specificationRows.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={idx % 2 === 0 ? 'bg-[#FFFFFF]' : 'bg-[#D8C3A5]'}
                  >
                    <th
                      scope="row"
                      className="px-4 sm:px-6 py-3.5 text-xs font-semibold tracking-[0.06em] text-[#064E3B] uppercase border-r border-[#171717] align-top"
                    >
                      {row.label}
                    </th>
                    <td className="px-4 sm:px-6 py-3.5 text-sm font-medium text-[#171717] tabular-nums">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Full-Width Care Instructions */}
        <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-8 lg:p-10">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
            RITUAL & SAFETY
          </p>
          <h2 className="mt-1.5 font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
            Care Instructions
          </h2>

          {candle.careList && candle.careList.length > 0 ? (
            <>
              <ol
                className={`mt-5 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#171717] ${
                  candle.careList.length === 3
                    ? 'lg:grid-cols-3'
                    : candle.careList.length === 5
                      ? 'lg:grid-cols-5'
                      : 'lg:grid-cols-4'
                }`}
              >
                {candle.careList.map((instruction, idx) => (
                  <li
                    key={instruction}
                    className="p-5 border-r border-b border-[#171717] bg-[#D8C3A5] flex flex-col justify-between gap-3"
                  >
                    <span className="text-xs font-semibold tracking-[0.1em] text-[#064E3B] tabular-nums">
                      STEP 0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-[#171717] font-medium">
                      {instruction}
                    </p>
                  </li>
                ))}
              </ol>

              {candle.artisanNote && (
                <div className="mt-5 p-4 bg-[#FFFFFF] border border-[#171717] flex flex-col sm:flex-row sm:items-center gap-2 text-xs text-[#171717]">
                  <span className="font-semibold tracking-[0.1em] text-[#064E3B] uppercase shrink-0">
                    ARTISAN NOTE:
                  </span>
                  <span>{candle.artisanNote}</span>
                </div>
              )}
            </>
          ) : (
            <div className="mt-5">
              <CareTabs tabs={candle.careTabs} />
            </div>
          )}
        </div>

        {/* Full-Width Shipping, Delivery & Returns Information */}
        <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-8 lg:p-10">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
            CLIENT ASSURANCE
          </p>
          <h2 className="mt-1.5 font-serif font-semibold text-2xl sm:text-3xl tracking-tight text-[#171717]">
            Shipping, Delivery & Returns
          </h2>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#171717]">
            <div className="p-5 border-r border-b border-[#171717] bg-[#D8C3A5]">
              <p className="text-[11px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                01 · PAN-INDIA DISPATCH
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#171717]">
                Complimentary insured Pan-India courier on orders above{' '}
                <strong className="tabular-nums">{formatINR(FREE_SHIPPING_THRESHOLD_INR)}</strong>.
                Standard delivery fee of ₹199 applies on orders below the threshold.
              </p>
            </div>
            <div className="p-5 border-r border-b border-[#171717] bg-[#FFFFFF]">
              <p className="text-[11px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                02 · PAYMENT & GST INVOICE
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#171717]">
                Pay securely via PhonePe UPI, QR, Card, or Cash on Delivery (COD). Every order includes a downloadable 18% GST Tax Invoice (CGST 9% + SGST 9%).
              </p>
            </div>
            <div className="p-5 border-r border-b border-[#171717] bg-[#D8C3A5]">
              <p className="text-[11px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                03 · TRANSIT PROTECTION
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#171717]">
                Each handcrafted piece is cushioned for safe transit. In the rare event of transit damage, share an unboxing photo via WhatsApp within 48 hours for a prompt replacement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: RELATED CREATIONS */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mt-12 sm:mt-14 pt-10 border-t border-[#171717]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#064E3B]">
              COMPLEMENTARY EDITIONS
            </p>
            <h2 className="mt-1.5 font-serif font-semibold text-3xl sm:text-4xl text-[#171717]">
              Related Creations
            </h2>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] px-5 bg-[#FFFFFF] border border-[#171717] text-xs font-medium tracking-[0.08em] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            View All 20 Candles
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {relatedCandles.map((related) => (
            <ProductCard
              key={related.id}
              candle={related}
              onSelect={onSelectCandle}
              onQuickAdd={(item) => onAddToCart(item, 1)}
            />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Bottom Buy Bar */}
      <div className="no-print md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FFFFFF] border-t border-[#171717] px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-serif text-base text-[#171717] truncate">{candle.name}</p>
          <p className="text-xs font-medium text-[#171717] tabular-nums">
            {formatINR(candle.price * quantity)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="min-h-[44px] px-5 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {addedFeedback ? 'ADDED' : 'ADD TO BAG'}
        </button>
      </div>
    </div>
  );
}
