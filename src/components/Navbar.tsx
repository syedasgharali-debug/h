import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { Candle, formatINR } from '../data/candles';
import {
  COLLECTION_META_MAP,
  CollectionSlug,
  CORE_COLLECTIONS,
  getCandlesForCollection,
  ManagedCandle,
} from '../data/storeState';
import {
  GLORYA_SOCIAL_HANDLE,
  INSTAGRAM_URL,
  InstagramIcon,
  WHATSAPP_CONCIERGE_URL,
  WhatsAppIcon,
} from './SocialIcons';

export type ActiveNavSection =
  | 'home'
  | 'shop'
  | 'collections'
  | 'our-story'
  | 'about-us'
  | 'craftsmanship'
  | 'candle-care'
  | 'contact'
  | 'track-order'
  | 'account';

interface NavbarProps {
  activeSection: ActiveNavSection;
  candles: ManagedCandle[];
  cartCount: number;
  customerFirstName: string | null;
  onNavigateHome: () => void;
  onNavigateShop: (initialQuery?: string) => void;
  onNavigateCollection: (slug: CollectionSlug) => void;
  onNavigateOurStory: () => void;
  onNavigateAboutUs: () => void;
  onNavigateCraftsmanship: () => void;
  onNavigateCandleCare: () => void;
  onNavigateContact: () => void;
  onNavigateTrackOrder: () => void;
  onNavigateAccount: (initialTab?: 'signin' | 'signup') => void;
  onSelectCandle: (candle: Candle) => void;
  onOpenCart: () => void;
}

const QUICK_SEARCH_TERMS = ['Lavender', 'Rose', 'Fluted Pillar', 'Snowflake', 'Sandalwood', 'Festive'];

export function Navbar({
  activeSection,
  candles,
  cartCount,
  customerFirstName,
  onNavigateHome,
  onNavigateShop,
  onNavigateCollection,
  onNavigateOurStory,
  onNavigateAboutUs,
  onNavigateCraftsmanship,
  onNavigateCandleCare,
  onNavigateContact,
  onNavigateTrackOrder,
  onNavigateAccount,
  onSelectCandle,
  onOpenCart,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [collectionsMenuOpen, setCollectionsMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const closeDrawerBtnRef = useRef<HTMLButtonElement>(null);
  const collectionsRef = useRef<HTMLDivElement>(null);

  // Lock body scroll & close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeDrawerBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  // Close search overlay or collections dropdown on Escape / outside click
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setCollectionsMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        collectionsMenuOpen &&
        collectionsRef.current &&
        !collectionsRef.current.contains(e.target as Node)
      ) {
        setCollectionsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [collectionsMenuOpen]);

  const liveSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return candles.filter((candle) => {
      const text = [
        candle.name,
        candle.collection,
        candle.scentSummary,
        candle.fragrance ?? '',
        candle.fragranceFamily,
        candle.normalizedProductType,
        candle.shortSummary ?? '',
        ...candle.description,
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [candles, searchQuery]);

  const closeAllOverlays = () => {
    setMobileMenuOpen(false);
    setCollectionsMenuOpen(false);
    setSearchOpen(false);
  };

  const runNav = (action: () => void) => {
    closeAllOverlays();
    action();
  };

  const handleToggleSearch = () => {
    setCollectionsMenuOpen(false);
    setSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => searchInputRef.current?.focus(), 20);
      }
      return next;
    });
  };

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    onNavigateShop(q || undefined);
  };

  return (
    <>
      {/* Slim Announcement Bar */}
      <div className="no-print bg-[#064E3B] text-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 min-h-[34px] py-1.5 flex items-center justify-center text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.12em] text-[#FFFFFF]">
            <span className="hidden sm:inline">
              COMPLIMENTARY PAN-INDIA SHIPPING ABOVE ₹3,000 · SMALL-BATCH HAND-POURED IN MUMBAI
            </span>
            <span className="sm:hidden">FREE INDIA SHIPPING ABOVE ₹3,000 · HAND-POURED</span>
          </p>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="no-print sticky top-0 z-40 bg-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 h-[76px] lg:h-[88px] flex items-center justify-between gap-2 sm:gap-3">
          {/* Left Zone: Mobile Hamburger (< lg) / Logo on lg+ */}
          <div className="flex items-center gap-2 lg:gap-8 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="glorya-mobile-drawer"
              className="lg:hidden min-h-[44px] min-w-[44px] -ml-1.5 flex items-center justify-center text-[#171717] hover:text-[#064E3B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#064E3B]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>

            {/* Desktop Logo Left (Balanced with 6-item primary nav) */}
            <button
              type="button"
              onClick={() => runNav(onNavigateHome)}
              aria-label="GLORYA Candle — Return to homepage"
              className="hidden lg:inline-flex min-h-[44px] items-center shrink-0 cursor-pointer transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
            >
              <img
                src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
                alt="GLORYA Candle"
                referrerPolicy="no-referrer"
                className="h-14 xl:h-[62px] w-auto object-contain select-none"
              />
            </button>

            {/* Primary Desktop Navigation (Home, Shop, Collections, Our Story, About Us, Contact Us) */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-5 xl:gap-6 font-serif font-semibold text-[16px] tracking-[0.02em]"
            >
              <button
                type="button"
                onClick={() => runNav(onNavigateHome)}
                className={`min-h-[44px] inline-flex items-center whitespace-nowrap cursor-pointer transition-colors relative ${
                  activeSection === 'home' ? 'text-[#064E3B]' : 'text-[#171717] hover:text-[#064E3B]'
                }`}
              >
                Home
                {activeSection === 'home' && (
                  <span aria-hidden="true" className="absolute left-0 right-0 bottom-2.5 h-[1.5px] bg-[#064E3B]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => runNav(() => onNavigateShop())}
                className={`min-h-[44px] inline-flex items-center whitespace-nowrap cursor-pointer transition-colors relative ${
                  activeSection === 'shop' ? 'text-[#064E3B]' : 'text-[#171717] hover:text-[#064E3B]'
                }`}
              >
                Shop
                {activeSection === 'shop' && (
                  <span aria-hidden="true" className="absolute left-0 right-0 bottom-2.5 h-[1.5px] bg-[#064E3B]" />
                )}
              </button>

              {/* Collections Dropdown */}
              <div ref={collectionsRef} className="relative">
                <button
                  type="button"
                  onClick={() => setCollectionsMenuOpen((prev) => !prev)}
                  aria-expanded={collectionsMenuOpen}
                  aria-haspopup="menu"
                  className={`min-h-[44px] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors relative ${
                    activeSection === 'collections' || collectionsMenuOpen
                      ? 'text-[#064E3B]'
                      : 'text-[#171717] hover:text-[#064E3B]'
                  }`}
                >
                  <span>Collections</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      collectionsMenuOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  {activeSection === 'collections' && (
                    <span aria-hidden="true" className="absolute left-0 right-0 bottom-2.5 h-[1.5px] bg-[#064E3B]" />
                  )}
                </button>

                {collectionsMenuOpen && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full mt-0 w-[340px] bg-[#FFFFFF] border border-[#171717] z-50"
                  >
                    <div className="p-3 bg-[#D8C3A5] border-b border-[#171717] flex items-center justify-between">
                      <span className="font-sans text-[10px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
                        GLORYA COLLECTIONS
                      </span>
                      <button
                        type="button"
                        onClick={() => runNav(() => onNavigateShop())}
                        className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase text-[#171717] hover:text-[#064E3B] cursor-pointer"
                      >
                        Shop All ({candles.length}) →
                      </button>
                    </div>
                    <ul className="divide-y divide-[#D8C3A5] font-sans">
                      {(['candles', 'gift-sets', 'bath-body', ...CORE_COLLECTIONS] as CollectionSlug[]).map(
                        (slug) => {
                          const meta = COLLECTION_META_MAP[slug];
                          const count = getCandlesForCollection(candles, slug).length;
                          return (
                            <li key={slug}>
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => runNav(() => onNavigateCollection(slug))}
                                className="w-full px-4 py-2.5 text-left flex items-center justify-between text-xs font-semibold text-[#171717] hover:bg-[#064E3B] hover:text-[#FFFFFF] cursor-pointer transition-colors"
                              >
                                <span>{meta.title}</span>
                                <span className="text-[11px] tabular-nums opacity-85">
                                  {slug === 'bath-body' ? 'Preview' : count}
                                </span>
                              </button>
                            </li>
                          );
                        }
                      )}
                    </ul>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => runNav(onNavigateOurStory)}
                className={`min-h-[44px] inline-flex items-center whitespace-nowrap cursor-pointer transition-colors relative ${
                  activeSection === 'our-story'
                    ? 'text-[#064E3B]'
                    : 'text-[#171717] hover:text-[#064E3B]'
                }`}
              >
                Our Story
                {activeSection === 'our-story' && (
                  <span aria-hidden="true" className="absolute left-0 right-0 bottom-2.5 h-[1.5px] bg-[#064E3B]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => runNav(onNavigateAboutUs)}
                className={`min-h-[44px] inline-flex items-center whitespace-nowrap cursor-pointer transition-colors relative ${
                  activeSection === 'about-us'
                    ? 'text-[#064E3B]'
                    : 'text-[#171717] hover:text-[#064E3B]'
                }`}
              >
                About Us
                {activeSection === 'about-us' && (
                  <span aria-hidden="true" className="absolute left-0 right-0 bottom-2.5 h-[1.5px] bg-[#064E3B]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => runNav(onNavigateContact)}
                className={`min-h-[44px] inline-flex items-center whitespace-nowrap cursor-pointer transition-colors relative ${
                  activeSection === 'contact'
                    ? 'text-[#064E3B]'
                    : 'text-[#171717] hover:text-[#064E3B]'
                }`}
              >
                Contact Us
                {activeSection === 'contact' && (
                  <span aria-hidden="true" className="absolute left-0 right-0 bottom-2.5 h-[1.5px] bg-[#064E3B]" />
                )}
              </button>
            </nav>
          </div>

          {/* Mobile/Tablet Centered Logo (< lg) */}
          <button
            type="button"
            onClick={() => runNav(onNavigateHome)}
            aria-label="GLORYA Candle — Return to homepage"
            className="lg:hidden min-h-[44px] px-1 inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            <img
              src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
              alt="GLORYA Candle"
              referrerPolicy="no-referrer"
              className="h-[52px] sm:h-14 w-auto max-w-[175px] sm:max-w-[220px] object-contain select-none"
            />
          </button>

          {/* Right Zone: Search + Account + Shopping Bag */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleSearch}
              aria-label={searchOpen ? 'Close search' : 'Search candles'}
              aria-expanded={searchOpen}
              className={`min-h-[44px] min-w-[44px] flex items-center justify-center border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                searchOpen
                  ? 'border-[#064E3B] bg-[#064E3B] text-[#FFFFFF]'
                  : 'border-[#171717] bg-[#FFFFFF] text-[#171717] hover:border-[#064E3B] hover:text-[#064E3B]'
              }`}
            >
              {searchOpen ? (
                <X className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Search className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => runNav(() => onNavigateAccount('signin'))}
              aria-label="My Account and Orders"
              className={`hidden sm:inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-2.5 lg:px-3.5 text-xs font-sans font-semibold tracking-[0.05em] border whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                activeSection === 'account'
                  ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:border-[#064E3B] hover:text-[#064E3B]'
              }`}
            >
              <User className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden xl:inline">
                {customerFirstName ? customerFirstName : 'Account'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-4 text-xs font-sans font-semibold tracking-[0.08em] border whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                cartCount > 0
                  ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF] hover:bg-[#171717] hover:border-[#171717]'
                  : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden sm:inline tabular-nums">BAG ({cartCount})</span>
              <span className="sm:hidden tabular-nums font-semibold">{cartCount}</span>
            </button>
          </div>
        </div>

        {/* Live Instant Search Overlay */}
        {searchOpen && (
          <div className="bg-[#D8C3A5] border-t border-[#171717]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-4 space-y-4">
              <form onSubmit={handleSearchFormSubmit} className="flex items-center gap-2">
                <label htmlFor="header-search-input" className="sr-only">
                  Search candles by name, collection, or fragrance notes
                </label>
                <div className="relative flex-1 min-w-0">
                  <Search
                    className="w-4 h-4 text-[#171717] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    id="header-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search candles, collections, lavender, rose, sandalwood, ceramic..."
                    className="w-full min-h-[46px] pl-10 pr-10 bg-[#FFFFFF] border border-[#171717] font-sans text-sm text-[#171717] placeholder:text-[#171717]/65 focus:border-[#064E3B] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#171717] cursor-pointer"
                    >
                      <X className="w-4 h-4" strokeWidth={1.6} />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="min-h-[46px] px-5 text-xs font-sans font-semibold tracking-[0.1em] uppercase bg-[#064E3B] text-[#FFFFFF] border border-[#064E3B] cursor-pointer whitespace-nowrap shrink-0 hover:bg-[#171717] hover:border-[#171717] transition-colors"
                >
                  Search Shop
                </button>
              </form>

              {/* Quick Suggestions when empty */}
              {!searchQuery.trim() ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#064E3B] mr-1">
                    Popular Searches:
                  </span>
                  {QUICK_SEARCH_TERMS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setSearchQuery(term)}
                      className="min-h-[34px] px-3 bg-[#FFFFFF] border border-[#171717] font-sans text-xs font-semibold text-[#171717] cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              ) : liveSearchResults.length === 0 ? (
                <div className="bg-[#FFFFFF] border border-[#171717] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#171717]">
                      No creations matched &ldquo;{searchQuery}&rdquo;
                    </p>
                    <p className="text-xs text-[#171717] mt-0.5">
                      Try searching by fragrance (Lavender, Rose, Sandalwood) or collection name.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="min-h-[40px] px-4 bg-[#171717] text-[#FFFFFF] text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer self-start sm:self-auto"
                  >
                    Clear Search
                  </button>
                </div>
              ) : (
                <div className="bg-[#FFFFFF] border border-[#171717]">
                  <div className="px-4 py-2.5 bg-[#FFFFFF] border-b border-[#171717] flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#064E3B] uppercase tracking-[0.1em] tabular-nums">
                      {liveSearchResults.length} Matching{' '}
                      {liveSearchResults.length === 1 ? 'Creation' : 'Creations'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const q = searchQuery.trim();
                        setSearchOpen(false);
                        onNavigateShop(q);
                      }}
                      className="font-semibold text-[#171717] hover:text-[#064E3B] cursor-pointer"
                    >
                      View all in Shop →
                    </button>
                  </div>
                  <ul className="divide-y divide-[#D8C3A5] max-h-[300px] overflow-y-auto">
                    {liveSearchResults.slice(0, 6).map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            onSelectCandle(item);
                          }}
                          className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-[#D8C3A5]/45 cursor-pointer transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                              {item.collection}
                            </p>
                            <p className="font-serif font-semibold text-lg leading-tight text-[#171717] truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#171717] truncate">{item.scentSummary}</p>
                          </div>
                          <span className="font-sans text-xs font-semibold text-[#171717] tabular-nums shrink-0">
                            {formatINR(item.price)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Full-Height Mobile Navigation Drawer (< lg) */}
      {mobileMenuOpen && (
        <MobileNavDrawer
          candles={candles}
          cartCount={cartCount}
          customerFirstName={customerFirstName}
          closeDrawerBtnRef={closeDrawerBtnRef}
          onClose={() => setMobileMenuOpen(false)}
          runNav={runNav}
          onNavigateHome={onNavigateHome}
          onNavigateShop={onNavigateShop}
          onNavigateCollection={onNavigateCollection}
          onNavigateOurStory={onNavigateOurStory}
          onNavigateAboutUs={onNavigateAboutUs}
          onNavigateCraftsmanship={onNavigateCraftsmanship}
          onNavigateCandleCare={onNavigateCandleCare}
          onNavigateContact={onNavigateContact}
          onNavigateTrackOrder={onNavigateTrackOrder}
          onNavigateAccount={onNavigateAccount}
          onSelectCandle={onSelectCandle}
          onOpenCart={onOpenCart}
        />
      )}
    </>
  );
}

const COLLECTION_SCENT_NOTES: Partial<Record<CollectionSlug, string>> = {
  festive: 'Saffron, Lavender, Rose & Winter Pine',
  sculptural: 'Lotus, Matcha, Espresso & Velvet Rose',
  'premium-gifts': 'White Petal, Lavender & Soft Musk',
  botanical: 'Fig Leaf, Eucalyptus & Crushed Herbs',
  'woody-amber': 'Mysore Sandalwood, Oud & Warm Amber',
  'floral-citrus': 'Damask Rose, Neroli & Crisp Bergamot',
};

interface MobileNavDrawerProps {
  candles: ManagedCandle[];
  cartCount: number;
  customerFirstName: string | null;
  closeDrawerBtnRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  runNav: (action: () => void) => void;
  onNavigateHome: () => void;
  onNavigateShop: (initialQuery?: string) => void;
  onNavigateCollection: (slug: CollectionSlug) => void;
  onNavigateOurStory: () => void;
  onNavigateAboutUs: () => void;
  onNavigateCraftsmanship: () => void;
  onNavigateCandleCare: () => void;
  onNavigateContact: () => void;
  onNavigateTrackOrder: () => void;
  onNavigateAccount: (initialTab?: 'signin' | 'signup') => void;
  onSelectCandle: (candle: Candle) => void;
  onOpenCart: () => void;
}

function MobileNavDrawer({
  candles,
  cartCount,
  customerFirstName,
  closeDrawerBtnRef,
  onClose,
  runNav,
  onNavigateHome,
  onNavigateShop,
  onNavigateCollection,
  onNavigateOurStory,
  onNavigateAboutUs,
  onNavigateCraftsmanship,
  onNavigateCandleCare,
  onNavigateContact,
  onNavigateTrackOrder,
  onNavigateAccount,
  onSelectCandle,
  onOpenCart,
}: MobileNavDrawerProps) {
  const [drawerQuery, setDrawerQuery] = useState('');
  const [collectionsOpen, setCollectionsOpen] = useState(true);

  const normalizedQuery = drawerQuery.trim().toLowerCase();

  const matchingCollections = useMemo(() => {
    if (!normalizedQuery) return [];
    return CORE_COLLECTIONS.filter((slug) => {
      const meta = COLLECTION_META_MAP[slug];
      const notes = COLLECTION_SCENT_NOTES[slug] ?? '';
      return `${meta.title} ${notes} ${meta.description}`.toLowerCase().includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const matchingProducts = useMemo(() => {
    if (!normalizedQuery) return [];
    return candles.filter((candle) =>
      [
        candle.name,
        candle.collection,
        candle.scentSummary,
        candle.fragrance ?? '',
        candle.fragranceFamily,
        candle.shortSummary ?? '',
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [candles, normalizedQuery]);

  return (
    <div
      id="glorya-mobile-drawer"
      className="no-print lg:hidden fixed inset-0 z-50 flex bg-[#171717]/45"
      role="dialog"
      aria-modal="true"
      aria-label="GLORYA Mobile Navigation"
    >
      <div className="w-full max-w-[360px] h-full bg-[#FFFFFF] border-r border-[#171717] flex flex-col overflow-hidden">
        {/* Drawer Header */}
        <div className="px-5 h-[72px] border-b border-[#171717] flex items-center justify-between shrink-0 bg-[#FFFFFF]">
          <button
            type="button"
            onClick={() => runNav(onNavigateHome)}
            aria-label="GLORYA Candle — Home"
            className="min-h-[44px] inline-flex items-center cursor-pointer"
          >
            <img
              src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
              alt="GLORYA Candle"
              referrerPolicy="no-referrer"
              className="h-[50px] w-auto object-contain select-none"
            />
          </button>
          <button
            ref={closeDrawerBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#171717] hover:text-[#064E3B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#064E3B]"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Real-Time Search Bar Inside Drawer */}
        <div className="px-5 py-3 bg-[#D8C3A5] border-b border-[#171717] shrink-0">
          <label htmlFor="drawer-live-search" className="sr-only">
            Search GLORYA candles and collections
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#171717] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <input
              id="drawer-live-search"
              type="text"
              value={drawerQuery}
              onChange={(e) => setDrawerQuery(e.target.value)}
              placeholder="Search candles, scents, collections..."
              className="w-full min-h-[44px] pl-9 pr-9 bg-[#FFFFFF] border border-[#171717] font-sans text-xs text-[#171717] placeholder:text-[#171717]/65 focus:border-[#064E3B] focus:outline-none"
            />
            {drawerQuery && (
              <button
                type="button"
                onClick={() => setDrawerQuery('')}
                aria-label="Clear search"
                className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center text-[#171717] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Navigation Content or Instant Search Results */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-7">
          {normalizedQuery ? (
            <div className="space-y-6">
              {matchingCollections.length > 0 && (
                <div>
                  <p className="font-sans text-[10px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase mb-2">
                    Matching Collections ({matchingCollections.length})
                  </p>
                  <ul className="divide-y divide-[#D8C3A5] border-y border-[#D8C3A5]">
                    {matchingCollections.map((slug) => {
                      const meta = COLLECTION_META_MAP[slug];
                      return (
                        <li key={slug}>
                          <button
                            type="button"
                            onClick={() => runNav(() => onNavigateCollection(slug))}
                            className="w-full min-h-[48px] py-2.5 text-left flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <div>
                              <span className="block font-serif font-semibold text-lg text-[#171717]">
                                {meta.title}
                              </span>
                              <span className="block font-sans text-[11px] text-[#064E3B]">
                                {COLLECTION_SCENT_NOTES[slug]}
                              </span>
                            </div>
                            <ChevronRight className="w-4 h-4 text-[#171717] shrink-0" strokeWidth={1.5} />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="font-sans text-[10px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase tabular-nums">
                    Matching Products ({matchingProducts.length})
                  </p>
                  {matchingProducts.length > 0 && (
                    <button
                      type="button"
                      onClick={() => runNav(() => onNavigateShop(drawerQuery.trim()))}
                      className="font-sans text-[11px] font-semibold text-[#171717] underline underline-offset-4 cursor-pointer"
                    >
                      View all
                    </button>
                  )}
                </div>

                {matchingProducts.length === 0 ? (
                  <p className="py-6 text-xs text-[#171717] border-y border-[#D8C3A5]">
                    No candles matched &ldquo;{drawerQuery}&rdquo;. Try lavender, matcha, lotus, or festive.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#D8C3A5] border-y border-[#D8C3A5]">
                    {matchingProducts.slice(0, 8).map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => runNav(() => onSelectCandle(item))}
                          className="w-full min-h-[52px] py-2.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <span className="block font-serif font-semibold text-base text-[#171717] truncate">
                              {item.name}
                            </span>
                            <span className="block font-sans text-[11px] text-[#064E3B] truncate">
                              {item.scentSummary}
                            </span>
                          </div>
                          <span className="font-sans text-xs font-semibold text-[#171717] tabular-nums shrink-0">
                            {formatINR(item.price)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* SECTION 1: MAIN NAVIGATION (SERIF) */}
              <nav aria-label="Main Navigation">
                <p className="font-sans text-[10px] font-semibold tracking-[0.18em] text-[#064E3B] uppercase mb-2">
                  Main Navigation
                </p>
                <ul className="divide-y divide-[#D8C3A5] border-y border-[#D8C3A5]">
                  {[
                    { label: 'Shop All', onClick: () => onNavigateShop() },
                    { label: 'Candles', onClick: () => onNavigateCollection('candles') },
                    { label: 'Bath & Body', onClick: () => onNavigateCollection('bath-body') },
                    { label: 'Gift Sets', onClick: () => onNavigateCollection('gift-sets') },
                    { label: 'Festive Collection', onClick: () => onNavigateCollection('festive') },
                  ].map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => runNav(item.onClick)}
                        className="w-full min-h-[48px] py-2.5 text-left flex items-center justify-between font-serif font-semibold text-[21px] tracking-[0.01em] text-[#171717] hover:text-[#064E3B] cursor-pointer transition-colors"
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="w-4 h-4 text-[#064E3B] shrink-0" strokeWidth={1.6} />
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* SECTION 2: COLLECTIONS (COLLAPSIBLE WITH SUBTLE SCENT NOTES) */}
              <nav aria-label="Collections">
                <button
                  type="button"
                  onClick={() => setCollectionsOpen((prev) => !prev)}
                  aria-expanded={collectionsOpen}
                  className="w-full min-h-[44px] flex items-center justify-between border-b border-[#171717] pb-2 cursor-pointer"
                >
                  <span className="font-sans text-[10px] font-semibold tracking-[0.18em] text-[#064E3B] uppercase">
                    Collections
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#171717] transition-transform duration-200 ${
                      collectionsOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </button>

                {collectionsOpen && (
                  <ul className="divide-y divide-[#D8C3A5] border-b border-[#D8C3A5]">
                    {CORE_COLLECTIONS.map((slug) => {
                      const meta = COLLECTION_META_MAP[slug];
                      const count = getCandlesForCollection(candles, slug).length;
                      const notes = COLLECTION_SCENT_NOTES[slug];
                      return (
                        <li key={slug}>
                          <button
                            type="button"
                            onClick={() => runNav(() => onNavigateCollection(slug))}
                            className="w-full min-h-[52px] py-2.5 text-left flex items-center justify-between gap-3 hover:text-[#064E3B] cursor-pointer transition-colors"
                          >
                            <div className="min-w-0">
                              <span className="block font-sans font-semibold text-sm text-[#171717]">
                                {meta.title}
                              </span>
                              {notes && (
                                <span className="block mt-0.5 font-sans text-[11px] text-[#064E3B] truncate">
                                  {notes}
                                </span>
                              )}
                            </div>
                            <span className="text-xs font-semibold text-[#171717] tabular-nums shrink-0">
                              {count}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </nav>

              {/* SECTION 3: DISCOVER GLORYA */}
              <nav aria-label="Discover GLORYA">
                <p className="font-sans text-[10px] font-semibold tracking-[0.18em] text-[#064E3B] uppercase mb-2">
                  Discover GLORYA
                </p>
                <ul className="divide-y divide-[#D8C3A5] border-y border-[#D8C3A5]">
                  {[
                    { label: 'Our Story', onClick: onNavigateOurStory },
                    { label: 'About Us', onClick: onNavigateAboutUs },
                    { label: 'Craftsmanship', onClick: onNavigateCraftsmanship },
                    { label: 'Candle Care Guide', onClick: onNavigateCandleCare },
                    { label: 'Contact Us', onClick: onNavigateContact },
                    { label: 'Track My Order', onClick: onNavigateTrackOrder },
                  ].map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => runNav(item.onClick)}
                        className="w-full min-h-[44px] py-2 text-left flex items-center justify-between font-sans font-semibold text-sm text-[#171717] hover:text-[#064E3B] cursor-pointer transition-colors"
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#171717] shrink-0" strokeWidth={1.6} />
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </>
          )}
        </div>

        {/* SECTION 4: MY ACCOUNT — ANCHORED FOOTER BLOCK */}
        <div className="p-4 bg-[#D8C3A5] border-t border-[#171717] space-y-2.5 shrink-0">
          <p className="font-sans text-[10px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
            My Account
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => runNav(() => onNavigateAccount('signin'))}
              className="min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] cursor-pointer transition-colors truncate"
            >
              <User className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span className="truncate">
                {customerFirstName ? customerFirstName : 'Login / Register'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => runNav(() => onNavigateAccount('signin'))}
              className="min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-[11px] font-semibold inline-flex items-center justify-center hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] cursor-pointer transition-colors"
            >
              My Orders
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCart();
            }}
            className="w-full min-h-[46px] bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.1em] flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            <span className="tabular-nums">VIEW SHOPPING BAG ({cartCount})</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="min-h-[40px] px-2.5 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors truncate"
            >
              <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{GLORYA_SOCIAL_HANDLE}</span>
            </a>
            <a
              href={WHATSAPP_CONCIERGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="min-h-[40px] px-2.5 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors truncate"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Close mobile menu backdrop"
        onClick={onClose}
        className="flex-1 cursor-default"
      />
    </div>
  );
}
