import { useMemo, useState } from 'react';
import { FileText, Lock, LogOut, Search, X } from 'lucide-react';
import { formatINR } from '../data/candles';
import {
  formatOrderDate,
  FULFILLMENT_STATUSES,
  FulfillmentStatus,
  Order,
  PaymentStatus,
} from '../data/orders';

interface AdminDashboardProps {
  isAuthenticated: boolean;
  orders: Order[];
  onLogin: (email: string, password: string) => boolean;
  onLogout: () => void;
  onUpdateFulfillment: (orderId: string, status: FulfillmentStatus) => void;
  onUpdatePayment: (orderId: string, status: PaymentStatus) => void;
  onViewInvoice: (order: Order) => void;
  onReturnToStorefront: () => void;
}

export function AdminDashboard({
  isAuthenticated,
  orders,
  onLogin,
  onLogout,
  onUpdateFulfillment,
  onUpdatePayment,
  onViewInvoice,
  onReturnToStorefront,
}: AdminDashboardProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<FulfillmentStatus | 'All'>('All');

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

    return {
      totalRevenue,
      totalOrders: orders.length,
      phonePePaidCount,
      codOrdersCount,
      pendingShipments,
    };
  }, [orders]);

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
            className="min-h-[44px] px-4 bg-[#FFFFFF] border border-[#171717] text-xs font-medium tracking-[0.08em] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF] cursor-pointer transition-colors"
          >
            RETURN TO STORE
          </button>
        </header>

        <main className="w-full max-w-md mx-auto my-10 bg-[#FFFFFF] border border-[#171717]">
          <div className="p-6 sm:p-8 border-b border-[#171717]">
            <div className="w-10 h-10 bg-[#064E3B] text-[#FFFFFF] flex items-center justify-center mb-4">
              <Lock className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
            </div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B]">
              RESTRICTED ACCESS
            </p>
            <h1 className="mt-2 font-serif font-light text-3xl sm:text-4xl text-[#171717]">
              Atelier Admin Login
            </h1>
            <p className="mt-2 text-xs text-[#171717] leading-relaxed">
              Sign in with authorized administrator credentials to manage GLORYA India orders, fulfillment, and GST invoices.
            </p>
          </div>

          <form onSubmit={handleAdminSubmit} className="p-6 sm:p-8 space-y-4">
            {loginError && (
              <div
                role="alert"
                className="p-3.5 bg-[#D8C3A5] border border-[#171717] text-xs font-medium text-[#171717]"
              >
                {loginError}
              </div>
            )}

            <div>
              <label htmlFor="admin-email" className="block text-xs font-medium text-[#171717] mb-1.5">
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
              <label htmlFor="admin-password" className="block text-xs font-medium text-[#171717] mb-1.5">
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
              className="w-full min-h-[48px] bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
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
      {/* Dedicated Admin Top Bar */}
      <header className="sticky top-0 z-30 bg-[#171717] text-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <img
              src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
              alt="GLORYA Candle"
              referrerPolicy="no-referrer"
              className="h-10 sm:h-11 w-auto object-contain brightness-0 invert shrink-0 select-none"
            />
            <span className="hidden sm:inline text-xs tracking-[0.12em] text-[#D8C3A5] border-l border-[#D8C3A5] pl-4 truncate">
              ADMINISTRATION · ORDERS & GST INVOICING
            </span>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 bg-[#064E3B] border border-[#D8C3A5] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] hover:bg-[#FFFFFF] hover:text-[#171717] cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
            <span>LOGOUT</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 space-y-8">
        {/* Heading */}
        <div className="pb-6 border-b border-[#171717] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#064E3B]">
              ATELIER OPERATIONS
            </p>
            <h1 className="mt-1 font-serif font-light text-3xl sm:text-5xl text-[#171717]">
              Order & Fulfillment Ledger
            </h1>
          </div>
          <p className="text-xs text-[#171717]">
            Status changes synchronize immediately with customer tracking portals.
          </p>
        </div>

        {/* 4-Column KPI Summary Cards */}
        <section aria-label="Key Performance Metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-[#FFFFFF] border border-[#171717] p-6">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
              TOTAL REVENUE (INR)
            </p>
            <p className="mt-3 font-serif text-4xl font-normal text-[#171717] tabular-nums">
              {formatINR(kpis.totalRevenue)}
            </p>
            <p className="mt-2 text-xs text-[#171717]">Excluding cancelled orders · Incl. 18% GST</p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#171717] p-6">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
              TOTAL ORDERS
            </p>
            <p className="mt-3 font-serif text-4xl font-normal text-[#171717] tabular-nums">
              {kpis.totalOrders}
            </p>
            <p className="mt-2 text-xs text-[#171717]">Pan-India studio orders recorded</p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#171717] p-6">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
              PHONEPE PAID VS. COD
            </p>
            <p className="mt-3 font-serif text-4xl font-normal text-[#171717] tabular-nums">
              {kpis.phonePePaidCount} / {kpis.codOrdersCount}
            </p>
            <p className="mt-2 text-xs text-[#171717]">
              {kpis.phonePePaidCount} PhonePe Paid · {kpis.codOrdersCount} COD Orders
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#171717] p-6">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
              PENDING SHIPMENTS
            </p>
            <p className="mt-3 font-serif text-4xl font-normal text-[#171717] tabular-nums">
              {kpis.pendingShipments}
            </p>
            <p className="mt-2 text-xs text-[#171717]">Awaiting dispatch (Placed & Packed)</p>
          </div>
        </section>

        {/* Order Filter & Search Toolbar */}
        <section className="bg-[#FFFFFF] border border-[#171717]">
          <div className="p-4 sm:p-6 border-b border-[#171717] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
              {(['All', ...FULFILLMENT_STATUSES] as const).map((status) => {
                const active = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`min-h-[44px] px-3.5 text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#D8C3A5]'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#171717] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.25}
                aria-hidden="true"
              />
              <label htmlFor="admin-order-search" className="sr-only">
                Search orders
              </label>
              <input
                id="admin-order-search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search order ID, client, city, PIN..."
                className="w-full min-h-[44px] pl-10 pr-10 text-xs bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search"
                  className="absolute right-0 top-0 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#171717] cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.25} />
                </button>
              )}
            </div>
          </div>

          {/* Desktop Order Management Table */}
          {filteredOrders.length === 0 ? (
            <div className="p-12 text-center text-sm text-[#171717]">
              No orders match the selected filter.
            </div>
          ) : (
            <>
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#171717] text-[#FFFFFF]">
                      <th className="py-3.5 px-4 font-medium tracking-[0.06em]">ORDER / DATE</th>
                      <th className="py-3.5 px-4 font-medium tracking-[0.06em]">CUSTOMER & DESTINATION</th>
                      <th className="py-3.5 px-4 font-medium tracking-[0.06em]">ITEMS</th>
                      <th className="py-3.5 px-4 font-medium tracking-[0.06em] text-right">AMOUNT</th>
                      <th className="py-3.5 px-4 font-medium tracking-[0.06em]">PAYMENT STATUS</th>
                      <th className="py-3.5 px-4 font-medium tracking-[0.06em]">FULFILLMENT</th>
                      <th className="py-3.5 px-4 font-medium tracking-[0.06em] text-right">GST INVOICE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#171717]">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="bg-[#FFFFFF] hover:bg-[#D8C3A5]">
                        <td className="py-4 px-4 align-top">
                          <p className="font-semibold text-[#171717] tabular-nums">{order.id}</p>
                          <p className="mt-0.5 text-[11px] tabular-nums">
                            {formatOrderDate(order.createdAt)}
                          </p>
                          <p className="mt-1 text-[11px] text-[#064E3B] font-medium">
                            {order.paymentMethod}
                          </p>
                        </td>

                        <td className="py-4 px-4 align-top">
                          <p className="font-semibold text-[#171717]">{order.shipping.fullName}</p>
                          <p className="mt-0.5 tabular-nums">+91 {order.shipping.mobile}</p>
                          <p className="mt-0.5">
                            {order.shipping.city}, {order.shipping.state} — {order.shipping.pinCode}
                          </p>
                        </td>

                        <td className="py-4 px-4 align-top max-w-[220px]">
                          <ul className="space-y-1">
                            {order.items.map((item) => (
                              <li key={`${order.id}-${item.candleId}`} className="truncate">
                                <span className="font-semibold tabular-nums">{item.quantity}×</span>{' '}
                                {item.name}
                              </li>
                            ))}
                          </ul>
                        </td>

                        <td className="py-4 px-4 align-top text-right font-semibold text-sm tabular-nums">
                          {formatINR(order.grandTotal)}
                        </td>

                        <td className="py-4 px-4 align-top">
                          <label htmlFor={`pay-${order.id}`} className="sr-only">
                            Payment status for {order.id}
                          </label>
                          <select
                            id={`pay-${order.id}`}
                            value={order.paymentStatus}
                            onChange={(e) =>
                              onUpdatePayment(order.id, e.target.value as PaymentStatus)
                            }
                            className={`min-h-[40px] px-2.5 text-xs font-medium border cursor-pointer focus:outline-none ${
                              order.paymentStatus === 'Paid'
                                ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                                : 'bg-[#FFFFFF] border-[#171717] text-[#171717]'
                            }`}
                          >
                            <option value="Paid" className="bg-[#FFFFFF] text-[#171717]">
                              Paid
                            </option>
                            <option value="COD Pending" className="bg-[#FFFFFF] text-[#171717]">
                              COD Pending
                            </option>
                          </select>
                        </td>

                        <td className="py-4 px-4 align-top">
                          <label htmlFor={`fulfill-${order.id}`} className="sr-only">
                            Fulfillment status for {order.id}
                          </label>
                          <select
                            id={`fulfill-${order.id}`}
                            value={order.fulfillmentStatus}
                            onChange={(e) =>
                              onUpdateFulfillment(order.id, e.target.value as FulfillmentStatus)
                            }
                            className="min-h-[40px] px-2.5 text-xs font-medium bg-[#FFFFFF] border border-[#171717] text-[#171717] cursor-pointer focus:border-[#064E3B] focus:outline-none"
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
                            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 bg-[#FFFFFF] border border-[#171717] text-xs font-medium text-[#171717] hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] cursor-pointer transition-colors whitespace-nowrap"
                          >
                            <FileText className="w-3.5 h-3.5" strokeWidth={1.25} aria-hidden="true" />
                            <span>Invoice</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile & Tablet Order Management Cards (< lg) */}
              <div className="lg:hidden divide-y divide-[#171717]">
                {filteredOrders.map((order) => (
                  <div key={order.id} className="p-4 sm:p-5 space-y-4 bg-[#FFFFFF]">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold tabular-nums">{order.id}</p>
                        <p className="font-serif text-xl text-[#171717]">{order.shipping.fullName}</p>
                        <p className="text-xs tabular-nums">
                          +91 {order.shipping.mobile} · {order.shipping.city} ({order.shipping.pinCode})
                        </p>
                      </div>
                      <p className="font-serif text-2xl tabular-nums shrink-0">
                        {formatINR(order.grandTotal)}
                      </p>
                    </div>

                    <div className="text-xs space-y-1 py-3 border-y border-[#171717]">
                      {order.items.map((item) => (
                        <p key={`${order.id}-${item.candleId}`}>
                          <span className="font-semibold tabular-nums">{item.quantity}×</span>{' '}
                          {item.name}
                        </p>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor={`m-pay-${order.id}`}
                          className="block text-[11px] font-semibold tracking-[0.06em] mb-1"
                        >
                          PAYMENT ({order.paymentMethod})
                        </label>
                        <select
                          id={`m-pay-${order.id}`}
                          value={order.paymentStatus}
                          onChange={(e) =>
                            onUpdatePayment(order.id, e.target.value as PaymentStatus)
                          }
                          className="w-full min-h-[44px] px-3 text-xs font-medium bg-[#FFFFFF] border border-[#171717] text-[#171717]"
                        >
                          <option value="Paid">Paid</option>
                          <option value="COD Pending">COD Pending</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor={`m-fulfill-${order.id}`}
                          className="block text-[11px] font-semibold tracking-[0.06em] mb-1"
                        >
                          FULFILLMENT STATUS
                        </label>
                        <select
                          id={`m-fulfill-${order.id}`}
                          value={order.fulfillmentStatus}
                          onChange={(e) =>
                            onUpdateFulfillment(order.id, e.target.value as FulfillmentStatus)
                          }
                          className="w-full min-h-[44px] px-3 text-xs font-medium bg-[#FFFFFF] border border-[#171717] text-[#171717]"
                        >
                          {FULFILLMENT_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onViewInvoice(order)}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.08em] cursor-pointer"
                    >
                      <FileText className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
                      <span>VIEW / PRINT GST INVOICE</span>
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
