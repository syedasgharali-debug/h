import { useState } from 'react';
import { Candle } from '../data/candles';

interface CandleArtworkProps {
  candle: Candle;
  imageOverride?: string;
  className?: string;
  compact?: boolean;
  fit?: 'cover' | 'contain';
}

/**
 * Unified editorial frame used identically across all 20 GLORYA candles:
 * Strictly uses only #D8C3A5, #FFFFFF, #064E3B, and #171717 (zero gradients/shadows).
 */
export function CandleArtwork({
  candle,
  imageOverride,
  className = '',
  compact = false,
  fit = 'cover',
}: CandleArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = imageOverride || candle.image;
  const hasPhoto = Boolean(src && !imgFailed);

  if (compact) {
    if (hasPhoto && src) {
      return (
        <div
          className={`relative w-full h-full flex items-center justify-center bg-[#F2ECE3] overflow-hidden ${className}`}
        >
          <img
            src={src}
            alt={`${candle.name} — GLORYA ${candle.collection} Collection`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
              fit === 'contain' ? 'object-contain' : 'object-cover object-center'
            }`}
          />
        </div>
      );
    }
    return (
      <div className={`relative w-full h-full flex items-center justify-center bg-[#F2ECE3] ${className}`}>
        <VesselIllustrationSvg candle={candle} compact />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full flex flex-col bg-[#D8C3A5] overflow-hidden ${className}`}>
      {/* Uniform Top Index Bar across all catalog products */}
      <div className="px-4 py-2.5 bg-[#FFFFFF] border-b border-[#171717] flex items-center justify-between text-[11px] tracking-[0.14em] text-[#171717] tabular-nums shrink-0">
        <span>NO. {candle.number}</span>
        <span className="text-[#064E3B] font-medium">{candle.specs.burnTime}</span>
      </div>

      {/* Uniform Center Visual Stage (#D8C3A5 mat) */}
      <div className="relative flex-1 min-h-0 overflow-hidden bg-[#D8C3A5]">
        {hasPhoto && src ? (
          <img
            src={src}
            alt={`${candle.name} — GLORYA ${candle.collection} Collection`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <VesselIllustrationSvg candle={candle} />
        )}
      </div>

      {/* Uniform Bottom Spec Bar across all catalog products */}
      <div className="px-4 py-2.5 bg-[#FFFFFF] border-t border-[#171717] flex items-center justify-between text-[11px] text-[#171717] shrink-0">
        <span className="truncate pr-3">{candle.specs.vessel}</span>
        <span className="tabular-nums shrink-0">{candle.specs.netWeight.split('/')[0].trim()}</span>
      </div>
    </div>
  );
}

function VesselIllustrationSvg({
  candle,
  compact = false,
}: {
  candle: Candle;
  compact?: boolean;
}) {
  const { shape, vesselHex, motif } = candle.vesselDesign;
  const isDarkVessel = vesselHex === '#171717' || vesselHex === '#064E3B';
  const detailLineHex = isDarkVessel ? '#D8C3A5' : '#171717';

  const renderVessel = () => {
    switch (shape) {
      case 'emerald-glass':
        return (
          <g>
            <path
              d="M128 164 L134 334 C135 346 156 352 200 352 C244 352 265 346 266 334 L272 164 Z"
              fill={vesselHex}
              stroke="#171717"
              strokeWidth="1.25"
            />
            <ellipse cx="200" cy="164" rx="72" ry="13" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
          </g>
        );

      case 'low-bowl':
        return (
          <g>
            <path
              d="M104 244 L108 332 C110 346 140 352 200 352 C260 352 290 346 292 332 L296 244 Z"
              fill={vesselHex}
              stroke="#171717"
              strokeWidth="1.25"
            />
            <ellipse cx="200" cy="244" rx="96" ry="16" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
          </g>
        );

      case 'footed-bowl':
        return (
          <g>
            <rect
              x="148"
              y="336"
              width="104"
              height="16"
              fill={vesselHex}
              stroke="#171717"
              strokeWidth="1.25"
            />
            <path
              d="M96 232 L110 324 C114 336 144 340 200 340 C256 340 286 336 290 324 L304 232 Z"
              fill={vesselHex}
              stroke="#171717"
              strokeWidth="1.25"
            />
            <ellipse cx="200" cy="232" rx="104" ry="16" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
          </g>
        );

      case 'fluted':
        return (
          <g>
            <path
              d="M130 168 L130 338 C130 348 152 352 200 352 C248 352 270 348 270 338 L270 168 Z"
              fill={vesselHex}
              stroke="#171717"
              strokeWidth="1.25"
            />
            {[-54, -40.5, -27, -13.5, 0, 13.5, 27, 40.5, 54].map((dx) => (
              <line
                key={dx}
                x1={200 + dx}
                y1={182}
                x2={200 + dx}
                y2={347}
                stroke={detailLineHex}
                strokeWidth="1"
              />
            ))}
            <ellipse cx="200" cy="168" rx="70" ry="13" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
          </g>
        );

      case 'tapered':
        return (
          <g>
            <path
              d="M124 174 L138 338 C140 348 162 352 200 352 C238 352 260 348 262 338 L276 174 Z"
              fill={vesselHex}
              stroke="#171717"
              strokeWidth="1.25"
            />
            <ellipse cx="200" cy="174" rx="76" ry="13" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
          </g>
        );

      case 'dome':
        return (
          <g>
            <path
              d="M128 198 C118 244 124 334 152 348 C166 353 234 353 248 348 C276 334 282 244 272 198 Z"
              fill={vesselHex}
              stroke="#171717"
              strokeWidth="1.25"
            />
            <ellipse cx="200" cy="198" rx="72" ry="13" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
          </g>
        );

      case 'arch-vessel':
        return (
          <g>
            <path
              d="M130 168 L130 340 C130 348 152 352 200 352 C248 352 270 348 270 340 L270 168 Z"
              fill={vesselHex}
              stroke="#171717"
              strokeWidth="1.25"
            />
            <path
              d="M164 344 L164 252 A36 36 0 0 1 236 252 L236 344"
              fill="none"
              stroke={detailLineHex}
              strokeWidth="1.25"
            />
            <ellipse cx="200" cy="168" rx="70" ry="13" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
          </g>
        );

      case 'cylinder':
      default:
        return (
          <g>
            <path
              d="M130 168 L130 338 C130 348 152 352 200 352 C248 352 270 348 270 338 L270 168 Z"
              fill={vesselHex}
              stroke="#171717"
              strokeWidth="1.25"
            />
            <ellipse cx="200" cy="168" rx="70" ry="13" fill="#FFFFFF" stroke="#171717" strokeWidth="1.25" />
          </g>
        );
    }
  };

  const wickTopMap: Record<Candle['vesselDesign']['shape'], number> = {
    'emerald-glass': 164,
    'low-bowl': 244,
    'footed-bowl': 232,
    fluted: 168,
    tapered: 174,
    dome: 198,
    'arch-vessel': 168,
    cylinder: 168,
  };
  const topY = wickTopMap[shape];

  return (
    <svg
      viewBox="0 0 400 410"
      className={`w-full h-full ${
        compact ? '' : 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
      }`}
      role="img"
      aria-label={`${candle.name} studio vessel illustration`}
    >
      {/* Uniform #FFFFFF architectural gallery alcove inside the #D8C3A5 mat */}
      <rect
        x="36"
        y="30"
        width="328"
        height="346"
        fill="#FFFFFF"
        stroke="#171717"
        strokeWidth="1"
      />

      {/* Uniform #D8C3A5 studio stone plinth */}
      <rect
        x="68"
        y="352"
        width="264"
        height="24"
        fill="#D8C3A5"
        stroke="#171717"
        strokeWidth="1.25"
      />

      {/* Vessel */}
      {renderVessel()}

      {/* Optional Evergreen Motif */}
      {motif === 'winter-evergreen' && (
        <g>
          <polygon points="154,242 164,206 174,242" fill="#064E3B" />
          <polygon points="226,242 236,210 246,242" fill="#064E3B" />
        </g>
      )}

      {/* Unbleached Braided Cotton Wick */}
      <line
        x1="200"
        y1={topY}
        x2="200"
        y2={topY - 22}
        stroke="#171717"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Uniform GLORYA Label Plaque */}
      {!compact && shape !== 'low-bowl' && shape !== 'footed-bowl' && shape !== 'arch-vessel' && (
        <g>
          <rect
            x="160"
            y="238"
            width="80"
            height="48"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="1"
          />
          <text
            x="200"
            y="259"
            textAnchor="middle"
            fill="#171717"
            fontSize="9"
            letterSpacing="3"
            fontFamily="Cormorant Garamond, Georgia, serif"
          >
            GLORYA
          </text>
          <line x1="176" y1="267" x2="224" y2="267" stroke="#064E3B" strokeWidth="1" />
          <text
            x="200"
            y="279"
            textAnchor="middle"
            fill="#171717"
            fontSize="6.5"
            letterSpacing="1.2"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {candle.specs.netWeight.split('/')[0].trim()}
          </text>
        </g>
      )}
    </svg>
  );
}

/**
 * Editorial Proportion Blueprint rendered inside the Product Detail View gallery
 * using strictly #FFFFFF, #D8C3A5, #064E3B, and #171717.
 */
export function CandleBlueprintView({ candle }: { candle: Candle }) {
  return (
    <div className="w-full h-full bg-[#FFFFFF] flex flex-col justify-between p-6 sm:p-8">
      <div className="flex items-center justify-between text-xs text-[#171717] pb-4 border-b border-[#171717]">
        <span className="tracking-[0.12em]">VESSEL ARCHITECTURE</span>
        <span className="tabular-nums text-[#064E3B] font-medium">GLORYA · NO. {candle.number}</span>
      </div>

      <div className="flex-1 flex items-center justify-center py-6">
        <svg
          viewBox="0 0 360 320"
          className="w-full max-w-[340px] h-auto"
          role="img"
          aria-label={`Dimensions blueprint for ${candle.name}: ${candle.specs.dimensions}`}
        >
          <line x1="108" y1="54" x2="252" y2="54" stroke="#064E3B" strokeWidth="1.25" />
          <line x1="108" y1="46" x2="108" y2="62" stroke="#064E3B" strokeWidth="1.25" />
          <line x1="252" y1="46" x2="252" y2="62" stroke="#064E3B" strokeWidth="1.25" />
          <text
            x="180"
            y="40"
            textAnchor="middle"
            fill="#064E3B"
            fontSize="11"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {candle.specs.dimensions}
          </text>

          <line x1="286" y1="98" x2="286" y2="254" stroke="#064E3B" strokeWidth="1.25" />
          <line x1="278" y1="98" x2="294" y2="98" stroke="#064E3B" strokeWidth="1.25" />
          <line x1="278" y1="254" x2="294" y2="254" stroke="#064E3B" strokeWidth="1.25" />
          <text
            x="300"
            y="180"
            fill="#064E3B"
            fontSize="11"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {candle.specs.burnTime}
          </text>

          <rect
            x="108"
            y="98"
            width="144"
            height="156"
            fill="#D8C3A5"
            stroke="#171717"
            strokeWidth="1.25"
          />

          <rect
            x="118"
            y="112"
            width="124"
            height="132"
            fill="#FFFFFF"
            stroke="#171717"
            strokeDasharray="4 4"
            strokeWidth="1"
          />

          <line x1="180" y1="78" x2="180" y2="236" stroke="#064E3B" strokeWidth="2" />
          <rect x="172" y="236" width="16" height="6" fill="#171717" />

          <text
            x="180"
            y="174"
            textAnchor="middle"
            fill="#171717"
            fontSize="12"
            fontFamily="Cormorant Garamond, Georgia, serif"
          >
            {candle.specs.netWeight}
          </text>
          <text
            x="180"
            y="194"
            textAnchor="middle"
            fill="#171717"
            fontSize="9.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            5mm Wick Trim Spec
          </text>

          <line x1="68" y1="254" x2="274" y2="254" stroke="#171717" strokeWidth="1.25" />
        </svg>
      </div>

      <div className="pt-4 border-t border-[#171717] grid grid-cols-2 gap-4 text-xs text-[#171717]">
        <div>
          <span className="block tracking-[0.08em] text-[#064E3B]">WAX BLEND</span>
          <span className="mt-0.5 block font-medium">{candle.specs.wax}</span>
        </div>
        <div>
          <span className="block tracking-[0.08em] text-[#064E3B]">WICK TYPE</span>
          <span className="mt-0.5 block font-medium">{candle.specs.wick}</span>
        </div>
      </div>
    </div>
  );
}
