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
 * GLORYA Luxury Product Card:
 * - Desktop (lg+): Ultra-clean 3-element editorial card (unchanged).
 * - Mobile (< lg): Compact 2-column catalogue card with instant + Add (#064E3B) and Details (#171717 border) actions.
 */
export function ProductCard({ candle, onSelect, onQuickAdd }: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const originalPrice = 'originalPrice' in candle ? candle.originalPrice : undefined;
  const available = 'available' in candle ? candle.available : true;
  const hasSale = typeof originalPrice === 'number' && originalPrice > candle.price;
  const discountPct =
    hasSale && originalPrice
      ? Math.round(((originalPrice - candle.price) / originalPrice) * 100)
      : 0;

  const handleMobileQuickAdd = () => {
    if (!available || !onQuickAdd) return;
    onQuickAdd(candle);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group min-w-0 bg-[#FFFFFF] border border-[#171717] flex flex-col transition-transform duration-200 ease-out hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onSelect(candle)}
        aria-label={`${candle.name} — ${formatINR(candle.price)}${
          hasSale && discountPct > 0 ? ` (${discountPct}% off)` : ''
        }`}
        className="w-full flex-1 flex flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
      >
        <div className="w-full aspect-[3/4] bg-[#D8C3A5] border-b border-[#171717] flex items-center justify-center">
          <CandleArtwork candle={candle} compact fit="contain" />
        </div>

        <div className="w-full px-2.5 py-2.5 sm:px-3.5 sm:py-3.5 lg:px-4 lg:py-4 flex-1 flex flex-col justify-between gap-1.5 lg:gap-2 bg-[#FFFFFF]">
          <h3 className="font-serif font-semibold text-[15px] sm:text-lg lg:text-[20px] leading-[1.2] lg:leading-[1.22] tracking-tight text-[#171717] group-hover:text-[#064E3B] transition-colors line-clamp-2 lg:line-clamp-none">
            {candle.name}
          </h3>

          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
            {hasSale && originalPrice && (
              <span className="font-sans text-[10px] sm:text-xs text-[#171717]/60 line-through tabular-nums">
                {formatINR(originalPrice)}
              </span>
            )}
            <span className="font-sans text-[13px] sm:text-[15px] font-semibold text-[#171717] tabular-nums">
              {formatINR(candle.price)}
            </span>
            {hasSale && discountPct > 0 && (
              <span className="font-sans text-[9px] sm:text-[11px] font-semibold tracking-[0.05em] sm:tracking-[0.06em] text-[#064E3B] uppercase tabular-nums">
                · {discountPct}% OFF
              </span>
            )}
          </div>
        </div>
      </button>

      {/* Mobile-Only (< lg) Compact Quick-Add & Details Actions — Desktop (lg+) stays 100% unchanged */}
      {onQuickAdd && (
        <div className="lg:hidden px-2.5 pb-2.5 pt-0 sm:px-3.5 sm:pb-3 grid grid-cols-2 gap-1.5 bg-[#FFFFFF]">
          <button
            type="button"
            onClick={handleMobileQuickAdd}
            disabled={!available}
            aria-label={available ? `Add ${candle.name} to bag` : `${candle.name} is sold out`}
            className={`min-h-[34px] px-1.5 border font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.04em] uppercase inline-flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${
              !available
                ? 'bg-[#D8C3A5] border-[#171717] text-[#171717] cursor-not-allowed'
                : 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF] cursor-pointer active:bg-[#171717] active:border-[#171717]'
            }`}
          >
            {!available ? (
              <span>Sold Out</span>
            ) : justAdded ? (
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

          <button
            type="button"
            onClick={() => onSelect(candle)}
            aria-label={`View details for ${candle.name}`}
            className="min-h-[34px] px-1.5 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.04em] uppercase inline-flex items-center justify-center whitespace-nowrap cursor-pointer active:bg-[#D8C3A5] transition-colors"
          >
            Details
          </button>
        </div>
      )}
    </article>
  );
}
