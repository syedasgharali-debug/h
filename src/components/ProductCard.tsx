import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { Candle, formatINR } from '../data/candles';
import { CandleArtwork } from './CandleArtwork';

interface ProductCardProps {
  candle: Candle;
  onSelect: (candle: Candle) => void;
  onQuickAdd: (candle: Candle) => void;
}

export function ProductCard({ candle, onSelect, onQuickAdd }: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(candle);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#171717] transition-transform duration-200 ease-out hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onSelect(candle)}
        className="block w-full aspect-[4/5] overflow-hidden border-b border-[#171717] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#064E3B]"
        aria-label={`View ${candle.name}`}
      >
        <CandleArtwork candle={candle} />
      </button>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4 bg-[#FFFFFF]">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.08em]">
            <span className="text-[#064E3B] font-semibold uppercase">{candle.collection}</span>
            <span className="text-[#171717] tabular-nums">{candle.specs.burnTime}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(candle)}
            className="mt-2 block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#064E3B]"
          >
            <h3 className="font-serif font-medium text-2xl leading-[1.15] tracking-tight text-[#171717] group-hover:text-[#064E3B] transition-colors">
              {candle.name}
            </h3>
          </button>

          <p className="mt-1.5 font-sans text-[11px] font-medium text-[#064E3B] line-clamp-1">
            {candle.scentSummary}
          </p>

          {candle.shortSummary && (
            <p className="mt-1 font-sans font-light text-xs leading-[1.65] text-[#171717] line-clamp-2">
              {candle.shortSummary}
            </p>
          )}
        </div>

        <div className="pt-3.5 border-t border-[#171717] space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-base font-semibold text-[#171717] tabular-nums">
              {formatINR(candle.price)}
            </span>
            <span className="text-[11px] text-[#171717] tabular-nums">
              {candle.specs.netWeight.split('/')[0].trim()}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onSelect(candle)}
              className="min-h-[44px] inline-flex items-center justify-center px-2.5 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-[11px] font-medium tracking-[0.06em] uppercase whitespace-nowrap cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
            >
              View Details
            </button>

            <button
              type="button"
              onClick={handleQuickAdd}
              className={`min-h-[44px] inline-flex items-center justify-center gap-1 px-2.5 text-[11px] font-medium tracking-[0.06em] uppercase border whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                justAdded
                  ? 'bg-[#171717] border-[#171717] text-[#FFFFFF]'
                  : 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF] hover:bg-[#171717] hover:border-[#171717]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={1.25} aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 shrink-0" strokeWidth={1.25} aria-hidden="true" />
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
