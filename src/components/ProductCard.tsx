import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { Candle, formatINR } from '../data/candles';
import { ManagedCandle } from '../data/storeState';
import { CandleArtwork } from './CandleArtwork';

interface ProductCardProps {
  candle: ManagedCandle | Candle;
  onSelect: (candle: Candle) => void;
  onQuickAdd?: (candle: Candle) => void;
  compactMobile?: boolean;
}

/**
 * GLORYA Product Card:
 * - Desktop (lg+): Strictly unchanged 3-element clean uncropped 3:4 card (image, serif title, price).
 * - Mobile (< lg): Compact 2-column PriceOye-style card with clear ₹ price and instant `+ Add` & `Details` buttons.
 */
export function ProductCard({ candle, onSelect, onQuickAdd }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const available = 'available' in candle ? candle.available : true;
  const originalPrice = 'originalPrice' in candle ? candle.originalPrice : undefined;
  const hasSale = typeof originalPrice === 'number' && originalPrice > candle.price;

  const handleMobileAdd = () => {
    if (!available || !onQuickAdd) return;
    onQuickAdd(candle);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="group min-w-0 bg-[#FFFFFF] border border-[#171717] flex flex-col transition-transform duration-200 ease-out hover:-translate-y-0.5">
      {/* Clickable Top Zone: Full Uncropped 3:4 Image + Name + Price */}
      <button
        type="button"
        onClick={() => onSelect(candle)}
        aria-label={`${candle.name} — ${formatINR(candle.price)}`}
        className="w-full flex-1 flex flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
      >
        <div className="w-full aspect-[3/4] bg-[#D8C3A5] border-b border-[#171717] flex items-center justify-center">
          <CandleArtwork candle={candle} compact fit="contain" />
        </div>

        <div className="w-full px-2.5 pt-2.5 pb-2 sm:px-3.5 sm:pt-3 sm:pb-2.5 lg:px-4 lg:py-4 flex-1 flex flex-col justify-between gap-1.5 lg:gap-2 bg-[#FFFFFF]">
          <h3 className="font-serif font-semibold text-[15px] sm:text-lg lg:text-xl leading-[1.2] lg:leading-[1.25] tracking-tight text-[#171717] group-hover:text-[#064E3B] transition-colors line-clamp-2 lg:line-clamp-none">
            {candle.name}
          </h3>

          <div className="flex flex-wrap items-baseline gap-1.5 lg:gap-2">
            <span className="font-sans text-xs sm:text-sm font-semibold text-[#171717] tabular-nums">
              {formatINR(candle.price)}
            </span>
            {hasSale && originalPrice && (
              <span className="font-sans text-[10px] sm:text-xs text-[#171717]/60 line-through tabular-nums">
                {formatINR(originalPrice)}
              </span>
            )}
          </div>
        </div>
      </button>

      {/* Mobile-Only (< lg) Instant Action Buttons: Details + Add */}
      <div className="lg:hidden px-2.5 pb-2.5 sm:px-3.5 sm:pb-3 pt-0.5 grid grid-cols-2 gap-1.5 bg-[#FFFFFF]">
        <button
          type="button"
          onClick={() => onSelect(candle)}
          className="min-h-[34px] px-1.5 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.04em] uppercase flex items-center justify-center cursor-pointer active:bg-[#D8C3A5] transition-colors whitespace-nowrap"
        >
          Details
        </button>

        <button
          type="button"
          onClick={onQuickAdd ? handleMobileAdd : () => onSelect(candle)}
          disabled={!available}
          className={`min-h-[34px] px-1.5 border font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.04em] uppercase flex items-center justify-center gap-1 transition-colors whitespace-nowrap ${
            !available
              ? 'bg-[#D8C3A5] border-[#171717] text-[#171717] cursor-not-allowed'
              : 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF] cursor-pointer active:bg-[#171717] active:border-[#171717]'
          }`}
        >
          {!available ? (
            <span>Sold Out</span>
          ) : added ? (
            <>
              <Check className="w-3 h-3 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Added</span>
            </>
          ) : (
            <>
              <Plus className="w-3 h-3 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Add</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
