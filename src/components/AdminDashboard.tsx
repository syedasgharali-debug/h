import { useMemo, useState } from 'react';
import { Check, FileText, Lock, LogOut, Search, Star, X } from 'lucide-react';
import { CandleCollection, formatINR } from '../data/candles';
import {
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

interface AdminDashboardProps {
  isAuthenticated: boolean;
  orders: Order[];
  customers: CustomerAccount[];
  candles: ManagedCandle[];
  siteContent: SiteContentConfig;
  inquiries: ContactInquiry[];
  subscribers: NewsletterSubscriber[];
  onLogin: (email: string, password: string) => boolean;
  onLogout: () => void;
  onUpdateFulfillment: (orderId: string, status: FulfillmentStatus) => void;
  onUpdatePayment: (orderId: string, status: PaymentStatus) => void;
  onUpdateProductOverride: (candleId: string, patch: Partial<ProductOverride>) => void;
  onToggleFeaturedProduct: (candleId: string) => { ok: boolean; message?: string };
  onUpdateSiteContent: (patch: Partial<SiteContentConfig>) => void;
  onUpdateInquiryStatus: (inquiryId: string, status: ContactInquiry['status']) => void;
  onViewInvoice: (order: Order) => void;
  onReturnToStorefront: () => void;
}

type AdminTab = 'orders' | 'products' | 'cms' | 'inbox' | 'clients';

const EDITABLE_COLLECTIONS: CandleCollection[] = [
  'Festive Collection',
  'Festive Gift Collection',
  'Sculptural Collection',
  'Premium Gift Collection',
  'Botanical',
  'Woody & Amber',
  'Floral & Citrus',
];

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
  onUpdateFulfillment,
  onUpdatePayment,
  onUpdateProductOverride,
  onToggleFeaturedProduct,
  onUpdateSiteContent,
  onUpdateInquiryStatus,
  onViewInvoice,
  onReturnToStorefront,
}: AdminDashboardProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [adminTab, setAdminTab] = useState<AdminTab>('orders');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<FulfillmentStatus | 'All'>('All');
  const [featureNotice, setFeatureNotice] = useState('');
  const [cmsSaved, setCmsSaved] = useState(false);

  const [cmsDraft, setCmsDraft] = useState<SiteContentConfig>(siteContent);

  const kpis = useMemo(() => {
    const activeOrders = orders.filter((o) => o.fulfillmentStatus !== 'Cancelled');
    const totalRevenue = activeOrders.reduce((sum, o) => sum + o.grandTotal, 0);
    const phonePePaidCount = orders.filter(
      (o) => o.paymentMethod === 'PhonePe' && o.paymentStatus === 'Paid'
    ).length;
    const codOrdersCount = orders.filter((o) => o.paymentMethod === 'COD').length;
    const pendingShipments = orders.filter(
      (o) => o.fulfillmentStatus === 'Placed' || o.fulfillmentStatus === 'Packed'
    ).length;
    const newInquiries = inquiries.filter((i) => i.status === 'New').length;

    return {
      totalRevenue,
      totalOrders: orders.length,
      phonePePaidCount,
      codOrdersCount,
      pendingShipments,
      newInquiries,
    };
  }, [orders, inquiries]);

  const filteredOrders = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus =
        statusFilter === 'All' || order.fulfillmentStatus === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        order.id.toLowerCase().includes(q) ||
        order.invoiceNumber.toLowerCase().includes(q) ||
        order.shipping.fullName.toLowerCase().includes(q) ||
        order.shipping.email.toLowerCase().includes(q) ||
        order.shipping.city.toLowerCase().includes(q) ||
        order.shipping.pinCode.includes(q)
      );
    });
  }, [orders, searchTerm, statusFilter]);

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const success = onLogin(email.trim(), password);
    if (!success) {
      setLoginError('Access denied. Enter authorized GLORYA administrator credentials.');
      return;
    }
    setEmail('');
    setPassword('');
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

  // Strict Admin Login Screen (Shown on #admin when unauthenticated)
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
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B]">
              RESTRICTED ACCESS
            </p>
            <h1 className="mt-2 font-serif font-semibold text-3xl sm:text-4xl text-[#171717]">
              Atelier Admin Login
            </h1>
            <p className="mt-2 text-xs text-[#171717] leading-relaxed">
              Sign in with authorized administrator credentials to manage GLORYA India orders,
              homepage featured candles, site content, and client inquiries.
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
              <label htmlFor="admin-email" className="block text-xs font-semibold text-[#171717] mb-1.5">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo@gmail.com"
                className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold text-[#171717] mb-1.5">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.1em] cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
            >
              SIGN IN TO DASHBOARD
            </button>
          </form>
        </main>

        <footer className="text-center text-xs text-[#171717]">
          GLORYA Atelier India · Internal Operations Console
        </footer>
      </div>
    );
  }

  // Authenticated Dedicated Admin Dashboard Layout (Zero storefront header/footer/WhatsApp)
  return (
    <div className="min-h-screen bg-[#D8C3A5] text-[#171717] flex flex-col">
      <header className="sticky top-0 z-30 bg-[#171717] text-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <img
              src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
              alt="GLORYA Candle"
              referrerPolicy="no-referrer"
              className="h-10 sm:h-11 w-auto object-contain brightness-0 invert shrink-0 select-none"
            />
            <span className="hidden sm:inline text-xs font-semibold tracking-[0.12em] text-[#D8C3A5] border-l border-[#D8C3A5] pl-4 truncate">
              ADMINISTRATION · ORDERS, PRODUCTS &amp; CMS
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReturnToStorefront}
              className="hidden sm:inline-flex min-h-[44px] items-center px-3.5 bg-[#171717] border border-[#D8C3A5] text-[#D8C3A5] text-xs font-semibold tracking-[0.08em] hover:bg-[#FFFFFF] hover:text-[#171717] cursor-pointer transition-colors"
            >
              VIEW STORE
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 bg-[#064E3B] border border-[#D8C3A5] text-[#FFFFFF] text-xs font-semibold tracking-[0.1em] hover:bg-[#FFFFFF] hover:text-[#171717] cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <LogOut className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              <span>LOGOUT</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 space-y-8">
        <div className="pb-6 border-b border-[#171717] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#064E3B]">
              ATELIER OPERATIONS &amp; CONTENT MANAGEMENT
            </p>
            <h1 className="mt-1 font-serif font-semibold text-3xl sm:text-5xl text-[#171717]">
              GLORYA Control Console
            </h1>
          </div>
          <p className="text-xs text-[#171717]">
            Changes to featured products, prices, stock, and brand copy sync live with the storefront.
          </p>
        </div>

        {/* 4-Column KPI Summary */}
        <section aria-label="Key Performance Metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-[#FFFFFF] border border-[#171717] p-6">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
              TOTAL REVENUE (INR)
            </p>
            <p className="mt-3 font-serif font-semibold text-4xl text-[#171717] tabular-nums">
              {formatINR(kpis.totalRevenue)}
            </p>
            <p className="mt-2 text-xs text-[#171717]">Active orders · Incl. 18% GST</p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#171717] p-6">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
              ORDERS &amp; SHIPMENTS
            </p>
            <p className="mt-3 font-serif font-semibold text-4xl text-[#171717] tabular-nums">
              {kpis.totalOrders}
            </p>
            <p className="mt-2 text-xs text-[#171717] tabular-nums">
              {kpis.pendingShipments} pending dispatch · {kpis.phonePePaidCount} PhonePe Paid
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#171717] p-6">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
              HOMEPAGE FEATURED
            </p>
            <p className="mt-3 font-serif font-semibold text-4xl text-[#064E3B] tabular-nums">
              {siteContent.featuredProductIds.length} / 6
            </p>
            <p className="mt-2 text-xs text-[#171717]">
              Selected from {candles.length} total Shop creations
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#171717] p-6">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
              INBOX &amp; SUBSCRIBERS
            </p>
            <p className="mt-3 font-serif font-semibold text-4xl text-[#171717] tabular-nums">
              {inquiries.length} / {subscribers.length}
            </p>
            <p className="mt-2 text-xs text-[#171717] tabular-nums">
              {kpis.newInquiries} unread contact {kpis.newInquiries === 1 ? 'note' : 'notes'}
            </p>
          </div>
        </section>

        {/* Admin Workspace Tabs */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="flex flex-wrap gap-2 border-b border-[#171717] pb-4"
        >
          {(
            [
              { id: 'orders', label: `Orders (${orders.length})` },
              { id: 'products', label: `Products & Homepage (${candles.length})` },
              { id: 'cms', label: 'Site Content (CMS)' },
              { id: 'inbox', label: `Inquiries & Newsletter (${inquiries.length + subscribers.length})` },
              { id: 'clients', label: `Clients & Config (${customers.length})` },
            ] as { id: AdminTab; label: string }[]
          ).map((tab) => {
            const active = adminTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setAdminTab(tab.id);
                  setCmsDraft(siteContent);
                }}
                className={`min-h-[44px] px-4 border text-xs font-semibold tracking-[0.08em] uppercase cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: ORDERS & FULFILLMENT */}
        {adminTab === 'orders' && (
          <section aria-label="Orders Management" className="bg-[#FFFFFF] border border-[#171717]">
            <div className="p-4 sm:p-6 border-b border-[#171717] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="w-4 h-4 text-[#171717] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.6}
                />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search Order ID, Invoice, customer, city, PIN..."
                  className="w-full min-h-[44px] pl-10 pr-9 text-xs bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', ...FULFILLMENT_STATUSES] as (FulfillmentStatus | 'All')[]).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`min-h-[38px] px-3 text-[11px] font-semibold border cursor-pointer transition-colors ${
                      statusFilter === status
                        ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#D8C3A5]'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[920px]">
                <thead>
                  <tr className="bg-[#D8C3A5] border-b border-[#171717] text-[11px] font-semibold tracking-[0.1em] text-[#171717] uppercase">
                    <th className="py-3.5 px-4">Order / Date</th>
                    <th className="py-3.5 px-4">Customer &amp; City</th>
                    <th className="py-3.5 px-4">Items</th>
                    <th className="py-3.5 px-4">Total (INR)</th>
                    <th className="py-3.5 px-4">Payment</th>
                    <th className="py-3.5 px-4">Fulfillment</th>
                    <th className="py-3.5 px-4 text-right">GST Invoice</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171717] text-xs">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-[#D8C3A5]/30">
                      <td className="py-4 px-4 align-top">
                        <p className="font-semibold text-[#064E3B] tabular-nums">{order.id}</p>
                        <p className="mt-0.5 text-[11px]">{formatOrderDate(order.createdAt)}</p>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <p className="font-semibold">{order.shipping.fullName}</p>
                        <p className="text-[11px]">
                          {order.shipping.city}, {order.shipping.state} · {order.shipping.pinCode}
                        </p>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <ul className="space-y-0.5">
                          {order.items.map((item) => (
                            <li key={`${order.id}-${item.candleId}-${item.name}`}>
                              <span className="font-semibold tabular-nums">{item.quantity}×</span>{' '}
                              {item.name}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="py-4 px-4 align-top font-semibold tabular-nums">
                        {formatINR(order.grandTotal)}
                      </td>
                      <td className="py-4 px-4 align-top">
                        <p className="text-[11px] font-semibold mb-1">{order.paymentMethod}</p>
                        <select
                          aria-label={`Payment status for ${order.id}`}
                          value={order.paymentStatus}
                          onChange={(e) =>
                            onUpdatePayment(order.id, e.target.value as PaymentStatus)
                          }
                          className="min-h-[36px] px-2 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold"
                        >
                          <option value="Paid">Paid</option>
                          <option value="COD Pending">COD Pending</option>
                        </select>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <select
                          aria-label={`Fulfillment status for ${order.id}`}
                          value={order.fulfillmentStatus}
                          onChange={(e) =>
                            onUpdateFulfillment(order.id, e.target.value as FulfillmentStatus)
                          }
                          className="min-h-[36px] px-2 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold"
                        >
                          {FULFILLMENT_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-4 px-4 align-top text-right">
                        <button
                          type="button"
                          onClick={() => onViewInvoice(order)}
                          className="min-h-[36px] px-3 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF]"
                        >
                          <FileText className="w-3.5 h-3.5" strokeWidth={1.6} />
                          <span>Invoice</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 2: PRODUCTS & HOMEPAGE FEATURED SELECTION (4–6) */}
        {adminTab === 'products' && (
          <section aria-label="Product and Homepage Merchandising" className="bg-[#FFFFFF] border border-[#171717]">
            <div className="p-5 sm:p-6 bg-[#D8C3A5] border-b border-[#171717] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                  HOMEPAGE MERCHANDISING &amp; CATALOGUE CONTROL
                </p>
                <h2 className="mt-1 font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
                  Select 4–6 Homepage Featured Products &amp; Manage Pricing / Stock
                </h2>
                <p className="mt-1 text-xs text-[#171717]">
                  Currently featuring <strong>{siteContent.featuredProductIds.length}</strong>{' '}
                  products on the homepage without changing the complete 20-product /shop catalogue.
                </p>
              </div>
              {featureNotice && (
                <div className="px-4 py-2.5 bg-[#064E3B] text-[#FFFFFF] text-xs font-semibold">
                  {featureNotice}
                </div>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[980px]">
                <thead>
                  <tr className="bg-[#FFFFFF] border-b border-[#171717] text-[11px] font-semibold tracking-[0.1em] uppercase">
                    <th className="py-3.5 px-4">No.</th>
                    <th className="py-3.5 px-4">Product</th>
                    <th className="py-3.5 px-4">Collection</th>
                    <th className="py-3.5 px-4">Price (INR)</th>
                    <th className="py-3.5 px-4">Original Price (Optional)</th>
                    <th className="py-3.5 px-4">Availability</th>
                    <th className="py-3.5 px-4 text-right">Homepage Featured</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171717] text-xs">
                  {candles.map((candle) => {
                    const isFeatured = siteContent.featuredProductIds.includes(candle.id);
                    return (
                      <tr key={candle.id} className={isFeatured ? 'bg-[#D8C3A5]/30' : ''}>
                        <td className="py-3.5 px-4 font-semibold text-[#064E3B] tabular-nums">
                          {candle.number}
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-serif font-semibold text-lg leading-tight text-[#171717]">
                            {candle.name}
                          </p>
                          <p className="text-[11px] text-[#171717]">{candle.scentSummary}</p>
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            aria-label={`Collection for ${candle.name}`}
                            value={candle.collection}
                            onChange={(e) =>
                              onUpdateProductOverride(candle.id, {
                                collection: e.target.value as CandleCollection,
                              })
                            }
                            className="min-h-[36px] px-2 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold"
                          >
                            {EDITABLE_COLLECTIONS.map((col) => (
                              <option key={col} value={col}>
                                {col}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3.5 px-4">
                          <input
                            type="number"
                            min={100}
                            step={50}
                            aria-label={`Price for ${candle.name}`}
                            value={candle.price}
                            onChange={(e) => {
                              const nextVal = Number(e.target.value);
                              if (nextVal > 0) {
                                onUpdateProductOverride(candle.id, { price: nextVal });
                              }
                            }}
                            className="w-24 min-h-[36px] px-2 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold tabular-nums"
                          />
                        </td>
                        <td className="py-3.5 px-4">
                          <input
                            type="number"
                            min={0}
                            step={50}
                            placeholder="None"
                            aria-label={`Original MRP for ${candle.name}`}
                            value={candle.originalPrice ?? ''}
                            onChange={(e) => {
                              const raw = e.target.value;
                              onUpdateProductOverride(candle.id, {
                                originalPrice: raw ? Number(raw) : undefined,
                              });
                            }}
                            className="w-24 min-h-[36px] px-2 bg-[#FFFFFF] border border-[#171717] text-xs tabular-nums"
                          />
                        </td>
                        <td className="py-3.5 px-4">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateProductOverride(candle.id, { available: !candle.available })
                            }
                            className={`min-h-[36px] px-3 border text-[11px] font-semibold cursor-pointer ${
                              candle.available
                                ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                                : 'bg-[#171717] border-[#171717] text-[#FFFFFF]'
                            }`}
                          >
                            {candle.available ? 'In Stock' : 'Out of Stock'}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              const res = onToggleFeaturedProduct(candle.id);
                              setFeatureNotice(res.message ?? '');
                              window.setTimeout(() => setFeatureNotice(''), 2600);
                            }}
                            className={`min-h-[36px] px-3 border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                              isFeatured
                                ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                                : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#D8C3A5]'
                            }`}
                          >
                            <Star
                              className="w-3.5 h-3.5"
                              fill={isFeatured ? 'currentColor' : 'none'}
                              strokeWidth={1.6}
                            />
                            <span>{isFeatured ? 'Featured' : 'Feature'}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 3: SITE CONTENT (CMS) */}
        {adminTab === 'cms' && (
          <section aria-label="Brand Content Editor" className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-8">
            <div className="pb-5 border-b border-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                  LIVE STOREFRONT CMS
                </p>
                <h2 className="mt-1 font-serif font-semibold text-3xl text-[#171717]">
                  Homepage Spotlight, Our Story, About Us &amp; Contact Details
                </h2>
              </div>
              {cmsSaved && (
                <span className="px-4 py-2 bg-[#064E3B] text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4" strokeWidth={1.75} />
                  <span>Saved to Storefront</span>
                </span>
              )}
            </div>

            <form onSubmit={handleSaveCms} className="mt-6 space-y-6">
              <div>
                <label htmlFor="cms-featured-col" className="block text-xs font-semibold text-[#171717] mb-1.5">
                  Homepage Featured Collection (Section 4)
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
                  className="w-full sm:w-80 min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold"
                >
                  {CORE_COLLECTIONS.map((slug) => (
                    <option key={slug} value={slug}>
                      {COLLECTION_META_MAP[slug].title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cms-story-sub" className="block text-xs font-semibold text-[#171717] mb-1.5">
                    Our Story — Hero Introduction
                  </label>
                  <textarea
                    id="cms-story-sub"
                    rows={3}
                    value={cmsDraft.ourStoryHeroSubtitle}
                    onChange={(e) =>
                      setCmsDraft((prev) => ({ ...prev, ourStoryHeroSubtitle: e.target.value }))
                    }
                    className="w-full p-3 bg-[#FFFFFF] border border-[#171717] text-xs leading-relaxed"
                  />
                </div>
                <div>
                  <label htmlFor="cms-story-body" className="block text-xs font-semibold text-[#171717] mb-1.5">
                    Our Story — Chapter 1 Opening
                  </label>
                  <textarea
                    id="cms-story-body"
                    rows={3}
                    value={cmsDraft.ourStoryIntro}
                    onChange={(e) =>
                      setCmsDraft((prev) => ({ ...prev, ourStoryIntro: e.target.value }))
                    }
                    className="w-full p-3 bg-[#FFFFFF] border border-[#171717] text-xs leading-relaxed"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cms-about" className="block text-xs font-semibold text-[#171717] mb-1.5">
                  About Us — Brand Overview Summary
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#D8C3A5]">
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
                    className="w-full min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs"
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
                    className="w-full min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs"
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
                    className="w-full min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs"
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
                    className="w-full min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="min-h-[46px] px-7 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
              >
                Save Storefront Content
              </button>
            </form>
          </section>
        )}

        {/* TAB 4: INQUIRIES & NEWSLETTER SUBSCRIBERS */}
        {adminTab === 'inbox' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#171717]">
              <div className="p-5 bg-[#D8C3A5] border-b border-[#171717]">
                <h2 className="font-serif font-semibold text-2xl text-[#171717]">
                  Contact Form Inquiries ({inquiries.length})
                </h2>
                <p className="text-xs text-[#171717] mt-0.5">
                  All submissions from /contact are stored here in real time.
                </p>
              </div>
              {inquiries.length === 0 ? (
                <div className="p-8 text-xs text-[#171717]">
                  No inquiries submitted yet. Messages sent via the Contact Us page will appear here.
                </div>
              ) : (
                <div className="divide-y divide-[#171717]">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="p-5 space-y-2 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-semibold text-[#064E3B] tabular-nums">{inq.id}</span>{' '}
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
                        {inq.webhookDelivered ? ' · Forwarded via Webhook' : ''}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-4 bg-[#FFFFFF] border border-[#171717]">
              <div className="p-5 bg-[#D8C3A5] border-b border-[#171717]">
                <h2 className="font-serif font-semibold text-2xl text-[#171717]">
                  Subscribers &amp; Waitlist ({subscribers.length})
                </h2>
              </div>
              {subscribers.length === 0 ? (
                <div className="p-6 text-xs text-[#171717]">
                  No newsletter or Bath &amp; Body waitlist signups recorded yet.
                </div>
              ) : (
                <ul className="divide-y divide-[#171717] text-xs">
                  {subscribers.map((sub) => (
                    <li key={sub.id} className="p-4 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold truncate">{sub.email}</p>
                        <p className="text-[11px] text-[#064E3B] uppercase">{sub.source}</p>
                      </div>
                      <span className="text-[11px] shrink-0">
                        {formatOrderDate(sub.createdAt)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        )}

        {/* TAB 5: CLIENTS & STORE CONFIGURATION */}
        {adminTab === 'clients' && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#FFFFFF] border border-[#171717]">
              <div className="p-5 bg-[#D8C3A5] border-b border-[#171717]">
                <h2 className="font-serif font-semibold text-2xl text-[#171717]">
                  Registered Clients ({customers.length})
                </h2>
              </div>
              <ul className="divide-y divide-[#171717] text-xs">
                {customers.map((client) => (
                  <li key={client.id} className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{client.fullName}</p>
                      <p className="text-[11px]">
                        {client.email} · +91 {client.phone}
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold text-[#064E3B] tabular-nums">
                      {
                        orders.filter(
                          (o) => o.customerEmail.toLowerCase() === client.email.toLowerCase()
                        ).length
                      }{' '}
                      orders
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FFFFFF] border border-[#171717] p-6 space-y-4 text-xs">
              <h2 className="font-serif font-semibold text-2xl text-[#171717]">
                Storefront &amp; Integration Status
              </h2>
              <dl className="divide-y divide-[#D8C3A5]">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-semibold">Complimentary Shipping</dt>
                  <dd className="tabular-nums">{formatINR(FREE_SHIPPING_THRESHOLD_INR)}+</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-semibold">Standard Courier Fee</dt>
                  <dd className="tabular-nums">{formatINR(STANDARD_SHIPPING_FEE_INR)}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-semibold">Tax Regime</dt>
                  <dd>18% GST Inclusive (CGST 9% + SGST 9%)</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-semibold">Contact Webhook (Optional)</dt>
                  <dd>
                    {import.meta.env.VITE_CONTACT_WEBHOOK_URL ? 'Configured' : 'Local Admin Inbox Only'}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-semibold">Payment Gateway</dt>
                  <dd>PhonePe Sandbox UI + COD (Merchant keys required for live UPI)</dd>
                </div>
              </dl>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
