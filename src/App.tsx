import { useEffect, useMemo, useState } from 'react';
import { Candle, CANDLES } from './data/candles';
import {
  ACTIVE_CUSTOMER_KEY,
  ADMIN_SESSION_KEY,
  CustomerAccount,
  loadCustomers,
  loadOrders,
  Order,
  saveCustomers,
  saveOrders,
} from './data/orders';
import {
  applyProductOverrides,
  CollectionSlug,
  ContactInquiry,
  DEFAULT_FEATURED_PRODUCT_IDS,
  loadCustomProducts,
  loadDeletedProductIds,
  loadInquiries,
  loadProductOverrides,
  loadSiteContent,
  loadSubscribers,
  NewsletterSubscriber,
  ProductOverride,
  ProductOverrideMap,
  saveCustomProducts,
  saveDeletedProductIds,
  saveInquiries,
  saveProductOverrides,
  saveSiteContent,
  saveSubscribers,
  SiteContentConfig,
} from './data/storeState';
import {
  AppRoute,
  getRouteSeoMeta,
  navigateToRoute,
  parseAppRoute,
  PolicySlug,
} from './utils/router';
import {
  forwardContactInquiryToGlorya,
  forwardNewsletterSignupToGlorya,
  forwardOrderUpdateToGlorya,
} from './utils/orderEmailForwarding';
import { ActiveNavSection, Navbar } from './components/Navbar';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartDrawer, CartItem } from './components/CartDrawer';
import {
  EditorialHero,
  FeaturedProductSpotlights,
  FestiveGiftingBanner,
  MostLovedSection,
  PremiumGiftingSection,
  ShopByCollectionSection,
} from './components/HomeSections';
import { CollectionPage, ShopAllPage } from './components/ShopAndCollectionPages';
import {
  AboutUsPage,
  CandleCarePage,
  CraftsmanshipPage,
  NotFoundPage,
  OurStoryPage,
  PolicyPage,
} from './components/BrandInfoPages';
import { ContactPage, TrackOrderPage } from './components/StorePages';
import { Footer } from './components/Footer';
import { CustomerPortal } from './components/CustomerPortal';
import { AdminDashboard } from './components/AdminDashboard';
import { ProductFormResult } from './components/AdminProductModal';
import { InvoiceModal } from './components/InvoiceModal';
import { WHATSAPP_CONCIERGE_URL, WhatsAppIcon } from './components/SocialIcons';
import { SnowOverlay } from './components/SnowOverlay';

const CART_STORAGE_KEY = 'glorya_india_bag_v1';

function loadSavedCart(candles: Candle[]): CartItem[] {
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
      const candle = candles.find((item) => item.id === row.candleId);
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

function getActiveNavForRoute(route: AppRoute): ActiveNavSection {
  switch (route.view) {
    case 'home':
      return 'home';
    case 'shop':
    case 'product':
      return 'shop';
    case 'collection':
      return 'collections';
    case 'our-story':
      return 'our-story';
    case 'about-us':
      return 'about-us';
    case 'craftsmanship':
      return 'craftsmanship';
    case 'candle-care':
      return 'candle-care';
    case 'contact':
      return 'contact';
    case 'track-order':
      return 'track-order';
    case 'account':
      return 'account';
    default:
      return 'home';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseAppRoute());
  const [productOverrides, setProductOverrides] = useState<ProductOverrideMap>(() =>
    loadProductOverrides()
  );
  const [customProducts, setCustomProducts] = useState<Candle[]>(() => loadCustomProducts());
  const [deletedProductIds, setDeletedProductIds] = useState<string[]>(() =>
    loadDeletedProductIds()
  );
  const [siteContent, setSiteContent] = useState<SiteContentConfig>(() => loadSiteContent());
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => loadInquiries());
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>(() => loadSubscribers());

  const managedCandles = useMemo(
    () =>
      applyProductOverrides(CANDLES, productOverrides, customProducts, deletedProductIds),
    [productOverrides, customProducts, deletedProductIds]
  );

  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadSavedCart(
      applyProductOverrides(
        CANDLES,
        loadProductOverrides(),
        loadCustomProducts(),
        loadDeletedProductIds()
      )
    )
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [cartInitialStep, setCartInitialStep] = useState<'bag' | 'checkout'>('bag');

  // Orders, Customers & Admin Session (Preserved 100%)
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
      return (
        window.localStorage.getItem(ADMIN_SESSION_KEY) === 'true' ||
        window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true'
      );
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

  // Synchronize cart candle prices if admin updates pricing
  useEffect(() => {
    setCartItems((prev) =>
      prev.map((item) => {
        const updated = managedCandles.find((c) => c.id === item.candle.id);
        return updated ? { ...item, candle: updated } : item;
      })
    );
  }, [managedCandles]);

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
      // Safe no-op
    }
  }, [cartItems]);

  // Dynamic SEO Document Title, Meta Description, OpenGraph & Canonical URL per Route
  useEffect(() => {
    const seo = getRouteSeoMeta(route, managedCandles);
    document.title = seo.title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta('meta[name="description"]', 'name', 'description', seo.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

    const canonicalUrl = `${window.location.origin}${seo.canonicalPath}`;
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;
  }, [route, managedCandles]);

  // Listen to browser navigation (popstate + hashchange)
  useEffect(() => {
    const syncRoute = () => {
      setRoute(parseAppRoute());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const totalBagCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  // Navigation Handlers
  const goHome = () => navigateToRoute({ view: 'home' });
  const goShop = (initialQuery?: string) => navigateToRoute({ view: 'shop', initialQuery });
  const goCollection = (slug: CollectionSlug) => navigateToRoute({ view: 'collection', slug });
  const goProduct = (candle: Candle) => navigateToRoute({ view: 'product', slug: candle.slug });
  const goOurStory = () => navigateToRoute({ view: 'our-story' });
  const goAboutUs = () => navigateToRoute({ view: 'about-us' });
  const goCraftsmanship = () => navigateToRoute({ view: 'craftsmanship' });
  const goCandleCare = () => navigateToRoute({ view: 'candle-care' });
  const goContact = () => navigateToRoute({ view: 'contact' });
  const goTrackOrder = () => navigateToRoute({ view: 'track-order' });
  const goAccount = () => navigateToRoute({ view: 'account' });
  const goAdmin = () => navigateToRoute({ view: 'admin' });
  const goPolicy = (slug: PolicySlug) => navigateToRoute({ view: 'policy', slug });

  // Shopping Cart Actions
  const handleAddToCart = (
    candle: Candle,
    quantity = 1,
    selectedFragrance?: string,
    options?: { openCart?: boolean; startCheckout?: boolean }
  ) => {
    const managed = managedCandles.find((c) => c.id === candle.id);
    if (managed && !managed.available) return;
    const resolvedFragrance = selectedFragrance ?? candle.fragranceVariants?.[0];

    setCartItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.candle.id === candle.id && item.selectedFragrance === resolvedFragrance
      );
      if (existing) {
        return prev.map((item) =>
          item.candle.id === candle.id && item.selectedFragrance === resolvedFragrance
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        { candle: managed ?? candle, quantity, selectedFragrance: resolvedFragrance },
      ];
    });

    if (options?.openCart || options?.startCheckout) {
      setCartInitialStep(options.startCheckout ? 'checkout' : 'bag');
      setCartOpen(true);
    }
  };

  const handleUpdateQuantity = (
    candleId: string,
    delta: number,
    selectedFragrance?: string
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.candle.id === candleId && item.selectedFragrance === selectedFragrance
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
          !(item.candle.id === candleId && item.selectedFragrance === selectedFragrance)
      )
    );
  };

  // Order Placement
  const handlePlaceOrder = (newOrder: Order) => {
    setOrders((prev) => {
      const next = [newOrder, ...prev];
      saveOrders(next);
      return next;
    });
    setCartItems([]);
  };

  // Customer Auth Actions
  const handleCustomerSignIn = (emailInput: string, passwordInput: string) => {
    const matched = customers.find(
      (c) =>
        c.email.toLowerCase() === emailInput.toLowerCase() &&
        c.password === passwordInput
    );
    if (!matched) {
      return {
        ok: false,
        message: 'Invalid email or password. Please verify your credentials or create an account.',
      };
    }
    setActiveCustomerEmail(matched.email);
    try {
      window.localStorage.setItem(ACTIVE_CUSTOMER_KEY, matched.email);
    } catch {
      // Safe fallback
    }
    return { ok: true };
  };

  const handleCustomerSignUp = (payload: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => {
    const exists = customers.some(
      (c) => c.email.toLowerCase() === payload.email.toLowerCase()
    );
    if (exists) {
      return {
        ok: false,
        message: 'An account with this email already exists. Please sign in instead.',
      };
    }
    const newAccount: CustomerAccount = {
      id: `cust-${Date.now()}`,
      fullName: payload.fullName,
      email: payload.email.toLowerCase(),
      phone: payload.phone,
      password: payload.password,
      createdAt: new Date().toISOString(),
    };
    const nextCustomers = [newAccount, ...customers];
    setCustomers(nextCustomers);
    saveCustomers(nextCustomers);
    setActiveCustomerEmail(newAccount.email);
    try {
      window.localStorage.setItem(ACTIVE_CUSTOMER_KEY, newAccount.email);
    } catch {
      // Safe fallback
    }
    return { ok: true };
  };

  const handleCustomerSignOut = () => {
    setActiveCustomerEmail(null);
    try {
      window.localStorage.removeItem(ACTIVE_CUSTOMER_KEY);
    } catch {
      // Safe fallback
    }
  };

  const handleCustomerResetPassword = (
    emailInput: string,
    phoneInput: string,
    newPassword: string
  ) => {
    const normalizedEmail = emailInput.toLowerCase().trim();
    const normalizedPhone = phoneInput.replace(/\D/g, '').slice(-10);
    const idx = customers.findIndex(
      (c) =>
        c.email.toLowerCase() === normalizedEmail &&
        c.phone.replace(/\D/g, '').slice(-10) === normalizedPhone
    );
    if (idx === -1) {
      return {
        ok: false,
        message: 'No account matched that email and registered 10-digit mobile number.',
      };
    }
    const nextCustomers = customers.map((c, i) =>
      i === idx ? { ...c, password: newPassword } : c
    );
    setCustomers(nextCustomers);
    saveCustomers(nextCustomers);
    return { ok: true };
  };

  // Real Newsletter & Waitlist Subscription Handler (Persisted & visible in #admin)
  const handleSubscribeNewsletter = (
    emailInput: string,
    source: NewsletterSubscriber['source']
  ): { ok: boolean; message: string } => {
    const normalized = emailInput.toLowerCase().trim();
    const alreadyExists = subscribers.some((s) => s.email.toLowerCase() === normalized);
    if (alreadyExists) {
      return {
        ok: true,
        message: 'This email is already on the GLORYA Atelier Dispatch list.',
      };
    }
    const entry: NewsletterSubscriber = {
      id: `SUB-${Date.now().toString().slice(-6)}`,
      email: normalized,
      source,
      createdAt: new Date().toISOString(),
    };
    const next = [entry, ...subscribers];
    setSubscribers(next);
    saveSubscribers(next);
    void forwardNewsletterSignupToGlorya(entry);
    return {
      ok: true,
      message:
        source === 'bath-body-waitlist'
          ? 'You are on the GLORYA Bath & Body private launch list.'
          : 'You are subscribed to GLORYA Atelier Dispatch.',
    };
  };

  // Real Contact Inquiry Submission (Persisted to Admin Inbox + Forwarded to syedasgharkazmii@gmail.com)
  const handleSubmitContactInquiry = async (payload: {
    fullName: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<{ ok: boolean; inquiry?: ContactInquiry; error?: string }> => {
    const refId = `INQ-GLR-${Math.floor(1000 + Math.random() * 9000)}`;
    const createdAt = new Date().toISOString();
    let webhookDelivered = false;

    const inquiryDraft: ContactInquiry = {
      id: refId,
      fullName: payload.fullName,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
      createdAt,
      status: 'New',
      webhookDelivered: false,
    };

    const directForward = await forwardContactInquiryToGlorya(inquiryDraft);
    webhookDelivered = directForward.sent;

    const webhookUrl = import.meta.env.VITE_CONTACT_WEBHOOK_URL as string | undefined;
    if (webhookUrl && webhookUrl.trim()) {
      try {
        const res = await fetch(webhookUrl.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ referenceId: refId, ...payload }),
        });
        webhookDelivered = webhookDelivered || res.ok;
      } catch {
        // Still record safely in local studio inbox even if optional external webhook fails
      }
    }

    const inquiry: ContactInquiry = {
      ...inquiryDraft,
      webhookDelivered,
    };

    const next = [inquiry, ...inquiries];
    setInquiries(next);
    saveInquiries(next);
    return { ok: true, inquiry };
  };

  // Strict Admin Auth & Live Operations (/admin)
  const handleAdminLogin = (
    emailInput: string,
    passwordInput: string,
    remember: boolean
  ): boolean => {
    if (
      emailInput.trim().toLowerCase() === 'admin@gloryacandles.com' &&
      passwordInput === 'GloryaAdmin@2026'
    ) {
      setIsAdminAuthenticated(true);
      try {
        if (remember) {
          window.localStorage.setItem(ADMIN_SESSION_KEY, 'true');
          window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
        } else {
          window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
          window.localStorage.removeItem(ADMIN_SESSION_KEY);
        }
      } catch {
        // Safe fallback
      }
      return true;
    }
    return false;
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    try {
      window.localStorage.removeItem(ADMIN_SESSION_KEY);
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Safe fallback
    }
    goHome();
  };

  const handleUpdateOrder = (
    orderId: string,
    patch: Partial<
      Pick<Order, 'fulfillmentStatus' | 'paymentStatus' | 'courierName' | 'trackingNumber'>
    >
  ) => {
    const existingOrder = orders.find((order) => order.id === orderId);
    const updatedOrder = existingOrder ? { ...existingOrder, ...patch } : null;
    setOrders((prev) => {
      const next = prev.map((order) =>
        order.id === orderId ? { ...order, ...patch } : order
      );
      saveOrders(next);
      return next;
    });
    if (updatedOrder) {
      void forwardOrderUpdateToGlorya(updatedOrder, patch);
    }
  };

  const handleResetOrders = () => {
    setOrders([]);
    saveOrders([]);
  };

  const handleRestoreDefaultCatalog = () => {
    setProductOverrides({});
    saveProductOverrides({});
    setCustomProducts([]);
    saveCustomProducts([]);
    setDeletedProductIds([]);
    saveDeletedProductIds([]);
    setSiteContent((prev) => {
      const next = { ...prev, featuredProductIds: DEFAULT_FEATURED_PRODUCT_IDS };
      saveSiteContent(next);
      return next;
    });
  };

  const handleUpdateProductOverride = (
    candleId: string,
    patch: Partial<ProductOverride>
  ) => {
    setProductOverrides((prev) => {
      const next: ProductOverrideMap = {
        ...prev,
        [candleId]: {
          ...(prev[candleId] ?? {}),
          ...patch,
        },
      };
      saveProductOverrides(next);
      return next;
    });
  };

  const handleSaveProduct = (result: ProductFormResult) => {
    const { isNew, candle, available } = result;
    if (isNew) {
      setCustomProducts((prev) => {
        const next = [...prev, candle];
        saveCustomProducts(next);
        return next;
      });
      if (!available) {
        handleUpdateProductOverride(candle.id, { available: false });
      }
      return;
    }

    const isCustom = customProducts.some((c) => c.id === candle.id);
    if (isCustom) {
      setCustomProducts((prev) => {
        const next = prev.map((c) => (c.id === candle.id ? candle : c));
        saveCustomProducts(next);
        return next;
      });
      handleUpdateProductOverride(candle.id, {
        available,
        price: candle.price,
        originalPrice: candle.originalPrice,
      });
    } else {
      handleUpdateProductOverride(candle.id, {
        number: candle.number,
        name: candle.name,
        slug: candle.slug,
        productType: candle.productType,
        price: candle.price,
        originalPrice: candle.originalPrice,
        available,
        collection: candle.collection,
        secondaryCollections: candle.secondaryCollections,
        tagline: candle.tagline,
        fragrance: candle.fragrance,
        scentSummary: candle.scentSummary,
        shortSummary: candle.shortSummary,
        scentPyramid: candle.scentPyramid,
        description: candle.description,
        highlights: candle.highlights,
        specs: candle.specs,
        specRows: candle.specRows,
        careList: candle.careList,
        image: candle.image,
        galleryImages: candle.galleryImages,
        galleryLabels: candle.galleryLabels,
        fragranceVariants: candle.fragranceVariants,
        variantSwatches: candle.variantSwatches,
      });
    }
  };

  const handleDeleteProduct = (candleId: string) => {
    const isCustom = customProducts.some((c) => c.id === candleId);
    if (isCustom) {
      setCustomProducts((prev) => {
        const next = prev.filter((c) => c.id !== candleId);
        saveCustomProducts(next);
        return next;
      });
    } else {
      setDeletedProductIds((prev) => {
        if (prev.includes(candleId)) return prev;
        const next = [...prev, candleId];
        saveDeletedProductIds(next);
        return next;
      });
    }

    setCartItems((prev) => prev.filter((item) => item.candle.id !== candleId));

    if (siteContent.featuredProductIds.includes(candleId)) {
      const nextIds = siteContent.featuredProductIds.filter((id) => id !== candleId);
      const nextContent = { ...siteContent, featuredProductIds: nextIds };
      setSiteContent(nextContent);
      saveSiteContent(nextContent);
    }
  };

  const handleToggleFeaturedProduct = (
    candleId: string
  ): { ok: boolean; message?: string } => {
    const current = siteContent.featuredProductIds;
    const isAlreadyFeatured = current.includes(candleId);

    if (isAlreadyFeatured) {
      if (current.length <= 4) {
        return {
          ok: false,
          message: 'Homepage requires at least 4 featured products. Add another before removing.',
        };
      }
      const nextIds = current.filter((id) => id !== candleId);
      const nextContent = { ...siteContent, featuredProductIds: nextIds };
      setSiteContent(nextContent);
      saveSiteContent(nextContent);
      return { ok: true, message: `Removed from homepage (${nextIds.length} featured).` };
    }

    if (current.length >= 6) {
      return {
        ok: false,
        message: 'Homepage displays up to 6 featured products max. Uncheck one first.',
      };
    }

    const nextIds = [...current, candleId];
    const nextContent = { ...siteContent, featuredProductIds: nextIds };
    setSiteContent(nextContent);
    saveSiteContent(nextContent);
    return { ok: true, message: `Added to homepage (${nextIds.length} featured).` };
  };

  const handleUpdateSiteContent = (patch: Partial<SiteContentConfig>) => {
    setSiteContent((prev) => {
      const next = { ...prev, ...patch };
      saveSiteContent(next);
      return next;
    });
  };

  const handleUpdateInquiryStatus = (
    inquiryId: string,
    status: ContactInquiry['status']
  ) => {
    setInquiries((prev) => {
      const next = prev.map((inq) => (inq.id === inquiryId ? { ...inq, status } : inq));
      saveInquiries(next);
      return next;
    });
  };

  // STRICTLY SEPARATED #admin ROUTE (Zero storefront UI, zero WhatsApp button)
  if (route.view === 'admin') {
    return (
      <>
        <AdminDashboard
          isAuthenticated={isAdminAuthenticated}
          orders={orders}
          customers={customers}
          candles={managedCandles}
          siteContent={siteContent}
          inquiries={inquiries}
          subscribers={subscribers}
          onLogin={handleAdminLogin}
          onLogout={handleAdminLogout}
          onUpdateOrder={handleUpdateOrder}
          onResetOrders={handleResetOrders}
          onSaveProduct={handleSaveProduct}
          onDeleteProduct={handleDeleteProduct}
          onRestoreDefaultCatalog={handleRestoreDefaultCatalog}
          onUpdateProductOverride={handleUpdateProductOverride}
          onToggleFeaturedProduct={handleToggleFeaturedProduct}
          onUpdateSiteContent={handleUpdateSiteContent}
          onUpdateInquiryStatus={handleUpdateInquiryStatus}
          onViewInvoice={setInvoiceOrder}
          onReturnToStorefront={goHome}
        />
        <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />
      </>
    );
  }

  const matchedProduct =
    route.view === 'product'
      ? managedCandles.find((c) => c.slug === route.slug) ?? null
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#171717] overflow-x-clip">
      <SnowOverlay />

      <Navbar
        activeSection={getActiveNavForRoute(route)}
        candles={managedCandles}
        cartCount={totalBagCount}
        customerFirstName={activeCustomer ? activeCustomer.fullName.split(' ')[0] : null}
        onNavigateHome={goHome}
        onNavigateShop={goShop}
        onNavigateCollection={goCollection}
        onNavigateOurStory={goOurStory}
        onNavigateAboutUs={goAboutUs}
        onNavigateCraftsmanship={goCraftsmanship}
        onNavigateCandleCare={goCandleCare}
        onNavigateContact={goContact}
        onNavigateTrackOrder={goTrackOrder}
        onNavigateAccount={goAccount}
        onSelectCandle={goProduct}
        onOpenCart={() => {
          setCartInitialStep('bag');
          setCartOpen(true);
        }}
      />

      <main className="flex-1">
        {route.view === 'home' && (
          <>
            {/* 1. Full-Bleed Luxury Candle Hero Carousel */}
            <EditorialHero
              candles={managedCandles}
              onShopNow={() => goShop()}
              onSelectCandle={goProduct}
              onNavigateCollection={goCollection}
            />

            {/* 2. Most Loved — Edge-to-Edge 4-Column Grid */}
            <MostLovedSection
              candles={managedCandles}
              onSelectCandle={goProduct}
              onQuickAdd={(candle) => handleAddToCart(candle, 1)}
              onViewAll={() => goShop()}
            />

            {/* 3. Shop by Collection — Full-Bleed Visual Tiles */}
            <ShopByCollectionSection
              candles={managedCandles}
              onNavigateCollection={goCollection}
            />

            {/* 4. Craftsmanship & Home Styling Lookbook Diptych */}
            <FeaturedProductSpotlights
              candles={managedCandles}
              onSelectCandle={goProduct}
              onAddToCart={(candle) =>
                handleAddToCart(candle, 1, undefined, { openCart: true })
              }
              onNavigateCraftsmanship={goCraftsmanship}
              onNavigateCollection={goCollection}
            />

            {/* 5. Curated Gifts — Compact 4-Column Grid */}
            <PremiumGiftingSection
              candles={managedCandles}
              onSelectCandle={goProduct}
              onQuickAdd={(candle) => handleAddToCart(candle, 1)}
              onNavigateGifts={() => goCollection('gifts-under-499')}
            />

            {/* 6. Full-Bleed Festive Gifting Banner */}
            <FestiveGiftingBanner onShopNow={() => goCollection('gift-sets')} />
          </>
        )}

        {route.view === 'shop' && (
          <ShopAllPage
            candles={managedCandles}
            initialSearchQuery={route.initialQuery ?? ''}
            onSelectCandle={goProduct}
            onQuickAdd={(candle) => handleAddToCart(candle, 1)}
            onNavigateHome={goHome}
            onNavigateCollection={goCollection}
          />
        )}

        {route.view === 'collection' && (
          <CollectionPage
            slug={route.slug}
            candles={managedCandles}
            onSelectCandle={goProduct}
            onQuickAdd={(candle) => handleAddToCart(candle, 1)}
            onNavigateHome={goHome}
            onNavigateShop={() => goShop()}
            onNavigateCollection={goCollection}
            onNavigateContact={goContact}
            onSubscribeWaitlist={(email) =>
              handleSubscribeNewsletter(email, 'bath-body-waitlist')
            }
          />
        )}

        {route.view === 'product' &&
          (matchedProduct ? (
            <ProductDetailPage
              candle={matchedProduct}
              allCandles={managedCandles}
              onBack={() => goShop()}
              onSelectCandle={goProduct}
              onAddToCart={handleAddToCart}
            />
          ) : (
            <NotFoundPage
              attemptedPath={`/candle/${route.slug}`}
              onNavigateHome={goHome}
              onNavigateShop={() => goShop()}
              onNavigateContact={goContact}
            />
          ))}

        {route.view === 'our-story' && (
          <OurStoryPage
            siteContent={siteContent}
            candles={managedCandles}
            onNavigateHome={goHome}
            onNavigateShop={() => goShop()}
            onNavigateAboutUs={goAboutUs}
            onNavigateCraftsmanship={goCraftsmanship}
          />
        )}

        {route.view === 'about-us' && (
          <AboutUsPage
            siteContent={siteContent}
            totalProducts={managedCandles.length}
            onNavigateHome={goHome}
            onNavigateShop={() => goShop()}
            onNavigateOurStory={goOurStory}
            onNavigateContact={goContact}
          />
        )}

        {route.view === 'craftsmanship' && (
          <CraftsmanshipPage
            onNavigateHome={goHome}
            onNavigateShop={() => goShop()}
            onNavigateCareGuide={goCandleCare}
          />
        )}

        {route.view === 'candle-care' && (
          <CandleCarePage
            onNavigateHome={goHome}
            onNavigateShop={() => goShop()}
            onNavigateCraftsmanship={goCraftsmanship}
          />
        )}

        {route.view === 'contact' && (
          <ContactPage
            siteContent={siteContent}
            onSubmitInquiry={handleSubmitContactInquiry}
            onNavigateHome={goHome}
            onNavigateTrackOrder={goTrackOrder}
          />
        )}

        {route.view === 'track-order' && (
          <TrackOrderPage
            orders={orders}
            onViewInvoice={setInvoiceOrder}
            onNavigateAccount={goAccount}
            onBack={goHome}
          />
        )}

        {route.view === 'account' && (
          <CustomerPortal
            activeCustomer={activeCustomer}
            orders={orders}
            onSignIn={handleCustomerSignIn}
            onSignUp={handleCustomerSignUp}
            onSignOut={handleCustomerSignOut}
            onResetPassword={handleCustomerResetPassword}
            onViewInvoice={setInvoiceOrder}
            onNavigateTrackOrder={goTrackOrder}
            onNavigateAdmin={goAdmin}
            onBackToStore={goHome}
          />
        )}

        {route.view === 'policy' && (
          <PolicyPage
            slug={route.slug}
            siteContent={siteContent}
            onNavigateHome={goHome}
            onNavigateContact={goContact}
          />
        )}

        {route.view === 'not-found' && (
          <NotFoundPage
            attemptedPath={route.attemptedPath}
            onNavigateHome={goHome}
            onNavigateShop={() => goShop()}
            onNavigateContact={goContact}
          />
        )}
      </main>

      <Footer
        totalProducts={managedCandles.length}
        siteContent={siteContent}
        onNavigateShop={() => goShop()}
        onNavigateCollection={goCollection}
        onNavigateOurStory={goOurStory}
        onNavigateAboutUs={goAboutUs}
        onNavigateCraftsmanship={goCraftsmanship}
        onNavigateCandleCare={goCandleCare}
        onNavigateContact={goContact}
        onNavigateTrackOrder={goTrackOrder}
        onNavigateAccount={goAccount}
        onNavigateAdmin={goAdmin}
        onNavigatePolicy={goPolicy}
        onSubscribeNewsletter={(email) => handleSubscribeNewsletter(email, 'footer')}
      />

      <CartDrawer
        isOpen={cartOpen}
        initialStep={cartInitialStep}
        items={cartItems}
        activeCustomer={activeCustomer}
        onlinePaymentEnabled={siteContent.onlinePaymentEnabled}
        codPaymentEnabled={siteContent.codPaymentEnabled}
        onClose={() => {
          setCartOpen(false);
          setCartInitialStep('bag');
        }}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOrderCreated={handlePlaceOrder}
        onSelectCandle={(candle) => {
          setCartOpen(false);
          goProduct(candle);
        }}
        onViewInvoice={(order) => {
          setCartOpen(false);
          setInvoiceOrder(order);
        }}
        onOpenMyOrders={() => {
          setCartOpen(false);
          goAccount();
        }}
      />

      <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />

      {/* Persistent Floating WhatsApp Concierge (Hidden inside #admin and on mobile PDP so it never overlaps sticky mobile action bar) */}
      <a
        href={WHATSAPP_CONCIERGE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with GLORYA on WhatsApp"
        className={`no-print fixed bottom-5 right-5 z-30 min-h-[48px] px-4 bg-[#064E3B] border border-[#171717] text-[#FFFFFF] font-sans text-xs font-semibold tracking-[0.08em] items-center gap-2 hover:bg-[#171717] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
          route.view === 'product' ? 'hidden lg:inline-flex' : 'inline-flex'
        }`}
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">WhatsApp Concierge</span>
      </a>
    </div>
  );
}
