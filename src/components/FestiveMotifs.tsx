import type { SVGProps } from 'react';

/**
 * Crisp 4-point New Year star motif (pure vector, zero emojis)
 */
export function FestiveStarIcon({
  className = 'w-3.5 h-3.5',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 1.5L14.3 9.7L22.5 12L14.3 14.3L12 22.5L9.7 14.3L1.5 12L9.7 9.7L12 1.5Z" />
    </svg>
  );
}

/**
 * Delicate Christmas evergreen pine sprig icon
 */
export function PineSprigIcon({
  className = 'w-5 h-5',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M2 8H28" />
      <path d="M7 8L11 3.5M7 8L11 12.5" />
      <path d="M13 8L17.5 2.5M13 8L17.5 13.5" />
      <path d="M19.5 8L24 3.5M19.5 8L24 12.5" />
      <path d="M25 8L29 5.2M25 8L29 10.8" />
    </svg>
  );
}

/**
 * Editorial holiday section divider: mirrored evergreen pine sprigs flanking a New Year star
 */
export function FestiveSectionDivider({
  tone = 'emerald',
  className = '',
}: {
  tone?: 'emerald' | 'champagne' | 'charcoal';
  className?: string;
}) {
  const colorClass =
    tone === 'champagne'
      ? 'text-[#D8C3A5]'
      : tone === 'charcoal'
        ? 'text-[#171717]'
        : 'text-[#064E3B]';

  const lineClass =
    tone === 'champagne'
      ? 'bg-[#D8C3A5]/50'
      : tone === 'charcoal'
        ? 'bg-[#171717]/30'
        : 'bg-[#064E3B]/35';

  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center justify-center gap-2.5 ${colorClass} ${className}`}
    >
      <span className={`w-8 sm:w-12 h-px ${lineClass}`} />
      <PineSprigIcon className="w-6 h-3.5 -scale-x-100 opacity-85" />
      <FestiveStarIcon className="w-3 h-3" />
      <PineSprigIcon className="w-6 h-3.5 opacity-85" />
      <span className={`w-8 sm:w-12 h-px ${lineClass}`} />
    </div>
  );
}

/**
 * Subtle geometric holiday corner ornament for hero framed showcase
 */
export function HolidayCornerAccent({
  position,
  className = '',
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}) {
  const rotation =
    position === 'tr'
      ? 'rotate-90'
      : position === 'br'
        ? 'rotate-180'
        : position === 'bl'
          ? '-rotate-90'
          : '';

  const posClass =
    position === 'tl'
      ? 'top-2 left-2'
      : position === 'tr'
        ? 'top-2 right-2'
        : position === 'bl'
          ? 'bottom-2 left-2'
          : 'bottom-2 right-2';

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      aria-hidden="true"
      className={`pointer-events-none absolute ${posClass} w-4 h-4 ${rotation} ${className}`}
    >
      <path d="M2 14V2H14" />
      <path d="M6 6L10 10" />
    </svg>
  );
}
