import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CreditCard,
  Edit3,
  Eye,
  FileText,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Package,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { formatINR } from '../data/candles';
import {
  calculateOrderSavings,
  CustomerAccount,
  formatOrderDate,
  FREE_SHIPPING_THRESHOLD_INR,
  FULFILLMENT_STATUSES,
  FulfillmentStatus,
  Order,
  PaymentStatus,
  STANDARD_SHIPPING_FEE_INR,
} from '../data/orders';
import {
  COLLECTION_META_MAP,
  CollectionSlug,
  ContactInquiry,
  CORE_COLLECTIONS,
  ManagedCandle,
  NewsletterSubscriber,
  ProductOverride,
  SiteContentConfig,
} from '../data/storeState';
import { AdminProductModal, ProductFormResult } from './AdminProductModal';
import { AdminOrderDrawer } from './AdminOrderDrawer';
import { fetchRazorpayStatus, RazorpayGatewayStatus } from '../utils/razorpay';

interface AdminDashboardProps {
  isAuthenticated: boolean;
  orders: Order[];
  customers: CustomerAccount[];
  candles: ManagedCandle[];
  siteContent: SiteContentConfig;
  inquiries: ContactInquiry[];
  subscribers: NewsletterSubscriber[];
  onLogin: (email: string, password: string, remember: boolean) => boolean;
  onLogout: () => void;
  onUpdateOrder: (
    orderId: string,
    patch: Partial<
      Pick<Order, 'fulfillmentStatus' | 'paymentStatus' | 'courierName' | 'trackingNumber'>
    >
  ) => void;
  onResetOrders: () => void;
  onSaveProduct: (result: ProductFormResult) => void;
  onDeleteProduct: (candleId: string) => void;
  onRestoreDefaultCatalog: () => void;
  onUpdateProductOverride: (candleId: string, patch: Partial<ProductOverride>) => void;
  onToggleFeaturedProduct: (candleId: string) => { ok: boolean; message?: string };
  onUpdateSiteContent: (patch: Partial<SiteContentConfig>) => void;
  onUpdateInquiryStatus: (inquiryId: string, status: ContactInquiry['status']) => void;
  onViewInvoice: (order: Order) => void;
  onReturnToStorefront: () => void;
}

type AdminSection = 'overview' | 'products' | 'orders' | 'payments' | 'cms';

export function AdminDashboard({
  isAuthenticated,
  orders,
  customers,
  candles,
  siteContent,
  inquiries,
  subscribers,
  onLogin,
  onLogout,
  onUpdateOrder,
  onResetOrders,
  onSaveProduct,
  onDeleteProduct,
  onRestoreDefaultCatalog,
  onUpdateProductOverride,
  onToggleFeaturedProduct,
  onUpdateSiteContent,
  onUpdateInquiryStatus,
  onViewInvoice,
  onReturnToStorefront,
}: AdminDashboardProps) {
  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberSession, setRememberSession] = useState(true);
  const [loginError, setLoginError] = useState('');

  // Navigation & filters
  const [activeSection, setActiveSection] = useState<AdminSection>('overview');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<FulfillmentStatus | 'All'>('All');
  const [productSearch, setProductSearch] = useState('');
  const [productCollectionFilter, setProductCollectionFilter] = useState<string>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmResetOrders, setConfirmResetOrders] = useState(false);
  const [confirmRestoreCatalog, setConfirmRestoreCatalog] = useState(false);
  const [adminToast, setAdminToast] = useState('');

  // Modals & drawers
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingCandle, setEditingCandle] = useState<ManagedCandle | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  // CMS draft & masked Razorpay gateway status
  const [cmsDraft, setCmsDraft] = useState<SiteContentConfig>(siteContent);
  const [cmsSaved, setCmsSaved] = useState(false);
  const [razorpayStatus, setRazorpayStatus] = useState<RazorpayGatewayStatus | null>(null);
  const [loadingGateway, setLoadingGateway] = useState(false);

  const refreshGatewayStatus = async () => {
    setLoadingGateway(true);
    const status = await fetchRazorpayStatus();
    setRazorpayStatus(status);
    setLoadingGateway(false);
  };

  useEffect(() => {
    if (isAuthenticated) {
      void refreshGatewayStatus();
    }
  }, [isAuthenticated]);

  const showToast = (msg: string) => {
    setAdminToast(msg);
    window.setTimeout(() => {
      setAdminToast((prev) => (prev === msg ? '' : prev));
    }, 3000);
  };

  const selectedOrder = useMemo(
    () => (selectedOrderId ? orders.find((o) => o.id === selectedOrderId) ?? null : null),
    [orders, selectedOrderId]
  );

  const nextProductNumber = useMemo(() => {
    let maxNum = 0;
    for (const c of candles) {
      const parsed = parseInt(c.number, 10);
      if (!Number.isNaN(parsed) && parsed > maxNum) {
        maxNum = parsed;
      }
    }
    return String(maxNum + 1).padStart(2, '0');
  }, [candles]);

  const kpis = useMemo(() => {
    const activeOrders = orders.filter((o) => o.fulfillmentStatus !== 'Cancelled');
    const totalRevenue = activeOrders.reduce((sum, o) => sum + o.grandTotal, 0);
    const onlinePaidCount = orders.filter(
      (o) => o.paymentMethod !== 'COD' && o.paymentStatus === 'Paid'
    ).length;
    const codOrdersCount = orders.filter((o) => o.paymentMethod === 'COD').length;
    const pendingOrProcessing = orders.filter(
      (o) =>
        o.fulfillmentStatus === 'Pending' ||
        o.fulfillmentStatus === 'Confirmed' ||
        o.fulfillmentStatus === 'Packed'
    ).length;
    const shippedOrDelivered = orders.filter(
      (o) =>
        o.fulfillmentStatus === 'Shipped' ||
        o.fulfillmentStatus === 'Out for Delivery' ||
        o.fulfillmentStatus === 'Delivered'
    ).length;
    const inStockCount = candles.filter((c) => c.available).length;
    const outOfStockCount = candles.length - inStockCount;
    const newInquiries = inquiries.filter((i) => i.status === 'New').length;

    return {
      totalRevenue,
      totalOrders: orders.length,
      onlinePaidCount,
      codOrdersCount,
      pendingOrProcessing,
      shippedOrDelivered,
      activeProducts: candles.length,
      inStockCount,
      outOfStockCount,
      newInquiries,
    };
  }, [orders, candles, inquiries]);

  const orderStatusCounts = useMemo(() => {
    const counts: Record<string, number> = { All: orders.length };
    for (const st of FULFILLMENT_STATUSES) {
      counts[st] = orders.filter((o) => o.fulfillmentStatus === st).length;
    }
    return counts;
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase().replace(/^#/, '');
    return orders.filter((order) => {
      const matchesStatus =
        orderStatusFilter === 'All' || order.fulfillmentStatus === orderStatusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        order.id.toLowerCase().includes(q) ||
        order.invoiceNumber.toLowerCase().includes(q) ||
        order.shipping.fullName.toLowerCase().includes(q) ||
        order.shipping.mobile.includes(q) ||
        order.shipping.email.toLowerCase().includes(q) ||
        order.shipping.city.toLowerCase().includes(q) ||
        order.shipping.pinCode.includes(q) ||
        (order.trackingNumber?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [orders, orderSearch, orderStatusFilter]);

  const productCollections = useMemo(() => {
    const set = new Set<string>();
    candles.forEach((c) => set.add(c.collection));
    return ['All', ...Array.from(set)];
  }, [candles]);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return candles.filter((candle) => {
      const matchesCol =
        productCollectionFilter === 'All' || candle.collection === productCollectionFilter;
      if (!matchesCol) return false;
      if (!q) return true;
      return (
        candle.name.toLowerCase().includes(q) ||
        candle.number.toLowerCase().includes(q) ||
        candle.collection.toLowerCase().includes(q) ||
        candle.scentSummary.toLowerCase().includes(q)
      );
    });
  }, [candles, productSearch, productCollectionFilter]);

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const success = onLogin(email.trim(), password, rememberSession);
    if (!success) {
      setLoginError(
        'Invalid credentials. Please sign in with your authorized GLORYA administrator email and password.'
      );
      return;
    }
    setEmail('');
    setPassword('');
  };

  const openAddProductModal = () => {
    setEditingCandle(null);
    setProductModalOpen(true);
  };

  const openEditProductModal = (candle: ManagedCandle) => {
    setEditingCandle(candle);
    setProductModalOpen(true);
  };

  const handleSaveProductFromModal = (result: ProductFormResult) => {
    onSaveProduct(result);
    setProductModalOpen(false);
    setEditingCandle(null);
    showToast(
      result.isNew
        ? `"${result.candle.name}" published live to storefront.`
        : `"${result.candle.name}" updated live across storefront.`
    );
  };

  const handleSaveCms = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSiteContent({
      featuredCollectionSlug: cmsDraft.featuredCollectionSlug,
      ourStoryHeroSubtitle: cmsDraft.ourStoryHeroSubtitle.trim(),
      ourStoryIntro: cmsDraft.ourStoryIntro.trim(),
      aboutUsSummary: cmsDraft.aboutUsSummary.trim(),
      contactEmail: cmsDraft.contactEmail.trim(),
      contactPhone: cmsDraft.contactPhone.trim(),
      contactAddress: cmsDraft.contactAddress.trim(),
      contactHours: cmsDraft.contactHours.trim(),
    });
    setCmsSaved(true);
    window.setTimeout(() => setCmsSaved(false), 2500);
  };

  /* ==========================================================================
   * PROTECTED LOGIN GATE
   * ======================================================================== */
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#D8C3A5] text-[#171717] flex flex-col justify-between p-4 sm:p-8">
        <header className="max-w-[1440px] w-full mx-auto flex items-center justify-between py-2">
          <img
            src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
            alt="GLORYA Candle"
            referrerPolicy="no-referrer"
            className="h-11 sm:h-12 w-auto object-contain select-none"
          />
          <button
            type="button"
            onClick={onReturnToStorefront}
            className="min-h-[44px] px-4 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold tracking-[0.08em] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF] cursor-pointer transition-colors"
          >
            RETURN TO STORE
          </button>
        </header>

        <main className="w-full max-w-md mx-auto my-10 bg-[#FFFFFF] border border-[#171717]">
          <div className="p-6 sm:p-8 border-b border-[#171717]">
            <div className="w-10 h-10 bg-[#064E3B] text-[#FFFFFF] flex items-center justify-center mb-4">
              <Lock className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
              PROTECTED STORE ADMIN
            </p>
            <h1 className="mt-2 font-serif font-semibold text-3xl sm:text-4xl text-[#171717]">
              GLORYA Admin Login
            </h1>
            <p className="mt-2 text-xs text-[#171717] leading-relaxed">
              Sign in with authorized GLORYA administrator credentials to manage products, pricing,
              customer orders, live tracking, and tax invoices.
            </p>
          </div>

          <form onSubmit={handleAdminSubmit} className="p-6 sm:p-8 space-y-4">
            {loginError && (
              <div
                role="alert"
                className="p-3.5 bg-[#D8C3A5] border border-[#171717] text-xs font-semibold text-[#171717]"
              >
                {loginError}
              </div>
            )}

            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-[#171717] mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@gloryacandles.com"
                className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#171717] mb-1.5"
              >
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-2.5 text-xs text-[#171717] cursor-pointer select-none pt-1">
              <input
                type="checkbox"
                checked={rememberSession}
                onChange={(e) => setRememberSession(e.target.checked)}
                className="w-4 h-4 accent-[#064E3B] cursor-pointer"
              />
              <span>Remember Session on this browser</span>
            </label>

            <button
              type="submit"
              className="w-full min-h-[48px] bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
            >
              Sign In to Admin Panel
            </button>
          </form>
        </main>

        <footer className="text-center text-xs text-[#171717]">
          GLORYA Atelier India · Store Operations Console
        </footer>
      </div>
    );
  }

  /* ==========================================================================
   * AUTHENTICATED STORE ADMIN PANEL
   * ======================================================================== */
  const navItems: { id: AdminSection; label: string; count?: number; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products', count: candles.length, icon: Package },
    { id: 'orders', label: 'Orders & Tracking', count: orders.length, icon: ShoppingBag },
    { id: 'payments', label: 'Payment Settings', icon: CreditCard },
    { id: 'cms', label: 'CMS & Inbox', count: inquiries.length + subscribers.length, icon: Inbox },
  ];

  return (
    <div className="min-h-screen bg-[#D8C3A5] text-[#171717] flex flex-col">
      {/* Top Admin Header */}
      <header className="no-print sticky top-0 z-30 bg-[#171717] text-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <img
              src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
              alt="GLORYA Candle"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-10 w-auto object-contain brightness-0 invert shrink-0 select-none"
            />
            <span className="hidden sm:inline text-[11px] font-semibold tracking-[0.14em] text-[#D8C3A5] border-l border-[#D8C3A5]/60 pl-4 truncate uppercase">
              Store Admin · Live Catalog &amp; Fulfillment
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openAddProductModal}
              className="hidden md:inline-flex min-h-[40px] items-center gap-1.5 px-3.5 bg-[#064E3B] border border-[#D8C3A5] text-[#FFFFFF] text-[11px] font-semibold tracking-[0.1em] uppercase hover:bg-[#FFFFFF] hover:text-[#171717] cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>Add Product</span>
            </button>
            <button
              type="button"
              onClick={onReturnToStorefront}
              className="min-h-[40px] inline-flex items-center px-3.5 bg-[#171717] border border-[#D8C3A5] text-[#D8C3A5] text-[11px] font-semibold tracking-[0.08em] uppercase hover:bg-[#FFFFFF] hover:text-[#171717] cursor-pointer transition-colors"
            >
              View Store
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 bg-[#FFFFFF] border border-[#FFFFFF] text-[#171717] text-[11px] font-semibold tracking-[0.1em] uppercase hover:bg-[#D8C3A5] hover:border-[#D8C3A5] cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace (Sidebar + Content) */}
      <div className="no-print flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col lg:flex-row gap-6">
        {/* Left Navigation Sidebar */}
        <aside className="lg:w-60 shrink-0 space-y-4">
          <nav
            aria-label="Admin panel sections"
            className="bg-[#FFFFFF] border border-[#171717] p-2 flex lg:flex-col gap-1.5 overflow-x-auto"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveSection(item.id);
                    if (item.id === 'cms') setCmsDraft(siteContent);
                  }}
                  className={`min-h-[44px] px-3.5 py-2.5 text-left text-xs font-semibold tracking-[0.06em] flex items-center justify-between gap-2.5 whitespace-nowrap cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#064E3B] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#D8C3A5]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.count === 'number' && (
                    <span
                      className={`text-[11px] tabular-nums px-1.5 py-0.5 border ${
                        isActive
                          ? 'border-[#D8C3A5]/60 text-[#D8C3A5]'
                          : 'border-[#171717]/30 text-[#171717]'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Compact Storefront Sync Card */}
          <div className="hidden lg:block bg-[#FFFFFF] border border-[#171717] p-4 space-y-2.5 text-xs">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
              LIVE STOREFRONT SYNC
            </p>
            <p className="leading-relaxed text-[#171717]">
              New products, price edits, stock toggles, and courier tracking updates sync instantly
              to <strong>gloryacandles.com</strong>.
            </p>
            <button
              type="button"
              onClick={openAddProductModal}
              className="w-full min-h-[40px] bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-[11px] font-semibold tracking-[0.1em] uppercase inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#171717] hover:border-[#171717]"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>Add New Product</span>
            </button>
          </div>
        </aside>

        {/* Right Main Content Column */}
        <main className="flex-1 min-w-0 space-y-6">
          {adminToast && (
            <div
              role="status"
              className="p-3.5 bg-[#064E3B] border border-[#171717] text-[#FFFFFF] text-xs font-semibold flex items-center justify-between gap-3"
            >
              <span className="inline-flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                <span>{adminToast}</span>
              </span>
              <button
                type="button"
                onClick={() => setAdminToast('')}
                aria-label="Dismiss notification"
                className="p-1 hover:text-[#D8C3A5] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* ================================================================
           * MODULE A — DASHBOARD OVERVIEW
           * ============================================================== */}
          {activeSection === 'overview' && (
            <div className="space-y-6">
              <div className="bg-[#FFFFFF] border border-[#171717] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                    DASHBOARD OVERVIEW
                  </p>
                  <h1 className="mt-1 font-serif font-semibold text-3xl sm:text-4xl text-[#171717]">
                    GLORYA Store Control
                  </h1>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {confirmResetOrders ? (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onResetOrders();
                          setSelectedOrderId(null);
                          setConfirmResetOrders(false);
                          showToast('All test orders cleared. Store order ledger is now clean.');
                        }}
                        className="min-h-[42px] px-3.5 bg-[#171717] border border-[#171717] text-[#FFFFFF] text-xs font-semibold tracking-[0.08em] uppercase cursor-pointer"
                      >
                        Confirm Clear Orders
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmResetOrders(false)}
                        className="min-h-[42px] px-3.5 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.08em] uppercase cursor-pointer hover:bg-[#D8C3A5]"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={orders.length === 0}
                      onClick={() => setConfirmResetOrders(true)}
                      className="min-h-[46px] px-4 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.08em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.7} />
                      <span>Reset Test Orders</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={openAddProductModal}
                    className="min-h-[46px] px-5 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
                  >
                    <Plus className="w-4 h-4" strokeWidth={1.8} />
                    <span>Add New Product</span>
                  </button>
                </div>
              </div>

              {/* KPI Cards */}
              <section
                aria-label="Store Key Metrics"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
              >
                <div className="bg-[#FFFFFF] border border-[#171717] p-5">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                    Total Revenue (₹)
                  </p>
                  <p className="mt-2.5 font-serif font-semibold text-4xl text-[#171717] tabular-nums">
                    {formatINR(kpis.totalRevenue)}
                  </p>
                  <p className="mt-2 text-xs text-[#171717]">
                    Live active orders · Incl. 18% GST
                  </p>
                </div>

                <div className="bg-[#FFFFFF] border border-[#171717] p-5">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                    Total Orders
                  </p>
                  <p className="mt-2.5 font-serif font-semibold text-4xl text-[#171717] tabular-nums">
                    {kpis.totalOrders}
                  </p>
                  <p className="mt-2 text-xs text-[#171717] tabular-nums">
                    <strong>{kpis.pendingOrProcessing}</strong> Pending / Processing ·{' '}
                    {kpis.shippedOrDelivered} In Transit / Delivered
                  </p>
                </div>

                <div className="bg-[#FFFFFF] border border-[#171717] p-5">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                    Online Paid
                  </p>
                  <p className="mt-2.5 font-serif font-semibold text-4xl text-[#064E3B] tabular-nums">
                    {kpis.onlinePaidCount}
                  </p>
                  <p className="mt-2 text-xs text-[#171717] tabular-nums">
                    Verified Razorpay orders · {kpis.activeProducts} Catalog SKUs
                  </p>
                </div>

                <div className="bg-[#FFFFFF] border border-[#171717] p-5">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                    COD Orders
                  </p>
                  <p className="mt-2.5 font-serif font-semibold text-4xl text-[#171717] tabular-nums">
                    {kpis.codOrdersCount}
                  </p>
                  <p className="mt-2 text-xs text-[#171717] tabular-nums">
                    {kpis.inStockCount} In Stock · {kpis.outOfStockCount} Out · {kpis.newInquiries}{' '}
                    New Inquiries
                  </p>
                </div>
              </section>

              {/* Recent Orders Quick Table */}
              <section className="bg-[#FFFFFF] border border-[#171717]">
                <div className="p-5 bg-[#D8C3A5] border-b border-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                      LIVE FULFILLMENT QUEUE
                    </p>
                    <h2 className="mt-0.5 font-serif font-semibold text-2xl text-[#171717]">
                      Recent Customer Orders
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSection('orders')}
                    className="min-h-[40px] px-4 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold tracking-[0.08em] uppercase cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
                  >
                    Manage All Orders →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[780px]">
                    <thead>
                      <tr className="bg-[#FFFFFF] border-b border-[#171717] text-[11px] font-semibold tracking-[0.1em] uppercase">
                        <th className="py-3 px-4">Order</th>
                        <th className="py-3 px-4">Customer</th>
                        <th className="py-3 px-4">Items</th>
                        <th className="py-3 px-4">Total</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717] text-xs">
                      {orders.slice(0, 6).map((order) => (
                        <tr key={order.id} className="hover:bg-[#D8C3A5]/25">
                          <td className="py-3.5 px-4">
                            <p className="font-semibold text-[#064E3B] tabular-nums">#{order.id}</p>
                            <p className="text-[11px]">{formatOrderDate(order.createdAt)}</p>
                          </td>
                          <td className="py-3.5 px-4">
                            <p className="font-semibold">{order.shipping.fullName}</p>
                            <p className="text-[11px]">
                              {order.shipping.city}, {order.shipping.state}
                            </p>
                          </td>
                          <td className="py-3.5 px-4">
                            {order.items.reduce((s, i) => s + i.quantity, 0)} item(s)
                            {order.trackingNumber && (
                              <span className="block text-[11px] text-[#064E3B] font-semibold">
                                {order.courierName ? `${order.courierName} · ` : ''}
                                {order.trackingNumber}
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 font-semibold tabular-nums">
                            {formatINR(order.grandTotal)}
                          </td>
                          <td className="py-3.5 px-4">
                            <select
                              aria-label={`Quick status update for ${order.id}`}
                              value={order.fulfillmentStatus}
                              onChange={(e) => {
                                onUpdateOrder(order.id, {
                                  fulfillmentStatus: e.target.value as FulfillmentStatus,
                                });
                                showToast(`Order #${order.id} updated to ${e.target.value}.`);
                              }}
                              className="min-h-[34px] px-2 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold"
                            >
                              {FULFILLMENT_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setSelectedOrderId(order.id)}
                                className="min-h-[34px] px-2.5 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:bg-[#D8C3A5]"
                              >
                                <Eye className="w-3.5 h-3.5" strokeWidth={1.6} />
                                <span>Details</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onViewInvoice(order)}
                                className="min-h-[34px] px-2.5 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:bg-[#171717] hover:border-[#171717]"
                              >
                                <FileText className="w-3.5 h-3.5" strokeWidth={1.6} />
                                <span>Receipt</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {orders.length === 0 && (
                        <tr>
                          <td colSpan={6} className="py-12 px-4 text-center text-xs text-[#171717]">
                            No orders placed yet. Live customer orders will appear here
                            automatically.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ================================================================
           * MODULE B — PRODUCT MANAGEMENT (FULL LIVE CRUD)
           * ============================================================== */}
          {activeSection === 'products' && (
            <section className="bg-[#FFFFFF] border border-[#171717]">
              <div className="p-5 sm:p-6 bg-[#D8C3A5] border-b border-[#171717] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                    PRODUCT CATALOG MANAGER
                  </p>
                  <h2 className="mt-0.5 font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
                    All GLORYA Products ({candles.length})
                  </h2>
                  <p className="mt-1 text-xs text-[#171717]">
                    Add, edit, toggle stock, or remove products — updates appear immediately on the
                    live storefront, product detail pages, and cart.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {confirmRestoreCatalog ? (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onRestoreDefaultCatalog();
                          setConfirmRestoreCatalog(false);
                          setConfirmDeleteId(null);
                          setProductCollectionFilter('All');
                          setProductSearch('');
                          showToast('Restored all 10 default GLORYA products.');
                        }}
                        className="min-h-[42px] px-3.5 bg-[#171717] border border-[#171717] text-[#FFFFFF] text-xs font-semibold tracking-[0.08em] uppercase cursor-pointer"
                      >
                        Confirm Restore
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmRestoreCatalog(false)}
                        className="min-h-[42px] px-3.5 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.08em] uppercase cursor-pointer hover:bg-[#D8C3A5]"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmRestoreCatalog(true)}
                      className="min-h-[46px] px-4 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.08em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.7} />
                      <span>Restore Default 10 Products</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={openAddProductModal}
                    className="min-h-[46px] px-5 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors shrink-0"
                  >
                    <Plus className="w-4 h-4" strokeWidth={1.8} />
                    <span>Add New Product</span>
                  </button>
                </div>
              </div>

              {/* Search & Collection Filter Bar */}
              <div className="p-4 sm:p-5 border-b border-[#171717] flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search
                    className="w-4 h-4 text-[#171717] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.6}
                  />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search by product name, SKU number, or scent..."
                    className="w-full min-h-[42px] pl-10 pr-8 text-xs bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                  />
                  {productSearch && (
                    <button
                      type="button"
                      onClick={() => setProductSearch('')}
                      aria-label="Clear product search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {productCollections.map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setProductCollectionFilter(col)}
                      className={`min-h-[36px] px-3 text-[11px] font-semibold border cursor-pointer transition-colors ${
                        productCollectionFilter === col
                          ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#D8C3A5]'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>

              {/* Products Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[960px]">
                  <thead>
                    <tr className="bg-[#FFFFFF] border-b border-[#171717] text-[11px] font-semibold tracking-[0.1em] uppercase">
                      <th className="py-3.5 px-4">Product</th>
                      <th className="py-3.5 px-4">SKU / No.</th>
                      <th className="py-3.5 px-4">Collection</th>
                      <th className="py-3.5 px-4">Compare-At MRP</th>
                      <th className="py-3.5 px-4">Selling Price</th>
                      <th className="py-3.5 px-4">Stock Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#171717] text-xs">
                    {filteredProducts.map((candle) => {
                      const discountPct =
                        candle.originalPrice && candle.originalPrice > candle.price
                          ? Math.round(
                              ((candle.originalPrice - candle.price) / candle.originalPrice) * 100
                            )
                          : 0;
                      const isFeatured = siteContent.featuredProductIds.includes(candle.id);
                      const isConfirmingDelete = confirmDeleteId === candle.id;

                      return (
                        <tr key={candle.id} className="hover:bg-[#D8C3A5]/20">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3.5">
                              <div className="w-12 h-14 shrink-0 bg-[#D8C3A5] border border-[#171717] overflow-hidden flex items-center justify-center">
                                {candle.image ? (
                                  <img
                                    src={candle.image}
                                    alt={candle.name}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-contain"
                                  />
                                ) : (
                                  <span className="font-serif text-[9px] font-semibold tracking-[0.1em] text-[#171717]">
                                    GLORYA
                                  </span>
                                )}
                              </div>
                              <div className="min-w-0 max-w-[260px]">
                                <p className="font-serif font-semibold text-base leading-snug text-[#171717]">
                                  {candle.name}
                                </p>
                                <p className="text-[11px] text-[#171717]/80 truncate">
                                  {candle.scentSummary}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-[#064E3B] tabular-nums">
                            #{candle.number}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-semibold text-[#171717]">
                              {candle.collection}
                            </span>
                            {candle.secondaryCollections &&
                              candle.secondaryCollections.length > 0 && (
                                <span className="block text-[10px] text-[#171717]/75 mt-0.5">
                                  + {candle.secondaryCollections.join(', ')}
                                </span>
                              )}
                          </td>
                          <td className="py-3.5 px-4 tabular-nums">
                            {candle.originalPrice && candle.originalPrice > candle.price ? (
                              <span className="line-through text-[#171717]/65">
                                {formatINR(candle.originalPrice)}
                              </span>
                            ) : (
                              <span className="text-[#171717]/40">—</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 tabular-nums">
                            <span className="font-semibold text-[#171717]">
                              {formatINR(candle.price)}
                            </span>
                            {discountPct > 0 && (
                              <span className="ml-2 px-1.5 py-0.5 bg-[#064E3B] text-[#FFFFFF] text-[10px] font-semibold">
                                {discountPct}% OFF
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateProductOverride(candle.id, {
                                  available: !candle.available,
                                });
                                showToast(
                                  `"${candle.name}" marked ${
                                    !candle.available ? 'In Stock' : 'Out of Stock'
                                  }.`
                                );
                              }}
                              className={`min-h-[34px] px-3 border text-[11px] font-semibold cursor-pointer transition-colors ${
                                candle.available
                                  ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                                  : 'bg-[#171717] border-[#171717] text-[#FFFFFF]'
                              }`}
                            >
                              {candle.available ? 'In Stock' : 'Out of Stock'}
                            </button>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            {isConfirmingDelete ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onDeleteProduct(candle.id);
                                    setConfirmDeleteId(null);
                                    showToast(`"${candle.name}" removed from catalog.`);
                                  }}
                                  className="min-h-[34px] px-2.5 bg-[#171717] border border-[#171717] text-[#FFFFFF] text-[11px] font-semibold cursor-pointer"
                                >
                                  Confirm Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="min-h-[34px] px-2.5 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  title={
                                    isFeatured
                                      ? 'Featured on homepage'
                                      : 'Mark as homepage featured'
                                  }
                                  onClick={() => {
                                    const res = onToggleFeaturedProduct(candle.id);
                                    if (res.message) showToast(res.message);
                                  }}
                                  className={`min-h-[34px] w-9 border inline-flex items-center justify-center cursor-pointer transition-colors ${
                                    isFeatured
                                      ? 'bg-[#D8C3A5] border-[#171717] text-[#064E3B]'
                                      : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#D8C3A5]'
                                  }`}
                                  aria-label={`Toggle featured for ${candle.name}`}
                                >
                                  <Star
                                    className="w-3.5 h-3.5"
                                    fill={isFeatured ? 'currentColor' : 'none'}
                                    strokeWidth={1.6}
                                  />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => openEditProductModal(candle)}
                                  className="min-h-[34px] px-3 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors"
                                >
                                  <Edit3 className="w-3.5 h-3.5" strokeWidth={1.6} />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(candle.id)}
                                  aria-label={`Remove ${candle.name}`}
                                  className="min-h-[34px] px-3 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                                  <span>Remove</span>
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    {filteredProducts.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-10 text-center text-xs text-[#171717]">
                          No products match your search criteria.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* ================================================================
           * MODULE C — ORDER MANAGEMENT & LIVE TRACKING
           * ============================================================== */}
          {activeSection === 'orders' && (
            <section className="bg-[#FFFFFF] border border-[#171717]">
              <div className="p-5 sm:p-6 bg-[#D8C3A5] border-b border-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                    ORDER MANAGEMENT &amp; LIVE TRACKING
                  </p>
                  <h2 className="mt-0.5 font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
                    Customer Orders ({orders.length})
                  </h2>
                  <p className="mt-1 text-xs text-[#171717]">
                    Status updates, courier names, and tracking numbers sync immediately to customer{' '}
                    <strong>Track My Order</strong> and <strong>My Account</strong> views.
                  </p>
                </div>

                {confirmResetOrders ? (
                  <div className="inline-flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onResetOrders();
                        setSelectedOrderId(null);
                        setConfirmResetOrders(false);
                        showToast('All test orders cleared. Store order ledger is now clean.');
                      }}
                      className="min-h-[42px] px-3.5 bg-[#171717] border border-[#171717] text-[#FFFFFF] text-xs font-semibold tracking-[0.08em] uppercase cursor-pointer"
                    >
                      Confirm Clear Orders
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmResetOrders(false)}
                      className="min-h-[42px] px-3.5 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.08em] uppercase cursor-pointer hover:bg-[#D8C3A5]"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={orders.length === 0}
                    onClick={() => setConfirmResetOrders(true)}
                    className="min-h-[42px] px-4 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.08em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] disabled:opacity-45 disabled:cursor-not-allowed transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" strokeWidth={1.7} />
                    <span>Reset Test Orders</span>
                  </button>
                )}
              </div>

              {/* Filter & Search Bar */}
              <div className="p-4 sm:p-5 border-b border-[#171717] space-y-3">
                <div className="relative max-w-md">
                  <Search
                    className="w-4 h-4 text-[#171717] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.6}
                  />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search Order ID (#GLR-XXXX), customer name, phone, PIN..."
                    className="w-full min-h-[42px] pl-10 pr-8 text-xs bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                  />
                  {orderSearch && (
                    <button
                      type="button"
                      onClick={() => setOrderSearch('')}
                      aria-label="Clear order search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(['All', ...FULFILLMENT_STATUSES] as (FulfillmentStatus | 'All')[]).map(
                    (status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setOrderStatusFilter(status)}
                        className={`min-h-[36px] px-3 text-[11px] font-semibold border cursor-pointer transition-colors tabular-nums ${
                          orderStatusFilter === status
                            ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#D8C3A5]'
                        }`}
                      >
                        {status} ({orderStatusCounts[status] ?? 0})
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Orders Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[980px]">
                  <thead>
                    <tr className="bg-[#FFFFFF] border-b border-[#171717] text-[11px] font-semibold tracking-[0.1em] uppercase">
                      <th className="py-3.5 px-4">Order / Date</th>
                      <th className="py-3.5 px-4">Customer &amp; Contact</th>
                      <th className="py-3.5 px-4">Items &amp; Gift Note</th>
                      <th className="py-3.5 px-4">Total (₹)</th>
                      <th className="py-3.5 px-4">Payment</th>
                      <th className="py-3.5 px-4">Status &amp; Tracking</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#171717] text-xs">
                    {filteredOrders.map((order) => {
                      const { discountSavings } = calculateOrderSavings(order);
                      return (
                        <tr key={order.id} className="hover:bg-[#D8C3A5]/25">
                          <td className="py-4 px-4 align-top">
                            <p className="font-semibold text-[#064E3B] tabular-nums">#{order.id}</p>
                            <p className="mt-0.5 text-[11px]">{formatOrderDate(order.createdAt)}</p>
                            <p className="text-[10px] text-[#171717]/70 tabular-nums">
                              {order.invoiceNumber}
                            </p>
                          </td>
                          <td className="py-4 px-4 align-top">
                            <p className="font-semibold">{order.shipping.fullName}</p>
                            <p className="text-[11px] tabular-nums">+91 {order.shipping.mobile}</p>
                            <p className="text-[11px]">
                              {order.shipping.city}, {order.shipping.state} ·{' '}
                              {order.shipping.pinCode}
                            </p>
                          </td>
                          <td className="py-4 px-4 align-top max-w-[260px]">
                            <ul className="space-y-0.5">
                              {order.items.map((item, idx) => (
                                <li key={`${order.id}-${item.candleId}-${idx}`}>
                                  <span className="font-semibold tabular-nums">
                                    {item.quantity}×
                                  </span>{' '}
                                  {item.name}
                                </li>
                              ))}
                            </ul>
                            {order.giftNote && (
                              <p className="mt-1.5 text-[11px] italic text-[#064E3B] line-clamp-2">
                                Gift Note: &ldquo;{order.giftNote}&rdquo;
                              </p>
                            )}
                          </td>
                          <td className="py-4 px-4 align-top tabular-nums">
                            <p className="font-semibold">{formatINR(order.grandTotal)}</p>
                            {discountSavings > 0 && (
                              <p className="text-[10px] font-semibold text-[#064E3B]">
                                Saved {formatINR(discountSavings)}
                              </p>
                            )}
                          </td>
                          <td className="py-4 px-4 align-top">
                            <p className="text-[11px] font-semibold mb-1">{order.paymentMethod}</p>
                            <select
                              aria-label={`Payment status for ${order.id}`}
                              value={order.paymentStatus}
                              onChange={(e) => {
                                onUpdateOrder(order.id, {
                                  paymentStatus: e.target.value as PaymentStatus,
                                });
                                showToast(
                                  `Payment status for #${order.id} set to ${e.target.value}.`
                                );
                              }}
                              className="min-h-[34px] px-2 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold"
                            >
                              <option value="Paid">Paid</option>
                              <option value="Pending">Pending</option>
                              <option value="Failed">Failed</option>
                              <option value="COD Pending">COD Pending</option>
                              <option value="Refunded">Refunded</option>
                            </select>
                            {order.razorpayPaymentId && (
                              <p className="mt-1 text-[10px] text-[#064E3B] tabular-nums truncate max-w-[140px]" title={order.razorpayPaymentId}>
                                {order.razorpayPaymentId}
                              </p>
                            )}
                          </td>
                          <td className="py-4 px-4 align-top space-y-1.5">
                            <select
                              aria-label={`Fulfillment status for ${order.id}`}
                              value={order.fulfillmentStatus}
                              onChange={(e) => {
                                onUpdateOrder(order.id, {
                                  fulfillmentStatus: e.target.value as FulfillmentStatus,
                                });
                                showToast(`Order #${order.id} updated to ${e.target.value}.`);
                              }}
                              className="min-h-[34px] px-2 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold"
                            >
                              {FULFILLMENT_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                            {(order.courierName || order.trackingNumber) && (
                              <p className="text-[11px] text-[#064E3B] font-semibold flex items-center gap-1">
                                <Truck className="w-3 h-3 shrink-0" strokeWidth={1.7} />
                                <span className="truncate max-w-[160px]">
                                  {order.courierName ? `${order.courierName} · ` : ''}
                                  {order.trackingNumber}
                                </span>
                              </p>
                            )}
                          </td>
                          <td className="py-4 px-4 align-top text-right">
                            <div className="inline-flex flex-col sm:flex-row items-end sm:items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setSelectedOrderId(order.id)}
                                className="min-h-[34px] px-3 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#D8C3A5]"
                              >
                                <Eye className="w-3.5 h-3.5" strokeWidth={1.6} />
                                <span>Manage</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onViewInvoice(order)}
                                className="min-h-[34px] px-3 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#171717] hover:border-[#171717]"
                              >
                                <FileText className="w-3.5 h-3.5" strokeWidth={1.6} />
                                <span>Receipt</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredOrders.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-12 px-4 text-center text-xs text-[#171717]">
                          {orders.length === 0
                            ? 'No orders placed yet. Live customer orders will appear here automatically.'
                            : 'No orders match the selected status or search query.'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* ================================================================
           * PAYMENT SETTINGS (RAZORPAY MASKED STATUS & CHECKOUT TOGGLES)
           * ============================================================== */}
          {activeSection === 'payments' && (
            <section className="space-y-6">
              <div className="bg-[#FFFFFF] border border-[#171717]">
                <div className="p-5 sm:p-6 bg-[#D8C3A5] border-b border-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                      PAYMENT GATEWAY SECURITY
                    </p>
                    <h2 className="mt-0.5 font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
                      Razorpay &amp; Checkout Payment Settings
                    </h2>
                    <p className="mt-1 text-xs text-[#171717]">
                      Razorpay secrets remain isolated in server-side environment variables and are
                      never exposed in the browser DOM.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void refreshGatewayStatus()}
                    disabled={loadingGateway}
                    className="min-h-[42px] px-4 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold tracking-[0.08em] uppercase inline-flex items-center gap-2 cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors shrink-0"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${loadingGateway ? 'animate-spin' : ''}`}
                      strokeWidth={1.7}
                    />
                    <span>Refresh Status</span>
                  </button>
                </div>

                {/* Masked Razorpay Connection Status */}
                <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-[#171717]">
                  <div className="p-4 bg-[#FFFFFF] border border-[#171717]">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                      Gateway Connection
                    </p>
                    <p className="mt-2 font-serif font-semibold text-2xl text-[#171717] flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-[#064E3B] shrink-0" strokeWidth={1.7} />
                      <span>
                        {razorpayStatus?.configured
                          ? razorpayStatus.mode === 'live'
                            ? 'Connected · Live Mode'
                            : 'Connected · Test Mode'
                          : 'Not Configured'}
                      </span>
                    </p>
                    <p className="mt-1.5 text-xs text-[#171717] tabular-nums">
                      Key ID:{' '}
                      <strong>{razorpayStatus?.maskedKeyId ?? 'Not set in .env'}</strong>
                    </p>
                  </div>

                  <div className="p-4 bg-[#FFFFFF] border border-[#171717]">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                      HMAC-SHA256 Secret Isolation
                    </p>
                    <p className="mt-2 font-serif font-semibold text-2xl text-[#171717]">
                      {razorpayStatus?.configured ? 'Protected on Server' : 'Awaiting Key Secret'}
                    </p>
                    <p className="mt-1.5 text-xs text-[#171717]">
                      <code>RAZORPAY_KEY_SECRET</code> is verified strictly server-side using
                      constant-time comparison.
                    </p>
                  </div>

                  <div className="p-4 bg-[#FFFFFF] border border-[#171717]">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                      Webhook Backup
                    </p>
                    <p className="mt-2 font-serif font-semibold text-2xl text-[#171717]">
                      {razorpayStatus?.webhookConfigured ? 'Active & Verified' : 'Secret Pending'}
                    </p>
                    <p className="mt-1.5 text-xs text-[#171717] break-all">
                      Webhook URL: <code>https://www.gloryacandles.com/api/razorpay/webhook</code>
                    </p>
                  </div>
                </div>

                {/* Unconfigured Setup Guide */}
                {razorpayStatus && (!razorpayStatus.configured || !razorpayStatus.webhookConfigured) && (
                  <div className="p-5 sm:p-6 bg-[#D8C3A5]/60 border-b border-[#171717] text-xs space-y-2">
                    <p className="font-semibold text-[#064E3B] uppercase tracking-[0.1em]">
                      Environment Variables Required for Full Live / Test Operation
                    </p>
                    <p className="leading-relaxed text-[#171717]">
                      Configure the following server-side variables in your deployment secrets or{' '}
                      <code>.env</code> file (never expose secrets with a <code>VITE_</code>{' '}
                      prefix):
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-[#171717] font-medium">
                      <li>
                        <code>RAZORPAY_KEY_ID</code> — Your Razorpay public key (
                        <code>rzp_test_...</code> for Test Mode or <code>rzp_live_...</code> for
                        Live Mode)
                      </li>
                      <li>
                        <code>RAZORPAY_KEY_SECRET</code> — Your Razorpay private secret for
                        server-side Orders API &amp; HMAC-SHA256 signature verification
                      </li>
                      <li>
                        <code>RAZORPAY_WEBHOOK_SECRET</code> — Webhook secret for idempotent{' '}
                        <code>payment.captured</code> &amp; <code>payment.failed</code> events
                      </li>
                    </ul>
                  </div>
                )}

                {/* Live Checkout Payment Method Toggles */}
                <div className="p-5 sm:p-6 space-y-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                      CHECKOUT PAYMENT OPTIONS
                    </p>
                    <h3 className="mt-0.5 font-serif font-semibold text-2xl text-[#171717]">
                      Toggle Storefront Payment Methods
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border border-[#171717] bg-[#FFFFFF] flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-sm text-[#171717]">
                          Online Payment (Razorpay)
                        </p>
                        <p className="mt-0.5 text-xs text-[#171717]">
                          UPI, Credit/Debit Cards, NetBanking &amp; Wallets with free shipping.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (siteContent.onlinePaymentEnabled && !siteContent.codPaymentEnabled) {
                            showToast('At least one checkout payment method must remain enabled.');
                            return;
                          }
                          const next = !siteContent.onlinePaymentEnabled;
                          onUpdateSiteContent({ onlinePaymentEnabled: next });
                          showToast(
                            next
                              ? 'Online Payment (Razorpay) enabled on Checkout.'
                              : 'Online Payment (Razorpay) hidden on Checkout.'
                          );
                        }}
                        className={`min-h-[38px] px-4 border text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer shrink-0 transition-colors ${
                          siteContent.onlinePaymentEnabled
                            ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] border-[#171717] text-[#171717]'
                        }`}
                      >
                        {siteContent.onlinePaymentEnabled ? 'Enabled' : 'Disabled'}
                      </button>
                    </div>

                    <div className="p-4 border border-[#171717] bg-[#FFFFFF] flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-sm text-[#171717]">
                          Cash on Delivery (COD)
                        </p>
                        <p className="mt-0.5 text-xs text-[#171717]">
                          Doorstep cash payment ({formatINR(STANDARD_SHIPPING_FEE_INR)} fee below{' '}
                          {formatINR(FREE_SHIPPING_THRESHOLD_INR)}).
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (siteContent.codPaymentEnabled && !siteContent.onlinePaymentEnabled) {
                            showToast('At least one checkout payment method must remain enabled.');
                            return;
                          }
                          const next = !siteContent.codPaymentEnabled;
                          onUpdateSiteContent({ codPaymentEnabled: next });
                          showToast(
                            next
                              ? 'Cash on Delivery (COD) enabled on Checkout.'
                              : 'Cash on Delivery (COD) disabled on Checkout.'
                          );
                        }}
                        className={`min-h-[38px] px-4 border text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer shrink-0 transition-colors ${
                          siteContent.codPaymentEnabled
                            ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] border-[#171717] text-[#171717]'
                        }`}
                      >
                        {siteContent.codPaymentEnabled ? 'Enabled' : 'Disabled'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ================================================================
           * CMS, INBOX & CLIENTS (PRESERVED STUDIO OPERATIONS)
           * ============================================================== */}
          {activeSection === 'cms' && (
            <div className="space-y-6">
              {/* Contact Inquiries & Newsletter Subscribers */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-8 bg-[#FFFFFF] border border-[#171717]">
                  <div className="p-5 bg-[#D8C3A5] border-b border-[#171717]">
                    <h2 className="font-serif font-semibold text-2xl text-[#171717]">
                      Contact Form Inquiries ({inquiries.length})
                    </h2>
                  </div>
                  {inquiries.length === 0 ? (
                    <div className="p-6 text-xs text-[#171717]">
                      No inquiries submitted yet. Messages sent via /contact appear here.
                    </div>
                  ) : (
                    <div className="divide-y divide-[#171717]">
                      {inquiries.map((inq) => (
                        <div key={inq.id} className="p-5 space-y-2 text-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="font-semibold text-[#064E3B] tabular-nums">
                                {inq.id}
                              </span>{' '}
                              · <strong>{inq.fullName}</strong> ({inq.email})
                            </div>
                            <select
                              aria-label={`Status for inquiry ${inq.id}`}
                              value={inq.status}
                              onChange={(e) =>
                                onUpdateInquiryStatus(
                                  inq.id,
                                  e.target.value as ContactInquiry['status']
                                )
                              }
                              className="min-h-[34px] px-2 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold"
                            >
                              <option value="New">New</option>
                              <option value="Reviewed">Reviewed</option>
                              <option value="Resolved">Resolved</option>
                            </select>
                          </div>
                          <p className="font-semibold text-[#171717]">{inq.subject}</p>
                          <p className="leading-relaxed text-[#171717]">{inq.message}</p>
                          <p className="text-[11px] text-[#064E3B]">
                            Received {formatOrderDate(inq.createdAt)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="xl:col-span-4 space-y-6">
                  <div className="bg-[#FFFFFF] border border-[#171717]">
                    <div className="p-5 bg-[#D8C3A5] border-b border-[#171717]">
                      <h2 className="font-serif font-semibold text-2xl text-[#171717]">
                        Subscribers ({subscribers.length})
                      </h2>
                    </div>
                    {subscribers.length === 0 ? (
                      <div className="p-5 text-xs text-[#171717]">
                        No newsletter signups recorded yet.
                      </div>
                    ) : (
                      <ul className="divide-y divide-[#171717] text-xs">
                        {subscribers.map((sub) => (
                          <li key={sub.id} className="p-4 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-semibold truncate">{sub.email}</p>
                              <p className="text-[10px] text-[#064E3B] uppercase">{sub.source}</p>
                            </div>
                            <span className="text-[11px] shrink-0">
                              {formatOrderDate(sub.createdAt)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="bg-[#FFFFFF] border border-[#171717]">
                    <div className="p-5 bg-[#D8C3A5] border-b border-[#171717]">
                      <h2 className="font-serif font-semibold text-2xl text-[#171717]">
                        Registered Clients ({customers.length})
                      </h2>
                    </div>
                    {customers.length === 0 ? (
                      <div className="p-5 text-xs text-[#171717]">
                        No registered customer accounts yet.
                      </div>
                    ) : (
                      <ul className="divide-y divide-[#171717] text-xs">
                        {customers.map((client) => (
                          <li
                            key={client.id}
                            className="p-4 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <p className="font-semibold truncate">{client.fullName}</p>
                              <p className="text-[11px] truncate">{client.email}</p>
                            </div>
                            <span className="text-[11px] font-semibold text-[#064E3B] tabular-nums shrink-0">
                              {
                                orders.filter(
                                  (o) =>
                                    o.customerEmail.toLowerCase() === client.email.toLowerCase()
                                ).length
                              }{' '}
                              orders
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>

              {/* Site Content CMS Editor */}
              <section className="bg-[#FFFFFF] border border-[#171717] p-5 sm:p-7">
                <div className="pb-4 border-b border-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                      STOREFRONT CMS
                    </p>
                    <h2 className="mt-0.5 font-serif font-semibold text-2xl text-[#171717]">
                      Brand Story &amp; Studio Contact Details
                    </h2>
                  </div>
                  {cmsSaved && (
                    <span className="px-3.5 py-2 bg-[#064E3B] text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4" strokeWidth={1.8} />
                      <span>Saved to Storefront</span>
                    </span>
                  )}
                </div>

                <form onSubmit={handleSaveCms} className="mt-5 space-y-5">
                  <div>
                    <label
                      htmlFor="cms-featured-col"
                      className="block text-xs font-semibold text-[#171717] mb-1.5"
                    >
                      Featured Collection
                    </label>
                    <select
                      id="cms-featured-col"
                      value={cmsDraft.featuredCollectionSlug}
                      onChange={(e) =>
                        setCmsDraft((prev) => ({
                          ...prev,
                          featuredCollectionSlug: e.target.value as CollectionSlug,
                        }))
                      }
                      className="w-full sm:w-80 min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold"
                    >
                      {CORE_COLLECTIONS.map((slug) => (
                        <option key={slug} value={slug}>
                          {COLLECTION_META_MAP[slug].title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cms-story-sub"
                        className="block text-xs font-semibold text-[#171717] mb-1.5"
                      >
                        Our Story — Hero Introduction
                      </label>
                      <textarea
                        id="cms-story-sub"
                        rows={3}
                        value={cmsDraft.ourStoryHeroSubtitle}
                        onChange={(e) =>
                          setCmsDraft((prev) => ({
                            ...prev,
                            ourStoryHeroSubtitle: e.target.value,
                          }))
                        }
                        className="w-full p-3 bg-[#FFFFFF] border border-[#171717] text-xs leading-relaxed"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cms-about"
                        className="block text-xs font-semibold text-[#171717] mb-1.5"
                      >
                        About Us — Brand Summary
                      </label>
                      <textarea
                        id="cms-about"
                        rows={3}
                        value={cmsDraft.aboutUsSummary}
                        onChange={(e) =>
                          setCmsDraft((prev) => ({ ...prev, aboutUsSummary: e.target.value }))
                        }
                        className="w-full p-3 bg-[#FFFFFF] border border-[#171717] text-xs leading-relaxed"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cms-email" className="block text-xs font-semibold mb-1.5">
                        Official Business Email
                      </label>
                      <input
                        id="cms-email"
                        type="email"
                        value={cmsDraft.contactEmail}
                        onChange={(e) =>
                          setCmsDraft((prev) => ({ ...prev, contactEmail: e.target.value }))
                        }
                        className="w-full min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs"
                      />
                    </div>
                    <div>
                      <label htmlFor="cms-phone" className="block text-xs font-semibold mb-1.5">
                        Studio Phone / WhatsApp
                      </label>
                      <input
                        id="cms-phone"
                        type="text"
                        value={cmsDraft.contactPhone}
                        onChange={(e) =>
                          setCmsDraft((prev) => ({ ...prev, contactPhone: e.target.value }))
                        }
                        className="w-full min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs"
                      />
                    </div>
                    <div>
                      <label htmlFor="cms-address" className="block text-xs font-semibold mb-1.5">
                        Studio Address
                      </label>
                      <input
                        id="cms-address"
                        type="text"
                        value={cmsDraft.contactAddress}
                        onChange={(e) =>
                          setCmsDraft((prev) => ({ ...prev, contactAddress: e.target.value }))
                        }
                        className="w-full min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs"
                      />
                    </div>
                    <div>
                      <label htmlFor="cms-hours" className="block text-xs font-semibold mb-1.5">
                        Atelier Hours
                      </label>
                      <input
                        id="cms-hours"
                        type="text"
                        value={cmsDraft.contactHours}
                        onChange={(e) =>
                          setCmsDraft((prev) => ({ ...prev, contactHours: e.target.value }))
                        }
                        className="w-full min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#D8C3A5]">
                    <p className="text-[11px] text-[#171717]">
                      Free Shipping Threshold: {formatINR(FREE_SHIPPING_THRESHOLD_INR)} · Standard
                      COD Courier: {formatINR(STANDARD_SHIPPING_FEE_INR)} · 18% GST Inclusive
                    </p>
                    <button
                      type="submit"
                      className="min-h-[44px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#171717]"
                    >
                      Save Storefront Content
                    </button>
                  </div>
                </form>
              </section>
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Product Modal */}
      {productModalOpen && (
        <AdminProductModal
          existingCandle={editingCandle}
          nextProductNumber={nextProductNumber}
          onSave={handleSaveProductFromModal}
          onClose={() => {
            setProductModalOpen(false);
            setEditingCandle(null);
          }}
        />
      )}

      {/* Order Detail & Live Tracking Slide-Over Drawer */}
      <AdminOrderDrawer
        order={selectedOrder}
        candles={candles}
        onClose={() => setSelectedOrderId(null)}
        onUpdateOrder={(orderId, patch) => {
          onUpdateOrder(orderId, patch);
          if (patch.fulfillmentStatus) {
            showToast(`Order #${orderId} updated to ${patch.fulfillmentStatus}.`);
          } else if (patch.courierName !== undefined || patch.trackingNumber !== undefined) {
            showToast(`Tracking details saved for #${orderId}.`);
          }
        }}
        onViewInvoice={onViewInvoice}
      />
    </div>
  );
}
