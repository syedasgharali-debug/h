import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Grid2x2,
  Grid3x3,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { Candle, CandleCollection, formatINR } from '../data/candles';
import {
  COLLECTION_META_MAP,
  CollectionSlug,
  CORE_COLLECTIONS,
  getCandlesForCollection,
  ManagedCandle,
} from '../data/storeState';
import { ProductCard } from './ProductCard';
import { WHATSAPP_CONCIERGE_URL } from './SocialIcons';

type ShopSortOption = 'featured' | 'price-asc' | 'price-desc' | 'alpha-asc';
type PriceBand = 'all' | 'under-1500' | '1500-2999' | '3000-plus';
type AvailabilityFilter = 'all' | 'in-stock' | 'out-of-stock';

const SHOP_COLLECTIONS: CandleCollection[] = [
  'Festive Collection',
  'Festive Gift Collection',
  'Sculptural Collection',
  'Premium Gift Collection',
  'Botanical',
  'Woody & Amber',
  'Floral & Citrus',
];

function matchesPriceBand(price: number, band: PriceBand): boolean {
  if (band === 'under-1500') return price < 1500;
  if (band === '1500-2999') return price >= 1500 && price < 3000;
  if (band === '3000-plus') return price >= 3000;
  return true;
}

function sortCandles(list: ManagedCandle[], sortBy: ShopSortOption): ManagedCandle[] {
  const copy = [...list];
  if (sortBy === 'price-asc') return copy.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') return copy.sort((a, b) => b.price - a.price);
  if (sortBy === 'alpha-asc') return copy.sort((a, b) => a.name.localeCompare(b.name));
  return copy;
}

/* ============================================================================
 * 1. DEDICATED SHOP ALL PAGE (/shop)
 * Complete 20-product catalogue with real filters, sorting, grid density & load-more
 * ========================================================================== */
interface ShopAllPageProps {
  candles: ManagedCandle[];
  initialSearchQuery?: string;
  onSelectCandle: (candle: Candle) => void;
  onQuickAdd: (candle: Candle) => void;
  onNavigateHome: () => void;
  onNavigateCollection: (slug: CollectionSlug) => void;
}

export function ShopAllPage({
  candles,
  initialSearchQuery = '',
  onSelectCandle,
  onQuickAdd,
  onNavigateHome,
  onNavigateCollection,
}: ShopAllPageProps) {
  const [searchTerm, setSearchTerm] = useState(initialSearchQuery);
  const [selectedCollection, setSelectedCollection] = useState<CandleCollection | 'All'>('All');
  const [priceBand, setPriceBand] = useState<PriceBand>('all');
  const [fragranceFamily, setFragranceFamily] = useState<string>('All');
  const [productType, setProductType] = useState<string>('All');
  const [availability, setAvailability] = useState<AvailabilityFilter>('all');
  const [sortBy, setSortBy] = useState<ShopSortOption>('featured');
  const [desktopCols, setDesktopCols] = useState<3 | 4>(4);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    setSearchTerm(initialSearchQuery);
  }, [initialSearchQuery]);

  const fragranceFamilies = useMemo(() => {
    const set = new Set<string>();
    candles.forEach((c) => set.add(c.fragranceFamily));
    return ['All', ...Array.from(set)];
  }, [candles]);

  const productTypes = useMemo(() => {
    const set = new Set<string>();
    candles.forEach((c) => set.add(c.normalizedProductType));
    return ['All', ...Array.from(set)];
  }, [candles]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCollection !== 'All') count += 1;
    if (priceBand !== 'all') count += 1;
    if (fragranceFamily !== 'All') count += 1;
    if (productType !== 'All') count += 1;
    if (availability !== 'all') count += 1;
    if (searchTerm.trim()) count += 1;
    return count;
  }, [selectedCollection, priceBand, fragranceFamily, productType, availability, searchTerm]);

  const filteredCandles = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const matched = candles.filter((candle) => {
      if (
        selectedCollection !== 'All' &&
        candle.collection !== selectedCollection &&
        !candle.secondaryCollections?.includes(selectedCollection)
      )
        return false;
      if (!matchesPriceBand(candle.price, priceBand)) return false;
      if (fragranceFamily !== 'All' && candle.fragranceFamily !== fragranceFamily) return false;
      if (productType !== 'All' && candle.normalizedProductType !== productType) return false;
      if (availability === 'in-stock' && !candle.available) return false;
      if (availability === 'out-of-stock' && candle.available) return false;
      if (q) {
        const haystack = [
          candle.name,
          candle.collection,
          ...(candle.secondaryCollections ?? []),
          candle.scentSummary,
          candle.fragrance ?? '',
          candle.fragranceFamily,
          candle.normalizedProductType,
          candle.shortSummary ?? '',
          candle.tagline,
          ...candle.description,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    return sortCandles(matched, sortBy);
  }, [
    candles,
    selectedCollection,
    priceBand,
    fragranceFamily,
    productType,
    availability,
    searchTerm,
    sortBy,
  ]);

  const isFiltered = activeFilterCount > 0;
  const displayedCandles = isFiltered
    ? filteredCandles
    : filteredCandles.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredCandles.length - displayedCandles.length);

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCollection('All');
    setPriceBand('all');
    setFragranceFamily('All');
    setProductType('All');
    setAvailability('all');
    setSortBy('featured');
  };

  return (
    <div className="bg-[#D8C3A5] min-h-[75vh]">
      {/* Breadcrumb & Page Introduction */}
      <section className="bg-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
          <nav aria-label="Breadcrumb" className="text-[11px] font-sans font-semibold tracking-[0.12em] uppercase text-[#171717] flex items-center gap-2">
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-[#064E3B] cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#064E3B]">Shop All</span>
          </nav>

          <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#064E3B] uppercase">
                COMPLETE ATELIER CATALOGUE
              </p>
              <h1 className="mt-1.5 font-serif font-semibold text-4xl sm:text-5xl tracking-tight text-[#171717]">
                Shop All Candles
              </h1>
              <p className="mt-3 font-sans text-sm sm:text-[15px] leading-relaxed text-[#171717] max-w-[60ch]">
                Explore all {candles.length} small-batch handcrafted GLORYA creations — from
                sculptural fluted pillars and festive keepsake boxes to botanical and woody soy wax
                vessels.
              </p>
            </div>

            {/* Quick Collection Page Links (Desktop lg+ unchanged) */}
            <div className="hidden lg:flex flex-wrap gap-2">
              {CORE_COLLECTIONS.map((slug) => {
                const meta = COLLECTION_META_MAP[slug];
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => onNavigateCollection(slug)}
                    className="min-h-[38px] px-3 bg-[#D8C3A5] border border-[#171717] text-[#171717] font-sans text-[11px] font-semibold tracking-[0.06em] cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
                  >
                    {meta.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile-Only (< lg) Sticky Compact Search + Horizontal Scrollable Collection Pills */}
      <div className="lg:hidden sticky top-[69px] sm:top-[75px] z-30 bg-[#FFFFFF] border-b border-[#171717] px-3 py-2.5 space-y-2">
        <div className="flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-3.5 h-3.5 text-[#171717] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <label htmlFor="mobile-shop-search-input" className="sr-only">
              Search candles
            </label>
            <input
              id="mobile-shop-search-input"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search candles, scents..."
              className="w-full min-h-[40px] pl-8 pr-8 bg-[#FFFFFF] border border-[#171717] font-sans text-xs text-[#171717] placeholder:text-[#171717]/65 focus:border-[#064E3B] focus:outline-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search query"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-[#171717] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setFiltersOpen((prev) => !prev)}
            aria-expanded={filtersOpen}
            className={`shrink-0 min-h-[40px] px-3 border font-sans text-[11px] font-semibold tracking-[0.06em] uppercase inline-flex items-center gap-1.5 cursor-pointer ${
              filtersOpen || activeFilterCount > 0
                ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                : 'bg-[#FFFFFF] border-[#171717] text-[#171717]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>{activeFilterCount > 0 ? `(${activeFilterCount})` : 'Filter'}</span>
          </button>
        </div>

        {/* Single-Row Horizontal Scrollable Collection Pills */}
        <div
          role="region"
          aria-label="Filter by collection"
          className="flex overflow-x-auto no-scrollbar gap-2 pb-0.5"
        >
          <button
            type="button"
            onClick={() => setSelectedCollection('All')}
            aria-pressed={selectedCollection === 'All'}
            className={`shrink-0 min-h-[32px] px-3 border font-sans text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              selectedCollection === 'All'
                ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                : 'bg-[#D8C3A5] border-[#171717] text-[#171717]'
            }`}
          >
            All ({candles.length})
          </button>
          {SHOP_COLLECTIONS.map((col) => {
            const active = selectedCollection === col;
            return (
              <button
                key={`pill-${col}`}
                type="button"
                onClick={() => setSelectedCollection(col)}
                aria-pressed={active}
                className={`shrink-0 min-h-[32px] px-3 border font-sans text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border-[#171717] text-[#171717]'
                }`}
              >
                {col}
              </button>
            );
          })}
        </div>
      </div>

      {/* Discovery Toolbar + Collapsible Filter Panel + Catalogue Grid */}
      <section className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-5 sm:py-8 lg:py-10">
        {/* Mobile Count + Sort Strip (< lg) */}
        <div className="lg:hidden flex items-center justify-between gap-2 mb-3">
          <p className="font-sans text-xs font-semibold text-[#171717] tabular-nums">
            {displayedCandles.length} of {filteredCandles.length} creations
          </p>
          <select
            aria-label="Sort products on mobile"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as ShopSortOption)}
            className="min-h-[36px] px-2.5 bg-[#FFFFFF] border border-[#171717] font-sans text-xs font-semibold text-[#171717] focus:border-[#064E3B] focus:outline-none cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="alpha-asc">Name: A to Z</option>
          </select>
        </div>

        {/* Desktop Toolbar (lg+ 100% unchanged) */}
        <div className="hidden lg:flex bg-[#FFFFFF] border border-[#171717] p-4 flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              aria-expanded={filtersOpen}
              className={`min-h-[44px] px-4 border font-sans text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-2 cursor-pointer transition-colors ${
                filtersOpen || activeFilterCount > 0
                  ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
            </button>

            <div className="relative flex-initial w-64 min-w-[180px]">
              <Search
                className="w-3.5 h-3.5 text-[#171717] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <label htmlFor="shop-search-input" className="sr-only">
                Filter products by keyword
              </label>
              <input
                id="shop-search-input"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search name, scent, wax..."
                className="w-full min-h-[44px] pl-9 pr-8 bg-[#FFFFFF] border border-[#171717] font-sans text-xs text-[#171717] placeholder:text-[#171717]/65 focus:border-[#064E3B] focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search query"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-[#171717] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
              )}
            </div>

            <p className="font-sans text-xs font-semibold text-[#171717] tabular-nums px-1">
              Showing {displayedCandles.length} of {filteredCandles.length}{' '}
              {filteredCandles.length === 1 ? 'creation' : 'creations'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="shop-sort-select" className="font-sans text-[11px] font-semibold tracking-[0.1em] uppercase text-[#171717]">
              Sort:
            </label>
            <select
              id="shop-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as ShopSortOption)}
              className="min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] font-sans text-xs font-semibold text-[#171717] focus:border-[#064E3B] focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="alpha-asc">Alphabetical: A to Z</option>
            </select>

            {/* Desktop Grid Density Toggle */}
            <div className="hidden lg:inline-flex border border-[#171717]" role="group" aria-label="Grid layout density">
              <button
                type="button"
                onClick={() => setDesktopCols(3)}
                aria-pressed={desktopCols === 3}
                aria-label="3 columns grid"
                className={`min-h-[44px] w-10 flex items-center justify-center cursor-pointer transition-colors ${
                  desktopCols === 3
                    ? 'bg-[#064E3B] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#D8C3A5]'
                }`}
              >
                <Grid2x2 className="w-4 h-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => setDesktopCols(4)}
                aria-pressed={desktopCols === 4}
                aria-label="4 columns grid"
                className={`min-h-[44px] w-10 flex items-center justify-center border-l border-[#171717] cursor-pointer transition-colors ${
                  desktopCols === 4
                    ? 'bg-[#064E3B] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#D8C3A5]'
                }`}
              >
                <Grid3x3 className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Real Multi-Attribute Filter Drawer */}
        {filtersOpen && (
          <div className="mt-4 bg-[#FFFFFF] border border-[#171717] p-5 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label htmlFor="filter-collection" className="block font-sans text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase mb-1.5">
                  Collection
                </label>
                <select
                  id="filter-collection"
                  value={selectedCollection}
                  onChange={(e) => setSelectedCollection(e.target.value as CandleCollection | 'All')}
                  className="w-full min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold text-[#171717] focus:border-[#064E3B] focus:outline-none"
                >
                  <option value="All">All Collections ({candles.length})</option>
                  {SHOP_COLLECTIONS.map((col) => (
                    <option key={col} value={col}>
                      {col} ({candles.filter((c) => c.collection === col).length})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-price" className="block font-sans text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase mb-1.5">
                  Price Range (INR)
                </label>
                <select
                  id="filter-price"
                  value={priceBand}
                  onChange={(e) => setPriceBand(e.target.value as PriceBand)}
                  className="w-full min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold text-[#171717] focus:border-[#064E3B] focus:outline-none"
                >
                  <option value="all">All Prices</option>
                  <option value="under-1500">Under ₹1,500</option>
                  <option value="1500-2999">₹1,500 – ₹2,999</option>
                  <option value="3000-plus">₹3,000 &amp; Above</option>
                </select>
              </div>

              <div>
                <label htmlFor="filter-fragrance" className="block font-sans text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase mb-1.5">
                  Fragrance Family
                </label>
                <select
                  id="filter-fragrance"
                  value={fragranceFamily}
                  onChange={(e) => setFragranceFamily(e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold text-[#171717] focus:border-[#064E3B] focus:outline-none"
                >
                  {fragranceFamilies.map((family) => (
                    <option key={family} value={family}>
                      {family === 'All' ? 'All Fragrances' : family}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-type" className="block font-sans text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase mb-1.5">
                  Product Type
                </label>
                <select
                  id="filter-type"
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  className="w-full min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold text-[#171717] focus:border-[#064E3B] focus:outline-none"
                >
                  {productTypes.map((type) => (
                    <option key={type} value={type}>
                      {type === 'All' ? 'All Product Types' : type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-availability" className="block font-sans text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase mb-1.5">
                  Availability
                </label>
                <select
                  id="filter-availability"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value as AvailabilityFilter)}
                  className="w-full min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold text-[#171717] focus:border-[#064E3B] focus:outline-none"
                >
                  <option value="all">All Stock Statuses</option>
                  <option value="in-stock">In Stock Only</option>
                  <option value="out-of-stock">Out of Stock</option>
                </select>
              </div>
            </div>

            {activeFilterCount > 0 && (
              <div className="mt-4 pt-4 border-t border-[#D8C3A5] flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-[#171717]">
                  {filteredCandles.length} matching{' '}
                  {filteredCandles.length === 1 ? 'product' : 'products'} found.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="min-h-[38px] px-4 bg-[#171717] text-[#FFFFFF] text-[11px] font-semibold tracking-[0.1em] uppercase cursor-pointer hover:bg-[#064E3B] transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* Product Grid or Refined Empty State */}
        {displayedCandles.length === 0 ? (
          <div className="mt-8 bg-[#FFFFFF] border border-[#171717] p-10 sm:p-14 text-center">
            <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#064E3B] uppercase">
              NO MATCHING CREATIONS
            </p>
            <h2 className="mt-2 font-serif font-semibold text-3xl text-[#171717]">
              No candles match your current filters
            </h2>
            <p className="mt-2 font-sans text-sm text-[#171717] max-w-md mx-auto">
              Adjust your collection, fragrance family, or price band to explore the full GLORYA
              catalogue.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-6 min-h-[46px] px-7 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <>
            <div
              className={`mt-4 lg:mt-6 grid grid-cols-2 md:grid-cols-3 ${
                desktopCols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
              } gap-2.5 sm:gap-4 lg:gap-6`}
            >
              {displayedCandles.map((candle) => (
                <ProductCard
                  key={candle.id}
                  candle={candle}
                  compactMobile
                  onSelect={onSelectCandle}
                  onQuickAdd={onQuickAdd}
                />
              ))}
            </div>

            {/* Load More / Show All Control */}
            {remainingCount > 0 && (
              <div className="mt-10 flex flex-col items-center gap-3">
                <p className="font-sans text-xs font-semibold text-[#171717] tabular-nums">
                  Viewing {displayedCandles.length} of {filteredCandles.length} handcrafted candles
                </p>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredCandles.length)}
                  className="min-h-[48px] px-8 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
                >
                  <span>Load Remaining {remainingCount} Candles</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. DEDICATED COLLECTION PAGE (/collections/<slug>)
 * Supports Candles, Festive, Sculptural, Premium Gifts, Gift Sets, Bath & Body,
 * Botanical, Woody & Amber, and Floral & Citrus
 * ========================================================================== */
interface CollectionPageProps {
  slug: CollectionSlug;
  candles: ManagedCandle[];
  onSelectCandle: (candle: Candle) => void;
  onQuickAdd: (candle: Candle) => void;
  onNavigateHome: () => void;
  onNavigateShop: () => void;
  onNavigateCollection: (slug: CollectionSlug) => void;
  onNavigateContact: () => void;
  onSubscribeWaitlist: (email: string) => { ok: boolean; message: string };
}

export function CollectionPage({
  slug,
  candles,
  onSelectCandle,
  onQuickAdd,
  onNavigateHome,
  onNavigateShop,
  onNavigateCollection,
  onNavigateContact,
  onSubscribeWaitlist,
}: CollectionPageProps) {
  const meta = COLLECTION_META_MAP[slug] ?? COLLECTION_META_MAP.candles;
  const collectionCandles = useMemo(
    () => getCandlesForCollection(candles, slug),
    [candles, slug]
  );

  const [priceBand, setPriceBand] = useState<PriceBand>('all');
  const [availability, setAvailability] = useState<AvailabilityFilter>('all');
  const [sortBy, setSortBy] = useState<ShopSortOption>('featured');
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistStatus, setWaitlistStatus] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  useEffect(() => {
    setPriceBand('all');
    setAvailability('all');
    setSortBy('featured');
  }, [slug]);

  const filteredItems = useMemo(() => {
    const matched = collectionCandles.filter((c) => {
      if (!matchesPriceBand(c.price, priceBand)) return false;
      if (availability === 'in-stock' && !c.available) return false;
      if (availability === 'out-of-stock' && c.available) return false;
      return true;
    });
    return sortCandles(matched, sortBy);
  }, [collectionCandles, priceBand, availability, sortBy]);

  const relatedCollections = useMemo(
    () => CORE_COLLECTIONS.filter((c) => c !== slug).slice(0, 4),
    [slug]
  );

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = waitlistEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setWaitlistStatus({ ok: false, message: 'Please enter a valid email address.' });
      return;
    }
    const res = onSubscribeWaitlist(trimmed);
    setWaitlistStatus(res);
    if (res.ok) setWaitlistEmail('');
  };

  // Special Honest Atelier Preview for /collections/bath-body
  if (slug === 'bath-body') {
    const bathCompanions = candles
      .filter((c) => c.collection === 'Botanical' || c.collection === 'Floral & Citrus')
      .slice(0, 4);

    return (
      <div className="bg-[#D8C3A5] min-h-[75vh]">
        <section className="bg-[#FFFFFF] border-b border-[#171717]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
            <nav aria-label="Breadcrumb" className="text-[11px] font-sans font-semibold tracking-[0.12em] uppercase text-[#171717] flex items-center gap-2">
              <button type="button" onClick={onNavigateHome} className="hover:text-[#064E3B] cursor-pointer">
                Home
              </button>
              <span aria-hidden="true">/</span>
              <button type="button" onClick={onNavigateShop} className="hover:text-[#064E3B] cursor-pointer">
                Shop
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#064E3B]">Bath &amp; Body</span>
            </nav>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 border border-[#171717] bg-[#FFFFFF]">
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#171717]">
                <div>
                  <p className="inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
                    <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                    <span>{meta.eyebrow}</span>
                  </p>
                  <h1 className="mt-3 font-serif font-semibold text-4xl sm:text-5xl tracking-tight leading-[1.08] text-[#171717]">
                    Botanical Bath &amp; Body — Coming Soon
                  </h1>
                  <p className="mt-4 font-sans text-sm sm:text-[15px] leading-[1.8] text-[#171717] max-w-[54ch]">
                    {meta.description} We publish products only once batch testing and packaging are
                    complete. Join the private waitlist to receive launch notification first.
                  </p>
                </div>

                <div className="mt-7 pt-6 border-t border-[#D8C3A5]">
                  {waitlistStatus?.ok ? (
                    <div className="p-4 bg-[#064E3B] text-[#FFFFFF] text-xs font-medium flex items-center gap-2">
                      <Check className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                      <span>{waitlistStatus.message}</span>
                    </div>
                  ) : (
                    <form onSubmit={handleWaitlistSubmit} noValidate className="space-y-2.5">
                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <label htmlFor="bath-waitlist-email" className="sr-only">
                          Email for Bath &amp; Body waitlist
                        </label>
                        <input
                          id="bath-waitlist-email"
                          type="email"
                          required
                          value={waitlistEmail}
                          onChange={(e) => {
                            setWaitlistEmail(e.target.value);
                            if (waitlistStatus) setWaitlistStatus(null);
                          }}
                          placeholder="Enter email for early release access"
                          className="flex-1 min-w-0 min-h-[46px] px-4 bg-[#FFFFFF] border border-[#171717] text-sm text-[#171717] focus:border-[#064E3B] focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="min-h-[46px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors whitespace-nowrap"
                        >
                          Notify Me
                        </button>
                      </div>
                      {waitlistStatus && !waitlistStatus.ok && (
                        <p role="alert" className="text-xs font-semibold text-[#171717]">
                          {waitlistStatus.message}
                        </p>
                      )}
                    </form>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-[#D8C3A5] overflow-hidden">
                <img
                  src={meta.bannerImage}
                  alt="GLORYA Raipur studio formulation bench"
                  className="lg:absolute lg:inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
          <div className="pb-5 border-b border-[#171717] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
                AVAILABLE TODAY FOR YOUR BATH SANCTUARY
              </p>
              <h2 className="mt-1.5 font-serif font-semibold text-3xl sm:text-4xl text-[#171717]">
                Botanical &amp; Floral Candles
              </h2>
            </div>
            <button
              type="button"
              onClick={onNavigateShop}
              className="min-h-[42px] px-5 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors self-start sm:self-auto"
            >
              Shop All Candles
            </button>
          </div>
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
            {bathCompanions.map((candle) => (
              <ProductCard
                key={candle.id}
                candle={candle}
                compactMobile
                onSelect={onSelectCandle}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#D8C3A5] min-h-[75vh]">
      {/* Collection Hero Banner */}
      <section className="bg-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
          <nav aria-label="Breadcrumb" className="text-[11px] font-sans font-semibold tracking-[0.12em] uppercase text-[#171717] flex flex-wrap items-center gap-2">
            <button type="button" onClick={onNavigateHome} className="hover:text-[#064E3B] cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button type="button" onClick={onNavigateShop} className="hover:text-[#064E3B] cursor-pointer">
              Shop
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#064E3B]">{meta.title}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#171717] bg-[#D8C3A5]">
            <div className="lg:col-span-7 p-6 sm:p-10 bg-[#FFFFFF] flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#171717]">
              <div>
                <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#064E3B] uppercase">
                  {meta.eyebrow}
                </p>
                <h1 className="mt-2.5 font-serif font-semibold text-4xl sm:text-5xl tracking-tight leading-[1.08] text-[#171717]">
                  {meta.title}
                </h1>
                <p className="mt-4 font-sans text-sm sm:text-[15px] leading-[1.8] text-[#171717] max-w-[54ch]">
                  {meta.description}
                </p>
              </div>

              <div className="pt-5 border-t border-[#D8C3A5] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                      PIECES IN COLLECTION
                    </p>
                    <p className="font-serif font-semibold text-2xl text-[#171717] tabular-nums">
                      {collectionCandles.length}
                    </p>
                  </div>
                  {collectionCandles.length > 0 && (
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                        PRICE RANGE
                      </p>
                      <p className="font-serif font-semibold text-2xl text-[#171717] tabular-nums">
                        {formatINR(Math.min(...collectionCandles.map((c) => c.price)))}
                        {collectionCandles.length > 1
                          ? ` – ${formatINR(Math.max(...collectionCandles.map((c) => c.price)))}`
                          : ''}
                      </p>
                    </div>
                  )}
                </div>

                {(slug === 'gift-sets' || slug === 'premium-gifts') && (
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={WHATSAPP_CONCIERGE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] px-4 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-[11px] font-semibold tracking-[0.1em] uppercase inline-flex items-center hover:bg-[#171717] hover:border-[#171717] transition-colors"
                    >
                      Bulk &amp; Wedding Gifting
                    </a>
                    <button
                      type="button"
                      onClick={onNavigateContact}
                      className="min-h-[42px] px-4 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-[11px] font-semibold tracking-[0.1em] uppercase cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
                    >
                      Custom Inquiry
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[300px] overflow-hidden bg-[#D8C3A5]">
              <img
                src={meta.bannerImage}
                alt={`${meta.title} — GLORYA`}
                className="lg:absolute lg:inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile-Only (< lg) Sticky Horizontal Scrollable Collection Quick-Switcher */}
      <div className="lg:hidden sticky top-[69px] sm:top-[75px] z-30 bg-[#FFFFFF] border-b border-[#171717] px-3 py-2">
        <div
          role="region"
          aria-label="Switch collection"
          className="flex overflow-x-auto no-scrollbar gap-2"
        >
          <button
            type="button"
            onClick={onNavigateShop}
            className="shrink-0 min-h-[32px] px-3 bg-[#D8C3A5] border border-[#171717] text-[#171717] font-sans text-[11px] font-semibold whitespace-nowrap cursor-pointer"
          >
            All ({candles.length})
          </button>
          {CORE_COLLECTIONS.map((colSlug) => {
            const colMeta = COLLECTION_META_MAP[colSlug];
            const isCurrent = colSlug === slug;
            return (
              <button
                key={`m-col-${colSlug}`}
                type="button"
                onClick={() => onNavigateCollection(colSlug)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`shrink-0 min-h-[32px] px-3 border font-sans text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  isCurrent
                    ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border-[#171717] text-[#171717]'
                }`}
              >
                {colMeta.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Collection Filters, Sort & Product Grid */}
      <section className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-6 sm:py-10 lg:py-12">
        <div className="bg-[#FFFFFF] border border-[#171717] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-sans text-xs font-semibold text-[#171717] tabular-nums">
            Showing {filteredItems.length} of {collectionCandles.length}{' '}
            {collectionCandles.length === 1 ? 'creation' : 'creations'} in {meta.title}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter collection by price"
              value={priceBand}
              onChange={(e) => setPriceBand(e.target.value as PriceBand)}
              className="min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold text-[#171717] focus:border-[#064E3B] focus:outline-none cursor-pointer"
            >
              <option value="all">All Prices</option>
              <option value="under-1500">Under ₹1,500</option>
              <option value="1500-2999">₹1,500 – ₹2,999</option>
              <option value="3000-plus">₹3,000 &amp; Above</option>
            </select>

            <select
              aria-label="Filter collection by availability"
              value={availability}
              onChange={(e) => setAvailability(e.target.value as AvailabilityFilter)}
              className="min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold text-[#171717] focus:border-[#064E3B] focus:outline-none cursor-pointer"
            >
              <option value="all">All Availability</option>
              <option value="in-stock">In Stock Only</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>

            <select
              aria-label="Sort collection products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as ShopSortOption)}
              className="min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold text-[#171717] focus:border-[#064E3B] focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="alpha-asc">Alphabetical: A to Z</option>
            </select>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="mt-6 bg-[#FFFFFF] border border-[#171717] p-10 text-center">
            <h2 className="font-serif font-semibold text-3xl text-[#171717]">
              No matching pieces in {meta.title}
            </h2>
            <p className="mt-2 text-sm text-[#171717]">
              Clear your active filters to view all available pieces in this collection.
            </p>
            <button
              type="button"
              onClick={() => {
                setPriceBand('all');
                setAvailability('all');
              }}
              className="mt-5 min-h-[44px] px-6 bg-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#171717] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-5 lg:mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-6">
            {filteredItems.map((candle) => (
              <ProductCard
                key={candle.id}
                candle={candle}
                compactMobile
                onSelect={onSelectCandle}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        )}

        {/* Related Collections Strip */}
        <div className="mt-14 pt-8 border-t border-[#171717]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
                CONTINUE EXPLORING
              </p>
              <h2 className="mt-1 font-serif font-semibold text-3xl text-[#171717]">
                Related Collections
              </h2>
            </div>
            <button
              type="button"
              onClick={onNavigateShop}
              className="text-xs font-semibold tracking-[0.1em] uppercase text-[#064E3B] hover:text-[#171717] cursor-pointer self-start sm:self-auto"
            >
              View All {candles.length} Candles →
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedCollections.map((relSlug) => {
              const relMeta = COLLECTION_META_MAP[relSlug];
              const relCount = getCandlesForCollection(candles, relSlug).length;
              return (
                <button
                  key={relSlug}
                  type="button"
                  onClick={() => onNavigateCollection(relSlug)}
                  className="group bg-[#FFFFFF] border border-[#171717] p-4 sm:p-5 text-left flex flex-col justify-between gap-3 cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors"
                >
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#064E3B] group-hover:text-[#D8C3A5]">
                      {relCount} {relCount === 1 ? 'Piece' : 'Pieces'}
                    </p>
                    <h3 className="mt-1 font-serif font-semibold text-xl sm:text-2xl leading-tight">
                      {relMeta.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
