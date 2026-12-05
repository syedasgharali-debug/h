import { useRef, useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { CANDLE_COLLECTIONS, CandleCollection, CANDLES } from '../data/candles';

export type ActiveNavSection = 'home' | 'shop' | 'winter' | 'about' | 'craft' | 'account';

interface NavbarProps {
  activeSection: ActiveNavSection;
  cartCount: number;
  customerFirstName: string | null;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onNavigateHome: () => void;
  onNavigateShopAll: () => void;
  onNavigateCollection: (collection: CandleCollection) => void;
  onNavigateWinter: () => void;
  onNavigateAbout: () => void;
  onNavigateCraft: () => void;
  onNavigateAccount: () => void;
  onOpenCart: () => void;
}

export function Navbar({
  activeSection,
  cartCount,
  customerFirstName,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onNavigateHome,
  onNavigateShopAll,
  onNavigateCollection,
  onNavigateWinter,
  onNavigateAbout,
  onNavigateCraft,
  onNavigateAccount,
  onOpenCart,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileSearchRef = useRef<HTMLInputElement>(null);

  const navItems: { id: ActiveNavSection; label: string; onClick: () => void }[] = [
    {
      id: 'shop',
      label: 'Shop All',
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateShopAll();
      },
    },
    {
      id: 'winter',
      label: 'Festive',
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateWinter();
      },
    },
    {
      id: 'about',
      label: 'About GLORYA',
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateAbout();
      },
    },
    {
      id: 'craft',
      label: 'Craft & Care',
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateCraft();
      },
    },
  ];

  const handleToggleSearch = () => {
    setSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => mobileSearchRef.current?.focus(), 20);
      }
      return next;
    });
  };

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
    setSearchOpen(false);
  };

  return (
    <>
      <header className="no-print sticky top-0 z-40 bg-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
          {/* Left Zone: Mobile Hamburger (< lg) / Desktop Nav Links (lg+) */}
          <div className="flex items-center min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center text-[#171717] hover:text-[#064E3B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#064E3B]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.25} />
            </button>

            <nav aria-label="Primary" className="hidden lg:flex items-center gap-5 xl:gap-7 font-sans text-xs tracking-[0.06em]">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.onClick}
                    className={`min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors relative focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#064E3B] ${
                      isActive
                        ? 'text-[#064E3B] font-semibold'
                        : 'text-[#171717] hover:text-[#064E3B]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-2.5 h-[1px] bg-[#064E3B]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Center Zone: Official GLORYA Candle Logo */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateHome();
              }}
              aria-label="GLORYA Candle — Return to homepage"
              className="min-h-[44px] px-2 inline-flex items-center justify-center shrink-0 cursor-pointer transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
            >
              <img
                src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
                alt="GLORYA Candle"
                referrerPolicy="no-referrer"
                className="h-11 sm:h-12 w-auto object-contain select-none"
              />
            </button>
          </div>

          {/* Right Zone: Search + My Account + BAG (N) — Zero Admin Links */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2">
            {/* Compact Search Toggle */}
            <button
              type="button"
              onClick={handleToggleSearch}
              aria-label={searchOpen ? 'Close search bar' : 'Search candles'}
              aria-expanded={searchOpen}
              className={`min-h-[44px] min-w-[44px] flex items-center justify-center border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                searchOpen || searchQuery
                  ? 'border-[#064E3B] bg-[#064E3B] text-[#FFFFFF]'
                  : 'border-[#171717] bg-[#FFFFFF] text-[#171717] hover:border-[#064E3B] hover:text-[#064E3B]'
              }`}
            >
              {searchOpen ? (
                <X className="w-4 h-4" strokeWidth={1.25} />
              ) : (
                <Search className="w-4 h-4" strokeWidth={1.25} />
              )}
            </button>

            {/* Customer My Account Trigger */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateAccount();
              }}
              aria-label="My Account and Orders"
              className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 text-xs font-medium tracking-[0.06em] border whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                activeSection === 'account'
                  ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:border-[#064E3B] hover:text-[#064E3B]'
              }`}
            >
              <User className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
              <span className="hidden md:inline">
                {customerFirstName ? customerFirstName : 'My Account'}
              </span>
            </button>

            {/* Shopping Bag Trigger */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-4 text-xs font-medium tracking-[0.08em] border whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                cartCount > 0
                  ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF] hover:bg-[#171717] hover:border-[#171717]'
                  : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
              <span className="hidden sm:inline tabular-nums">BAG ({cartCount})</span>
              <span className="sm:hidden tabular-nums">{cartCount}</span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="bg-[#D8C3A5] border-t border-[#171717]">
            <form
              onSubmit={handleSearchFormSubmit}
              className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3 flex items-center gap-2"
            >
              <label htmlFor="header-search-input" className="sr-only">
                Search candles by name or scent notes
              </label>
              <input
                ref={mobileSearchRef}
                id="header-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by candle name or scent notes (e.g., sandalwood, oud, pine)..."
                className="flex-1 min-h-[44px] bg-[#FFFFFF] border border-[#171717] px-3.5 text-sm text-[#171717] placeholder:text-[#171717] focus:border-[#064E3B] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center border border-[#171717] bg-[#FFFFFF] text-[#171717] cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.25} />
                </button>
              )}
              <button
                type="submit"
                className="min-h-[44px] px-4 text-xs font-medium tracking-[0.08em] bg-[#064E3B] text-[#FFFFFF] border border-[#064E3B] cursor-pointer whitespace-nowrap shrink-0"
              >
                FILTER
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Full-Height Mobile Navigation Drawer (< lg) — Zero Admin Links */}
      {mobileMenuOpen && (
        <div
          className="no-print lg:hidden fixed inset-0 z-50 flex bg-[#171717]/40"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="w-full max-w-sm h-full bg-[#FFFFFF] border-r border-[#171717] flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="px-5 h-16 border-b border-[#171717] flex items-center justify-between">
                <img
                  src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
                  alt="GLORYA Candle"
                  referrerPolicy="no-referrer"
                  className="h-10 w-auto object-contain select-none"
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#171717] hover:text-[#064E3B] cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.25} />
                </button>
              </div>

              <nav aria-label="Primary Mobile Links" className="divide-y divide-[#171717] border-b border-[#171717]">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.onClick}
                      className={`w-full min-h-[52px] px-5 text-left flex items-center justify-between text-base font-serif tracking-[0.04em] cursor-pointer ${
                        isActive ? 'bg-[#D8C3A5] text-[#064E3B] font-semibold' : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#D8C3A5]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-sans tracking-[0.1em]">→</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateAccount();
                  }}
                  className={`w-full min-h-[52px] px-5 text-left flex items-center justify-between text-base font-serif tracking-[0.04em] cursor-pointer ${
                    activeSection === 'account'
                      ? 'bg-[#D8C3A5] text-[#064E3B] font-semibold'
                      : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#D8C3A5]'
                  }`}
                >
                  <span>My Account & Orders</span>
                  <span className="text-xs font-sans tracking-[0.1em]">→</span>
                </button>
              </nav>

              <div className="p-5">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
                  COLLECTIONS
                </p>
                <div className="mt-3 divide-y divide-[#171717] border-y border-[#171717]">
                  {CANDLE_COLLECTIONS.map((col) => {
                    const colCount = CANDLES.filter((c) => c.collection === col).length;
                    if (colCount === 0) return null;
                    return (
                      <button
                        key={col}
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onNavigateCollection(col);
                        }}
                        className="w-full min-h-[46px] text-left text-sm text-[#171717] hover:text-[#064E3B] flex items-center justify-between cursor-pointer"
                      >
                        <span>{col}</span>
                        <span className="text-xs tabular-nums">{colCount}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-5 bg-[#D8C3A5] border-t border-[#171717]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCart();
                }}
                className="w-full min-h-[48px] bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
                <span className="tabular-nums">VIEW SHOPPING BAG ({cartCount})</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close mobile menu backdrop"
            onClick={() => setMobileMenuOpen(false)}
            className="flex-1 cursor-default"
          />
        </div>
      )}
    </>
  );
}
