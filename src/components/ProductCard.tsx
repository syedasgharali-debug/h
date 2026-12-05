import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { Candle, formatINR } from '../data/candles';
import { ManagedCandle } from '../data/storeState';
import { CandleArtwork } from './CandleArtwork';

interface ProductCardProps {
  candle: ManagedCandle | Candle;
  onSelect: (candle: Candle) => void;
  onQuickAdd: (candle: Candle) => void;
  compactMobile?: boolean;
}

export function ProductCard({
  candle,
  onSelect,
  onQuickAdd,
  compactMobile = false,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const available = 'available' in candle ? candle.available : true;
  const originalPrice = 'originalPrice' in candle ? candle.originalPrice : undefined;
  const hasSale = typeof originalPrice === 'number' && originalPrice > candle.price;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!available) return;
    onQuickAdd(candle);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#171717] transition-transform duration-200 ease-out hover:-translate-y-0.5 min-w-0">
      <button
        type="button"
        onClick={() => onSelect(candle)}
        className="relative block w-full aspect-[4/5] overflow-hidden border-b border-[#171717] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#064E3B]"
        aria-label={`View details for ${candle.name}`}
      >
        <CandleArtwork candle={candle} />

        {/* Architectural Sale / Availability Badge (Strictly 4-color palette) */}
        {!available ? (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 bg-[#171717] text-[#FFFFFF] border border-[#171717] font-sans text-[10px] font-semibold tracking-[0.12em] uppercase">
            Out of Stock
          </span>
        ) : hasSale ? (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 bg-[#064E3B] text-[#FFFFFF] border border-[#064E3B] font-sans text-[10px] font-semibold tracking-[0.12em] uppercase">
            Special Offer
          </span>
        ) : null}
      </button>

      <div
        className={`${
          compactMobile ? 'p-3 sm:p-4 lg:p-5' : 'p-4 sm:p-5'
        } flex-1 flex flex-col justify-between gap-3.5 bg-[#FFFFFF] min-w-0`}
      >
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] tracking-[0.08em]">
            <span className="text-[#064E3B] font-semibold uppercase truncate">
              {candle.collection}
            </span>
            <span
              className={`shrink-0 font-semibold ${
                available ? 'text-[#064E3B]' : 'text-[#171717]'
              }`}
            >
              {available ? 'In Stock' : 'Sold Out'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(candle)}
            className="mt-1.5 block text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#064E3B]"
          >
            <h3
              className={`font-serif font-semibold ${
                compactMobile ? 'text-lg sm:text-xl lg:text-2xl' : 'text-xl sm:text-2xl'
              } leading-[1.15] tracking-tight text-[#171717] group-hover:text-[#064E3B] transition-colors line-clamp-2`}
            >
              {candle.name}
            </h3>
          </button>

          <p className="mt-1 font-sans text-[11px] font-medium text-[#064E3B] line-clamp-1">
            {candle.scentSummary}
          </p>

          {candle.shortSummary && (
            <p
              className={`mt-1 font-sans font-normal text-xs leading-[1.6] text-[#171717] line-clamp-2 ${
                compactMobile ? 'hidden sm:block' : ''
              }`}
            >
              {candle.shortSummary}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-[#171717] space-y-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2 min-w-0">
              <span className="text-sm sm:text-base font-semibold text-[#171717] tabular-nums">
                {formatINR(candle.price)}
              </span>
              {hasSale && originalPrice && (
                <span className="text-xs text-[#171717]/60 line-through tabular-nums">
                  {formatINR(originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] sm:text-[11px] text-[#171717] tabular-nums shrink-0">
              {candle.specs.netWeight.split('/')[0].trim()}
            </span>
          </div>

          <div
            className={`grid ${
              compactMobile ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2'
            } gap-2`}
          >
            <button
              type="button"
              onClick={() => onSelect(candle)}
              className="min-h-[42px] sm:min-h-[44px] inline-flex items-center justify-center px-2 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-[10px] sm:text-[11px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
            >
              View Details
            </button>

            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={!available}
              className={`min-h-[42px] sm:min-h-[44px] inline-flex items-center justify-center gap-1 px-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.06em] uppercase border whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                !available
                  ? 'bg-[#D8C3A5] border-[#171717] text-[#171717] cursor-not-allowed'
                  : justAdded
                  ? 'bg-[#171717] border-[#171717] text-[#FFFFFF] cursor-pointer'
                  : 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF] hover:bg-[#171717] hover:border-[#171717] cursor-pointer'
              }`}
            >
              {!available ? (
                <span>Unavailable</span>
              ) : justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span>Add to Bag</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
