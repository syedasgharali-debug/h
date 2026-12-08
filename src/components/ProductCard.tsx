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
 * Clean & Uncropped Luxury Product Card (3 elements only):
 * 1. Full uncropped 3:4 product image (object-contain, zero cropping, zero badges/overlays)
 * 2. Product Name (editorial serif)
 * 3. Product Price (clean sans-serif tabular price)
 * Tapping anywhere on the card opens the Product Detail Page.
 */
export function ProductCard({ candle, onSelect }: ProductCardProps) {
  const originalPrice = 'originalPrice' in candle ? candle.originalPrice : undefined;
  const hasSale = typeof originalPrice === 'number' && originalPrice > candle.price;

  return (
    <article className="group min-w-0 bg-[#FFFFFF] border border-[#171717] transition-transform duration-200 ease-out hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onSelect(candle)}
        aria-label={`${candle.name} — ${formatINR(candle.price)}`}
        className="w-full h-full flex flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
      >
        {/* 1. Full Uncropped 3:4 Product Image (object-contain, zero badges or clipping) */}
        <div className="w-full aspect-[3/4] bg-[#D8C3A5] border-b border-[#171717] flex items-center justify-center">
          <CandleArtwork candle={candle} compact fit="contain" />
        </div>

        {/* 2 & 3. Product Name + Product Price Only */}
        <div className="w-full px-3.5 py-3.5 sm:px-4 sm:py-4 flex-1 flex flex-col justify-between gap-2 bg-[#FFFFFF]">
          <h3 className="font-serif font-semibold text-base sm:text-lg lg:text-xl leading-[1.25] tracking-tight text-[#171717] group-hover:text-[#064E3B] transition-colors">
            {candle.name}
          </h3>

          <div className="flex items-baseline gap-2">
            <span className="font-sans text-xs sm:text-sm font-semibold text-[#171717] tabular-nums">
              {formatINR(candle.price)}
            </span>
            {hasSale && originalPrice && (
              <span className="font-sans text-[11px] sm:text-xs text-[#171717]/60 line-through tabular-nums">
                {formatINR(originalPrice)}
              </span>
            )}
          </div>
        </div>
      </button>
    </article>
  );
}
