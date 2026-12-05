import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import {
  CANDLE_COLLECTIONS,
  Candle,
  CandleCollection,
  CANDLES,
  FLAGSHIP_CANDLE,
  formatINR,
  STANDARD_CARE_TABS,
  STUDIO_IMAGERY,
} from './data/candles';
import {
  ACTIVE_CUSTOMER_KEY,
  ADMIN_SESSION_KEY,
  CustomerAccount,
  FulfillmentStatus,
  loadCustomers,
  loadOrders,
  Order,
  PaymentStatus,
  saveCustomers,
  saveOrders,
} from './data/orders';
import { ActiveNavSection, Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { CustomerPortal } from './components/CustomerPortal';
import { AdminDashboard } from './components/AdminDashboard';
import { InvoiceModal } from './components/InvoiceModal';
import { WHATSAPP_CONCIERGE_URL, WhatsAppIcon } from './components/SocialIcons';

const CART_STORAGE_KEY = 'glorya_india_bag_v1';

type RouteState =
  | { view: 'admin' }
  | { view: 'account' }
  | { view: 'craft' }
  | { view: 'candle'; candle: Candle }
  | { view: 'store' };

function parseHashRoute(): RouteState {
  const rawHash = window.location.hash.trim();
  if (rawHash === '#admin' || rawHash === '#/admin') {
    return { view: 'admin' };
  }
  if (rawHash === '#account' || rawHash === '#/account') {
    return { view: 'account' };
  }
  if (rawHash === '#craft' || rawHash === '#/craft') {
    return { view: 'craft' };
  }
  if (rawHash.startsWith('#/candle/')) {
    const slug = rawHash.replace('#/candle/', '').trim();
    const matched = CANDLES.find((item) => item.slug === slug);
    if (matched) return { view: 'candle', candle: matched };
  }
  return { view: 'store' };
}

function loadSavedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as {
      candleId: string;
      quantity: number;
      selectedFragrance?: string;
    }[];
    if (!Array.isArray(parsed)) return [];
    const hydrated: CartItem[] = [];
    for (const row of parsed) {
      const candle = CANDLES.find((item) => item.id === row.candleId);
      if (candle && row.quantity > 0) {
        hydrated.push({
          candle,
          quantity: row.quantity,
          selectedFragrance: row.selectedFragrance,
        });
      }
    }
    return hydrated;
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [activeCollection, setActiveCollection] = useState<CandleCollection | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>(() => loadSavedCart());
  const [cartOpen, setCartOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<ActiveNavSection>(() => {
    const initial = parseHashRoute();
    if (initial.view === 'account') return 'account';
    if (initial.view === 'craft') return 'craft';
    if (initial.view === 'candle') return initial.candle.isFlagship ? 'winter' : 'shop';
    return 'home';
  });

  // Shared Orders, Customers & Admin Session persisted cleanly in localStorage
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [customers, setCustomers] = useState<CustomerAccount[]>(() => loadCustomers());
  const [activeCustomerEmail, setActiveCustomerEmail] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(ACTIVE_CUSTOMER_KEY);
    } catch {
      return null;
    }
  });
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);

  const activeCustomer = useMemo(() => {
    if (!activeCustomerEmail) return null;
    return (
      customers.find(
        (c) => c.email.toLowerCase() === activeCustomerEmail.toLowerCase()
      ) ?? null
    );
  }, [customers, activeCustomerEmail]);

  // Persist cart
  useEffect(() => {
    try {
      const payload = cartItems.map((item) => ({
        candleId: item.candle.id,
        quantity: item.quantity,
        selectedFragrance: item.selectedFragrance,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Safe no-op in restricted storage environments
    }
  }, [cartItems]);

  // Listen for hash changes (#admin, #account, #craft, #about, #/candle/slug)
  useEffect(() => {
    const syncHash = () => {
      const rawHash = window.location.hash.trim();
      const next = parseHashRoute();
      setRoute(next);
      if (next.view === 'account') setActiveNav('account');
      else if (next.view === 'craft') setActiveNav('craft');
      else if (next.view === 'candle') setActiveNav(next.candle.isFlagship ? 'winter' : 'shop');
      else if (rawHash === '#about' || rawHash === '#about-glorya') {
        setActiveNav('about');
        window.setTimeout(() => {
          document.getElementById('about-glorya')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 40);
      } else {
        setActiveNav('home');
      }
    };
    const initialHash = window.location.hash.trim();
    if (initialHash === '#about' || initialHash === '#about-glorya') {
      syncHash();
    }
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const filteredCandles = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return CANDLES.filter((candle) => {
      const matchesCollection =
        activeCollection === 'All' || candle.collection === activeCollection;
      if (!matchesCollection) return false;
      if (!normalizedQuery) return true;
      return (
        candle.name.toLowerCase().includes(normalizedQuery) ||
        candle.collection.toLowerCase().includes(normalizedQuery) ||
        (candle.fragrance?.toLowerCase().includes(normalizedQuery) ?? false) ||
        (candle.shortSummary?.toLowerCase().includes(normalizedQuery) ?? false) ||
        (candle.specRows?.some((row) => row.value.toLowerCase().includes(normalizedQuery)) ?? false) ||
        candle.scentSummary.toLowerCase().includes(normalizedQuery) ||
        candle.scentPyramid.top.toLowerCase().includes(normalizedQuery) ||
        candle.scentPyramid.heart.toLowerCase().includes(normalizedQuery) ||
        candle.scentPyramid.base.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeCollection, searchQuery]);

  // Cart handlers
  const handleAddToCart = (candle: Candle, quantity = 1, selectedFragrance?: string) => {
    const resolvedFragrance = selectedFragrance ?? candle.fragranceVariants?.[0];
    setCartItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.candle.id === candle.id &&
          (item.selectedFragrance ?? '') === (resolvedFragrance ?? '')
      );
      if (existing) {
        return prev.map((item) =>
          item.candle.id === candle.id &&
          (item.selectedFragrance ?? '') === (resolvedFragrance ?? '')
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { candle, quantity, selectedFragrance: resolvedFragrance }];
    });
  };

  const handleUpdateQuantity = (
    candleId: string,
    delta: number,
    selectedFragrance?: string
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.candle.id === candleId &&
          (item.selectedFragrance ?? '') === (selectedFragrance ?? '')
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (candleId: string, selectedFragrance?: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.candle.id === candleId &&
            (item.selectedFragrance ?? '') === (selectedFragrance ?? '')
          )
      )
    );
  };

  // Shared Order Creation & Admin Synchronization
  const handleOrderCreated = (newOrder: Order) => {
    setOrders((prev) => {
      const updated = [newOrder, ...prev];
      saveOrders(updated);
      return updated;
    });
    setCartItems([]);
  };

  const handleUpdateFulfillment = (orderId: string, status: FulfillmentStatus) => {
    setOrders((prev) => {
      const updated = prev.map((order) =>
        order.id === orderId ? { ...order, fulfillmentStatus: status } : order
      );
      saveOrders(updated);
      return updated;
    });
  };

  const handleUpdatePayment = (orderId: string, status: PaymentStatus) => {
    setOrders((prev) => {
      const updated = prev.map((order) =>
        order.id === orderId ? { ...order, paymentStatus: status } : order
      );
      saveOrders(updated);
      return updated;
    });
  };

  // Customer Authentication Handlers (Strictly Isolated from Admin)
  const handleCustomerSignIn = (emailInput: string, passwordInput: string) => {
    const normalized = emailInput.toLowerCase();
    const matched = customers.find(
      (c) => c.email.toLowerCase() === normalized && c.password === passwordInput
    );
    if (!matched) {
      return { ok: false, message: 'No matching client account found. Check your email and password.' };
    }
    setActiveCustomerEmail(matched.email);
    try {
      window.localStorage.setItem(ACTIVE_CUSTOMER_KEY, matched.email);
    } catch {
      // Ignore storage error
    }
    return { ok: true };
  };

  const handleCustomerSignUp = (payload: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => {
    const normalized = payload.email.toLowerCase();
    if (normalized === 'demo@gmail.com') {
      return { ok: false, message: 'Please use a personal email address for your client account.' };
    }
    if (customers.some((c) => c.email.toLowerCase() === normalized)) {
      return { ok: false, message: 'An account with this email already exists. Please sign in.' };
    }
    const newAccount: CustomerAccount = {
      id: `cust-${Date.now()}`,
      fullName: payload.fullName,
      email: normalized,
      phone: payload.phone,
      password: payload.password,
      createdAt: new Date().toISOString(),
    };
    const nextCustomers = [...customers, newAccount];
    setCustomers(nextCustomers);
    saveCustomers(nextCustomers);
    setActiveCustomerEmail(newAccount.email);
    try {
      window.localStorage.setItem(ACTIVE_CUSTOMER_KEY, newAccount.email);
    } catch {
      // Ignore storage error
    }
    return { ok: true };
  };

  const handleCustomerSignOut = () => {
    setActiveCustomerEmail(null);
    try {
      window.localStorage.removeItem(ACTIVE_CUSTOMER_KEY);
    } catch {
      // Ignore storage error
    }
  };

  // Strict Admin Auth Handler (demo@gmail.com / 12345678 ONLY)
  const handleAdminLogin = (emailInput: string, passwordInput: string): boolean => {
    const isValid =
      emailInput.toLowerCase() === 'demo@gmail.com' && passwordInput === '12345678';
    if (!isValid) return false;
    setIsAdminAuthenticated(true);
    try {
      window.localStorage.setItem(ADMIN_SESSION_KEY, 'true');
    } catch {
      // Ignore storage error
    }
    return true;
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    try {
      window.localStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage error
    }
    window.location.hash = '';
    setRoute({ view: 'store' });
    setActiveNav('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Storefront Navigation Helpers
  const scrollToSection = (sectionId: string) => {
    window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  };

  const openCandleDetail = (candle: Candle) => {
    setRoute({ view: 'candle', candle });
    setActiveNav(candle.collection === 'Winter' ? 'winter' : 'shop');
    window.location.hash = `/candle/${candle.slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setRoute({ view: 'store' });
    setActiveNav('home');
    if (window.location.hash) {
      window.location.hash = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateAccount = () => {
    setRoute({ view: 'account' });
    setActiveNav('account');
    window.location.hash = '#account';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateCatalogue = (collection?: CandleCollection | 'All') => {
    setRoute({ view: 'store' });
    if (collection) {
      setActiveCollection(collection);
    }
    setActiveNav(collection === 'Winter' ? 'winter' : 'shop');
    if (window.location.hash) {
      window.location.hash = '';
    }
    scrollToSection('catalogue');
  };

  const handleNavigateAbout = () => {
    setRoute({ view: 'store' });
    setActiveNav('about');
    if (window.location.hash) {
      window.location.hash = '';
    }
    scrollToSection('about-glorya');
  };

  const handleNavigateCraft = () => {
    setRoute({ view: 'craft' });
    setActiveNav('craft');
    window.location.hash = '#craft';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeaderSearchSubmit = () => {
    setRoute({ view: 'store' });
    setActiveNav('shop');
    if (window.location.hash) {
      window.location.hash = '';
    }
    scrollToSection('catalogue');
  };

  // =========================================================================
  // STRICTLY SEPARATED #admin ROUTE (NO STOREFRONT UI, NO WHATSAPP BUTTON)
  // =========================================================================
  if (route.view === 'admin') {
    return (
      <>
        <AdminDashboard
          isAuthenticated={isAdminAuthenticated}
          orders={orders}
          onLogin={handleAdminLogin}
          onLogout={handleAdminLogout}
          onUpdateFulfillment={handleUpdateFulfillment}
          onUpdatePayment={handleUpdatePayment}
          onViewInvoice={(order) => setInvoiceOrder(order)}
          onReturnToStorefront={handleNavigateHome}
        />
        <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />
      </>
    );
  }

  const customerFirstName = activeCustomer
    ? activeCustomer.fullName.split(' ')[0]
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#D8C3A5] text-[#171717] overflow-x-clip">
      <Navbar
        activeSection={activeNav}
        cartCount={totalCartCount}
        customerFirstName={customerFirstName}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleHeaderSearchSubmit}
        onNavigateHome={handleNavigateHome}
        onNavigateShopAll={() => handleNavigateCatalogue('All')}
        onNavigateCollection={(col) => handleNavigateCatalogue(col)}
        onNavigateWinter={() => handleNavigateCatalogue('Festive Collection')}
        onNavigateAbout={handleNavigateAbout}
        onNavigateCraft={handleNavigateCraft}
        onNavigateAccount={handleNavigateAccount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {route.view === 'account' ? (
          <CustomerPortal
            activeCustomer={activeCustomer}
            orders={orders}
            onSignIn={handleCustomerSignIn}
            onSignUp={handleCustomerSignUp}
            onSignOut={handleCustomerSignOut}
            onViewInvoice={(order) => setInvoiceOrder(order)}
            onBackToStore={handleNavigateHome}
          />
        ) : route.view === 'craft' ? (
          <div className="bg-[#D8C3A5] text-[#171717]">
            <div className="bg-[#FFFFFF] border-b border-[#171717]">
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-2 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={handleNavigateHome}
                  className="min-h-[44px] inline-flex items-center gap-2 text-[#171717] hover:text-[#064E3B] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
                  <span className="tracking-[0.06em]">Back to Storefront</span>
                </button>
                <span className="text-[#064E3B] font-semibold tracking-[0.1em]">
                  GLORYA ATELIER · CRAFT & CARE
                </span>
              </div>
            </div>

            <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#171717] bg-[#FFFFFF]">
                <div className="lg:col-span-6 min-h-[280px] sm:min-h-[360px] border-b lg:border-b-0 lg:border-r border-[#171717] overflow-hidden bg-[#D8C3A5]">
                  <img
                    src={STUDIO_IMAGERY.atelierPouring}
                    alt="Artisan hand-pouring pure soy and coconut wax into ceramic vessels at the GLORYA Mumbai studio"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 bg-[#FFFFFF] flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.12em] text-[#064E3B]">
                      MUMBAI ATELIER STANDARDS
                    </p>
                    <h1 className="mt-3 font-serif font-light text-3xl sm:text-4xl leading-tight text-[#171717]">
                      Little Details, Beautiful Moments
                    </h1>
                    <p className="mt-4 text-sm leading-[1.8] text-[#171717]">
                      Every GLORYA vessel is individually wicked with unbleached braided cotton, poured with our 100% pure soy and coconut wax blend, and cured for fourteen days inside our Mumbai studio for balanced cold and hot diffusion.
                    </p>
                    <p className="mt-3 text-sm leading-[1.8] text-[#171717]">
                      Once your candle completes its burn ritual, wash the matte glass or stoneware vessel gently with warm water to repurpose it as an enduring architectural object.
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#171717] grid grid-cols-3 gap-4">
                    <div>
                      <p className="font-serif text-2xl sm:text-3xl font-light text-[#171717] tabular-nums">
                        100%
                      </p>
                      <p className="mt-1 text-xs text-[#171717]">Soy & Coconut</p>
                    </div>
                    <div>
                      <p className="font-serif text-2xl sm:text-3xl font-light text-[#171717] tabular-nums">
                        5 mm
                      </p>
                      <p className="mt-1 text-xs text-[#171717]">Wick Trim Spec</p>
                    </div>
                    <div>
                      <p className="font-serif text-2xl sm:text-3xl font-light text-[#171717] tabular-nums">
                        Pan-India
                      </p>
                      <p className="mt-1 text-xs text-[#171717]">Insured Courier</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {STANDARD_CARE_TABS.map((tab, idx) => (
                  <div
                    key={tab.id}
                    className="p-6 bg-[#FFFFFF] border border-[#171717] flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-semibold tracking-[0.1em] text-[#064E3B] tabular-nums">
                        0{idx + 1} · RITUAL
                      </span>
                      <h2 className="mt-2 font-serif text-2xl font-normal text-[#171717]">
                        {tab.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#171717]">
                        {tab.summary}
                      </p>
                    </div>
                    <p className="mt-5 pt-4 border-t border-[#171717] text-xs leading-relaxed text-[#171717]">
                      {tab.steps[0]}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : route.view === 'candle' ? (
          <ProductDetailPage
            candle={route.candle}
            onBack={() => handleNavigateCatalogue()}
            onSelectCandle={openCandleDetail}
            onAddToCart={(candle, qty, selectedFragrance) => {
              handleAddToCart(candle, qty, selectedFragrance);
              setCartOpen(true);
            }}
          />
        ) : (
          <>
            {/* SECTION 1: COMPACT MINIMALIST CREATIVE HERO */}
            <section className="bg-[#D8C3A5] border-b border-[#171717]">
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#171717] bg-[#FFFFFF]">
                  {/* Left: Brand-Wide Poetic Craft Manifesto */}
                  <div className="lg:col-span-6 p-6 sm:p-8 lg:p-11 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#171717]">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#064E3B]">
                        HANDCRAFTED IN INDIA · SMALL-BATCH ATELIER
                      </p>

                      <h1 className="mt-3 font-serif font-light text-4xl md:text-5xl lg:text-[56px] tracking-tight leading-[1.06] text-[#171717]">
                        Light, Sculpted in Botanical Wax & Quiet Rituals
                      </h1>

                      <p className="mt-4 font-sans font-light text-sm sm:text-[15px] leading-[1.8] text-[#171717] max-w-[50ch]">
                        GLORYA composes architectural glass and ceramic vessels poured with 100% pure soy and coconut wax. Explore twenty signature scents crafted for modern Indian homes.
                      </p>

                      <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleNavigateCatalogue('All')}
                          className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] whitespace-nowrap cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
                        >
                          <span>SHOP ALL 20 CANDLES</span>
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => openCandleDetail(FLAGSHIP_CANDLE)}
                          className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-medium tracking-[0.1em] whitespace-nowrap cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
                        >
                          <span>MINI BUBBLE SET OF 4</span>
                        </button>
                      </div>
                    </div>

                    {/* Brand Craft Pillars Strip */}
                    <div className="mt-7 pt-5 border-t border-[#171717] grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.1em] text-[#064E3B]">
                          01 · PURE BLEND
                        </p>
                        <p className="mt-0.5 font-serif text-lg text-[#171717]">
                          100% Soy & Coconut
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.1em] text-[#064E3B]">
                          02 · ARTISAN RUNS
                        </p>
                        <p className="mt-0.5 font-serif text-lg text-[#171717]">
                          Hand-Poured Batches
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.1em] text-[#064E3B]">
                          03 · LONGEVITY
                        </p>
                        <p className="mt-0.5 font-serif text-lg text-[#171717]">
                          65-Hour Clean Burn
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Compact Multi-Vessel Architectural Editorial Composition */}
                  <div className="lg:col-span-6 grid grid-cols-2 bg-[#D8C3A5]">
                    {/* Top Left: Product #1 Mini Bubble Candle Set of 4 */}
                    <button
                      type="button"
                      onClick={() => openCandleDetail(CANDLES[0])}
                      className="group relative aspect-[4/3] border-r border-b border-[#171717] overflow-hidden bg-[#D8C3A5] text-left cursor-pointer"
                      aria-label={`Inspect ${CANDLES[0].name}`}
                    >
                      <img
                        src={CANDLES[0].image ?? STUDIO_IMAGERY.winterEmeraldGlass}
                        alt={`${CANDLES[0].name} — GLORYA ${CANDLES[0].collection}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-0 inset-x-0 px-3 py-1.5 bg-[#FFFFFF] border-t border-[#171717] flex items-center justify-between text-[11px] text-[#171717]">
                        <span className="truncate pr-2">{CANDLES[0].name}</span>
                        <span className="font-semibold text-[#064E3B] tabular-nums shrink-0">
                          {formatINR(CANDLES[0].price)}
                        </span>
                      </span>
                    </button>

                    {/* Top Right: Fluted Beige Ceramic */}
                    <button
                      type="button"
                      onClick={() => openCandleDetail(CANDLES[10])}
                      className="group relative aspect-[4/3] border-b border-[#171717] overflow-hidden bg-[#D8C3A5] text-left cursor-pointer"
                      aria-label="Inspect Fluted Sandalwood & Cashmere Candle"
                    >
                      <img
                        src={STUDIO_IMAGERY.flutedBeige}
                        alt="Fluted warm beige ceramic GLORYA Sandalwood Candle"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-0 inset-x-0 px-3 py-1.5 bg-[#FFFFFF] border-t border-[#171717] flex items-center justify-between text-[11px] text-[#171717]">
                        <span className="truncate pr-2">Fluted Sandalwood</span>
                        <span className="font-semibold text-[#064E3B] tabular-nums shrink-0">
                          {formatINR(CANDLES[10].price)}
                        </span>
                      </span>
                    </button>

                    {/* Bottom Left: Product #2 Ladoo Luxe Candle Set */}
                    <button
                      type="button"
                      onClick={() => openCandleDetail(CANDLES[1])}
                      className="group relative aspect-[4/3] border-r border-[#171717] overflow-hidden bg-[#D8C3A5] text-left cursor-pointer"
                      aria-label={`Inspect ${CANDLES[1].name}`}
                    >
                      <img
                        src={CANDLES[1].image ?? STUDIO_IMAGERY.winterSculpted}
                        alt={`${CANDLES[1].name} — GLORYA ${CANDLES[1].collection}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-0 inset-x-0 px-3 py-1.5 bg-[#FFFFFF] border-t border-[#171717] flex items-center justify-between text-[11px] text-[#171717]">
                        <span className="truncate pr-2">{CANDLES[1].name}</span>
                        <span className="font-semibold text-[#064E3B] tabular-nums shrink-0">
                          {formatINR(CANDLES[1].price)}
                        </span>
                      </span>
                    </button>

                    {/* Bottom Right: Smoked Sandalwood Obsidian */}
                    <button
                      type="button"
                      onClick={() => openCandleDetail(CANDLES[11])}
                      className="group relative aspect-[4/3] overflow-hidden bg-[#D8C3A5] text-left cursor-pointer"
                      aria-label="Inspect Smoked Sandalwood & Amber Candle"
                    >
                      <img
                        src={STUDIO_IMAGERY.obsidianNoir}
                        alt="Matte charcoal ceramic GLORYA Smoked Sandalwood Candle"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-0 inset-x-0 px-3 py-1.5 bg-[#FFFFFF] border-t border-[#171717] flex items-center justify-between text-[11px] text-[#171717]">
                        <span className="truncate pr-2">Smoked Sandalwood</span>
                        <span className="font-semibold text-[#064E3B] tabular-nums shrink-0">
                          {formatINR(CANDLES[11].price)}
                        </span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 2: CLEAN 20-CANDLE CATALOGUE GRID */}
            <section id="catalogue" className="scroll-mt-20 py-10 sm:py-14 lg:py-16 bg-[#D8C3A5]">
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
                <div className="pb-5 sm:pb-6 border-b border-[#171717] flex flex-col lg:flex-row lg:items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
                      THE COMPLETE COLLECTION
                    </p>
                    <h2 className="mt-1.5 font-serif font-light text-3xl md:text-4xl tracking-tight leading-[1.1] text-[#171717]">
                      Twenty Handcrafted Candles
                    </h2>
                  </div>

                  <p className="text-xs font-medium tracking-[0.08em] text-[#171717] tabular-nums shrink-0">
                    SHOWING {filteredCandles.length} OF {CANDLES.length} CREATIONS
                  </p>
                </div>

                {/* Collection Filter Bar + Search */}
                <div className="mt-5 sm:mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div
                    role="tablist"
                    aria-label="Filter candles by collection"
                    className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0"
                  >
                    {(['All', ...CANDLE_COLLECTIONS] as const).map((collection) => {
                      const count =
                        collection === 'All'
                          ? CANDLES.length
                          : CANDLES.filter((item) => item.collection === collection).length;
                      if (collection !== 'All' && count === 0) return null;
                      const isSelected = activeCollection === collection;
                      return (
                        <button
                          key={collection}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setActiveCollection(collection)}
                          className={`min-h-[44px] px-4 text-xs font-medium tracking-[0.06em] border whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                            isSelected
                              ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                              : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF]'
                          }`}
                        >
                          {collection} ({count})
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative w-full lg:w-80 shrink-0">
                    <Search
                      className="w-4 h-4 text-[#171717] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />
                    <label htmlFor="catalogue-search" className="sr-only">
                      Filter candles by name or scent notes
                    </label>
                    <input
                      id="catalogue-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search candle name or scent notes..."
                      className="w-full min-h-[44px] pl-10 pr-11 text-xs bg-[#FFFFFF] border border-[#171717] text-[#171717] placeholder:text-[#171717] focus:border-[#064E3B] focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear candle search"
                        className="absolute right-0 top-0 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#171717] hover:text-[#064E3B] cursor-pointer"
                      >
                        <X className="w-4 h-4" strokeWidth={1.25} />
                      </button>
                    )}
                  </div>
                </div>

                {filteredCandles.length === 0 ? (
                  <div className="mt-8 p-10 sm:p-14 bg-[#FFFFFF] border border-[#171717] text-center">
                    <p className="font-serif text-3xl font-light text-[#171717]">
                      No creations match “{searchQuery}”
                    </p>
                    <p className="mt-2 text-sm text-[#171717]">
                      Try searching for pine, sandalwood, oud, jasmine, cardamom, or neroli.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCollection('All');
                      }}
                      className="mt-6 min-h-[44px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.08em] cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
                    >
                      RESET FILTERS
                    </button>
                  </div>
                ) : (
                  <div className="mt-7 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
                    {filteredCandles.map((candle) => (
                      <ProductCard
                        key={candle.id}
                        candle={candle}
                        onSelect={openCandleDetail}
                        onQuickAdd={(item) => handleAddToCart(item, 1)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* SECTION 3: EDITORIAL ABOUT US SECTION */}
            <AboutSection />
          </>
        )}
      </main>

      <Footer
        onSelectCollection={handleNavigateCatalogue}
        onNavigateFlagship={() => openCandleDetail(FLAGSHIP_CANDLE)}
        onNavigateAbout={handleNavigateAbout}
        onNavigateCraft={handleNavigateCraft}
        onNavigateAccount={handleNavigateAccount}
      />

      {/* Floating WhatsApp Concierge Button (Persistent on all storefront views, hidden inside #admin) */}
      <a
        href={WHATSAPP_CONCIERGE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire with GLORYA on WhatsApp"
        className={`no-print fixed right-5 z-40 min-h-[48px] min-w-[48px] px-3 sm:px-4 inline-flex items-center justify-center gap-2 bg-[#064E3B] text-[#FFFFFF] border border-[#171717] font-sans text-xs font-medium tracking-[0.06em] whitespace-nowrap hover:bg-[#171717] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
          route.view === 'candle' ? 'bottom-20 md:bottom-5' : 'bottom-5'
        }`}
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        activeCustomer={activeCustomer}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOrderCreated={handleOrderCreated}
        onSelectCandle={openCandleDetail}
        onViewInvoice={(order) => setInvoiceOrder(order)}
        onOpenMyOrders={handleNavigateAccount}
      />

      <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />
    </div>
  );
}
