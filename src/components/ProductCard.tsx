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
 * GLORYA Visual-First Product Card:
 * Edge-to-edge 4:5 full-bleed candle photography with minimal typography
 * and unobtrusive quick-add action.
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

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!available || !onQuickAdd) return;
    onQuickAdd(candle);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group min-w-0 bg-[#FFFFFF] border border-[#171717]/15 hover:border-[#171717]/50 flex flex-col transition-colors duration-200">
      <div className="relative w-full aspect-[4/5] bg-[#F2ECE3] overflow-hidden">
        <button
          type="button"
          onClick={() => onSelect(candle)}
          aria-label={`View ${candle.name} — ${formatINR(candle.price)}`}
          className="block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
        >
          <CandleArtwork candle={candle} compact fit="cover" />
        </button>

        {/* Desktop Quick Add bar revealed smoothly on hover */}
        {onQuickAdd && (
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!available}
            aria-label={available ? `Quick add ${candle.name} to bag` : `${candle.name} is sold out`}
            className={`hidden lg:flex absolute inset-x-0 bottom-0 min-h-[40px] px-3 items-center justify-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.12em] uppercase transition-all duration-200 ${
              !available
                ? 'bg-[#171717]/80 text-[#FFFFFF] cursor-not-allowed opacity-100'
                : justAdded
                  ? 'bg-[#064E3B] text-[#FFFFFF] opacity-100'
                  : 'bg-[#171717]/88 text-[#FFFFFF] hover:bg-[#064E3B] cursor-pointer opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
            }`}
          >
            {!available ? (
              <span>Sold Out</span>
            ) : justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Quick Add</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Minimal Product Title + Price Row */}
      <button
        type="button"
        onClick={() => onSelect(candle)}
        className="w-full px-2.5 py-2.5 sm:px-3.5 sm:py-3 flex-1 flex flex-col justify-between gap-1 text-left bg-[#FFFFFF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
      >
        <h3 className="font-serif font-semibold text-[15px] sm:text-[17px] lg:text-[18px] leading-[1.2] tracking-tight text-[#171717] group-hover:text-[#064E3B] transition-colors line-clamp-1">
          {candle.name}
        </h3>

        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 tabular-nums">
          <span className="font-sans text-[13px] sm:text-sm font-semibold text-[#171717]">
            {formatINR(candle.price)}
          </span>
          {hasSale && originalPrice && (
            <span className="font-sans text-[11px] text-[#171717]/50 line-through">
              {formatINR(originalPrice)}
            </span>
          )}
          {hasSale && discountPct > 0 && (
            <span className="font-sans text-[10px] font-semibold tracking-[0.04em] text-[#064E3B] uppercase">
              {discountPct}% OFF
            </span>
          )}
        </div>
      </button>

      {/* Mobile Compact Single Quick-Add Bar */}
      {onQuickAdd && (
        <div className="lg:hidden px-2.5 pb-2.5 sm:px-3.5 sm:pb-3 bg-[#FFFFFF]">
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!available}
            aria-label={available ? `Add ${candle.name} to bag` : `${candle.name} is sold out`}
            className={`w-full min-h-[34px] px-2 border font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] uppercase inline-flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${
              !available
                ? 'bg-[#EDE6DC] border-[#171717]/30 text-[#171717]/70 cursor-not-allowed'
                : justAdded
                  ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] border-[#171717] text-[#171717] cursor-pointer active:bg-[#064E3B] active:border-[#064E3B] active:text-[#FFFFFF]'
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
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      )}
    </article>
  );
}
