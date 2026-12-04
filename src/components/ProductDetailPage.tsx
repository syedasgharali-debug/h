import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus } from 'lucide-react';
import { Candle, CANDLES, formatINR } from '../data/candles';
import { FREE_SHIPPING_THRESHOLD_INR } from '../data/orders';
import { CandleArtwork, CandleBlueprintView } from './CandleArtwork';
import { CareTabs } from './CareTabs';
import { ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  candle: Candle;
  onBack: () => void;
  onSelectCandle: (candle: Candle) => void;
  onAddToCart: (candle: Candle, quantity: number) => void;
}

type GalleryFrame =
  | { type: 'photo'; src: string; label: string }
  | { type: 'studio'; label: string }
  | { type: 'blueprint'; label: string };

export function ProductDetailPage({
  candle,
  onBack,
  onSelectCandle,
  onAddToCart,
}: ProductDetailPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);

  useEffect(() => {
    setQuantity(1);
    setAddedFeedback(false);
    setActiveFrameIndex(0);
  }, [candle.id]);

  const galleryFrames = useMemo<GalleryFrame[]>(() => {
    const frames: GalleryFrame[] = [];
    if (candle.galleryImages && candle.galleryImages.length > 0) {
      candle.galleryImages.forEach((src, idx) => {
        const labels = ['Studio View', 'Editorial View', 'Detail View'];
        frames.push({
          type: 'photo',
          src,
          label: labels[idx] ?? `View ${idx + 1}`,
        });
      });
    } else {
      frames.push({ type: 'studio', label: 'Studio Study' });
    }
    frames.push({ type: 'blueprint', label: 'Architecture' });
    return frames;
  }, [candle]);

  const activeFrame = galleryFrames[activeFrameIndex] ?? galleryFrames[0];

  const relatedCandles = useMemo(() => {
    const sameCollection = CANDLES.filter(
      (item) => item.collection === candle.collection && item.id !== candle.id
    );
    const otherCollections = CANDLES.filter(
      (item) => item.collection !== candle.collection && item.id !== candle.id
    );
    return [...sameCollection, ...otherCollections].slice(0, 3);
  }, [candle]);

  const handleAdd = () => {
    onAddToCart(candle, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const specificationRows: { label: string; value: string }[] = [
    { label: 'Burn Time', value: candle.specs.burnTime },
    { label: 'Wax Blend', value: candle.specs.wax },
    { label: 'Wick', value: candle.specs.wick },
    { label: 'Net Weight', value: candle.specs.netWeight },
    { label: 'Vessel', value: candle.specs.vessel },
    { label: 'Dimensions', value: candle.specs.dimensions },
  ];

  return (
    <div className="bg-[#D8C3A5] text-[#171717] pb-24 md:pb-16">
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

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-3">
            <div className="aspect-[4/5] max-h-[68vh] lg:max-h-none w-full bg-[#FFFFFF] border border-[#171717] overflow-hidden">
              {activeFrame.type === 'photo' && (
                <CandleArtwork candle={candle} imageOverride={activeFrame.src} />
              )}
              {activeFrame.type === 'studio' && <CandleArtwork candle={candle} />}
              {activeFrame.type === 'blueprint' && <CandleBlueprintView candle={candle} />}
            </div>

            {galleryFrames.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {galleryFrames.map((frame, index) => {
                  const isSelected = index === activeFrameIndex;
                  return (
                    <button
                      key={frame.label}
                      type="button"
                      onClick={() => setActiveFrameIndex(index)}
                      className={`min-h-[44px] px-4 text-xs font-medium tracking-[0.06em] border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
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

          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.1em] text-[#171717]">
                <span>NO. {candle.number}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#064E3B] font-semibold uppercase">
                  {candle.collection}
                </span>
                {candle.editionNote && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{candle.editionNote}</span>
                  </>
                )}
              </div>

              <h1 className="mt-3 font-serif font-light text-3xl md:text-5xl leading-[1.08] text-[#171717]">
                {candle.name}
              </h1>

              <p className="mt-3 font-serif italic text-lg sm:text-xl text-[#171717]">
                {candle.tagline}
              </p>

              <div className="mt-6 py-5 border-y border-[#171717] flex items-baseline justify-between gap-4">
                <div>
                  <span className="text-2xl sm:text-3xl font-medium text-[#171717] tabular-nums">
                    {formatINR(candle.price)}
                  </span>
                  <span className="ml-2 text-xs text-[#171717]">Incl. of all taxes (18% GST)</span>
                </div>
                <span className="text-xs font-medium tracking-[0.06em] text-[#064E3B] shrink-0">
                  In Stock
                </span>
              </div>

              <div className="py-6 border-b border-[#171717]">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#064E3B]">
                  SCENT ARCHITECTURE
                </p>
                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div className="p-3.5 bg-[#D8C3A5] border border-[#171717]">
                    <dt className="text-[11px] font-semibold tracking-[0.08em] text-[#171717]">
                      TOP NOTES
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[#171717]">
                      {candle.scentPyramid.top}
                    </dd>
                  </div>
                  <div className="p-3.5 bg-[#D8C3A5] border border-[#171717]">
                    <dt className="text-[11px] font-semibold tracking-[0.08em] text-[#171717]">
                      HEART NOTES
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[#171717]">
                      {candle.scentPyramid.heart}
                    </dd>
                  </div>
                  <div className="p-3.5 bg-[#D8C3A5] border border-[#171717]">
                    <dt className="text-[11px] font-semibold tracking-[0.08em] text-[#171717]">
                      BASE NOTES
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[#171717]">
                      {candle.scentPyramid.base}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="py-6 border-b border-[#171717]">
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
                    className="w-full sm:flex-1 min-h-[48px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
                        <span>ADDED TO BAG</span>
                      </>
                    ) : (
                      <span className="tabular-nums">
                        ADD TO BAG — {formatINR(candle.price * quantity)}
                      </span>
                    )}
                  </button>
                </div>
                <p className="mt-3 text-xs text-[#171717]">
                  Complimentary Pan-India courier above {formatINR(FREE_SHIPPING_THRESHOLD_INR)} · PhonePe UPI & Cash on Delivery accepted.
                </p>
              </div>

              <div className="pt-6 space-y-5">
                <div className="space-y-3 text-sm leading-[1.75] text-[#171717]">
                  {candle.description.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#171717]">
                  <h2 className="font-serif text-2xl font-normal text-[#171717]">
                    Sensory Highlights
                  </h2>
                  <ul className="mt-4 divide-y divide-[#171717] border-y border-[#171717]">
                    {candle.highlights.map((item, idx) => (
                      <li key={item} className="py-3 flex items-baseline gap-4 text-sm text-[#171717]">
                        <span className="text-xs font-semibold text-[#064E3B] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
                TECHNICAL DOSSIER
              </p>
              <h2 className="mt-2 font-serif font-light text-2xl sm:text-3xl text-[#171717]">
                Specifications
              </h2>

              <dl className="mt-5 grid grid-cols-2 border-t border-l border-[#171717]">
                {specificationRows.map((row) => (
                  <div
                    key={row.label}
                    className="p-4 border-r border-b border-[#171717] bg-[#FFFFFF]"
                  >
                    <dt className="text-[11px] font-semibold tracking-[0.08em] text-[#064E3B]">
                      {row.label.toUpperCase()}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#171717] tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
                RITUAL & LONGEVITY
              </p>
              <h2 className="mt-2 font-serif font-light text-2xl sm:text-3xl text-[#171717]">
                Candle Care Instructions
              </h2>
              <div className="mt-5">
                <CareTabs tabs={candle.careTabs} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mt-14 sm:mt-16 pt-12 border-t border-[#171717]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#064E3B]">
              COMPLEMENTARY EDITIONS
            </p>
            <h2 className="mt-2 font-serif font-light text-3xl sm:text-4xl text-[#171717]">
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
