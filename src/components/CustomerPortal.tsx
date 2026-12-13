import { useState } from 'react';
import { ArrowLeft, Check, FileText, LogOut, Package, ShieldCheck, User } from 'lucide-react';
import { formatINR } from '../data/candles';
import {
  CustomerAccount,
  formatOrderDate,
  Order,
  TRACKING_STAGES,
} from '../data/orders';

interface CustomerPortalProps {
  activeCustomer: CustomerAccount | null;
  orders: Order[];
  onSignIn: (email: string, password: string) => { ok: boolean; message?: string };
  onSignUp: (payload: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => { ok: boolean; message?: string };
  onResetPassword: (
    email: string,
    phone: string,
    newPassword: string
  ) => { ok: boolean; message?: string };
  onSignOut: () => void;
  onViewInvoice: (order: Order) => void;
  onNavigateTrackOrder: () => void;
  onNavigateAdmin?: () => void;
  onBackToStore: () => void;
}

export function CustomerPortal({
  activeCustomer,
  orders,
  onSignIn,
  onSignUp,
  onResetPassword,
  onSignOut,
  onViewInvoice,
  onNavigateTrackOrder,
  onNavigateAdmin,
  onBackToStore,
}: CustomerPortalProps) {
  const [authTab, setAuthTab] = useState<'signin' | 'signup' | 'recover'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const customerOrders = activeCustomer
    ? orders.filter(
        (order) =>
          order.customerEmail.toLowerCase() === activeCustomer.email.toLowerCase()
      )
    : [];

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (authTab === 'signin') {
      const res = onSignIn(email.trim(), password);
      if (!res.ok) {
        setAuthError(res.message || 'Invalid email or password.');
      } else {
        setPassword('');
      }
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setAuthError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (password.length < 6) {
      setAuthError('Password must be at least 6 characters.');
      return;
    }

    if (authTab === 'recover') {
      const res = onResetPassword(email.trim(), cleanPhone, password);
      if (!res.ok) {
        setAuthError(res.message || 'Unable to verify account details.');
      } else {
        setPassword('');
        setAuthSuccess('Your password has been updated. You may now sign in with your new password.');
        setAuthTab('signin');
      }
      return;
    }

    const res = onSignUp({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: cleanPhone,
      password,
    });
    if (!res.ok) {
      setAuthError(res.message || 'Unable to create account.');
    } else {
      setPassword('');
    }
  };

  return (
    <div className="bg-[#D8C3A5] text-[#171717] min-h-[75vh] pb-20">
      {/* Top Return Strip */}
      <div className="bg-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-2 flex items-center justify-between gap-4 text-xs">
          <button
            type="button"
            onClick={onBackToStore}
            className="min-h-[44px] inline-flex items-center gap-2 text-[#171717] hover:text-[#064E3B] cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
            <span className="tracking-[0.06em]">Return to Storefront</span>
          </button>

          <div className="flex items-center gap-3">
            {onNavigateAdmin && (
              <button
                type="button"
                onClick={onNavigateAdmin}
                className="min-h-[44px] px-2 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#171717]/70 hover:text-[#064E3B] cursor-pointer transition-colors"
              >
                Admin
              </button>
            )}
            {activeCustomer && (
              <button
                type="button"
                onClick={onSignOut}
                className="min-h-[44px] inline-flex items-center gap-2 px-3.5 border border-[#171717] bg-[#FFFFFF] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF] cursor-pointer transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" strokeWidth={1.25} aria-hidden="true" />
                <span>SIGN OUT</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14">
        {!activeCustomer ? (
          /* Customer Sign In / Create Account Card */
          <div className="max-w-lg mx-auto bg-[#FFFFFF] border border-[#171717]">
            <div className="p-6 sm:p-8 border-b border-[#171717]">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B]">
                CLIENT ATELIER ACCOUNT
              </p>
              <h1 className="mt-2 font-serif font-light text-3xl sm:text-4xl tracking-tight text-[#171717]">
                {authTab === 'signin' && 'Sign In to My Orders'}
                {authTab === 'signup' && 'Create Your Account'}
                {authTab === 'recover' && 'Recover Account Password'}
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-[#171717]">
                {authTab === 'recover'
                  ? 'Verify your registered email address and 10-digit mobile number to set a new password.'
                  : 'Track your handcrafted GLORYA shipments in real time and download GST tax invoices.'}
              </p>
            </div>

            <div className="grid grid-cols-2 border-b border-[#171717] divide-x divide-[#171717]">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('signin');
                  setAuthError('');
                  setAuthSuccess('');
                }}
                className={`min-h-[46px] text-xs font-medium tracking-[0.08em] cursor-pointer transition-colors ${
                  authTab === 'signin'
                    ? 'bg-[#064E3B] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#D8C3A5]'
                }`}
              >
                SIGN IN
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('signup');
                  setAuthError('');
                  setAuthSuccess('');
                }}
                className={`min-h-[46px] text-xs font-medium tracking-[0.08em] cursor-pointer transition-colors ${
                  authTab === 'signup'
                    ? 'bg-[#064E3B] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#D8C3A5]'
                }`}
              >
                CREATE ACCOUNT
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="p-6 sm:p-8 space-y-4">
              {authSuccess && (
                <div
                  role="status"
                  className="p-3.5 bg-[#064E3B] border border-[#171717] text-xs font-medium text-[#FFFFFF]"
                >
                  {authSuccess}
                </div>
              )}

              {authError && (
                <div
                  role="alert"
                  className="p-3.5 bg-[#D8C3A5] border border-[#171717] text-xs font-medium text-[#171717]"
                >
                  {authError}
                </div>
              )}

              {authTab === 'signup' && (
                <div>
                  <label htmlFor="cust-name" className="block text-xs font-medium text-[#171717] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Mehta"
                    className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label htmlFor="cust-email" className="block text-xs font-medium text-[#171717] mb-1.5">
                  Email Address
                </label>
                <input
                  id="cust-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya.mehta@example.in"
                  className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                />
              </div>

              {(authTab === 'signup' || authTab === 'recover') && (
                <div>
                  <label htmlFor="cust-phone" className="block text-xs font-medium text-[#171717] mb-1.5">
                    {authTab === 'recover' ? 'Registered Mobile Number (+91)' : 'Mobile Number (+91)'}
                  </label>
                  <div className="flex">
                    <span className="min-h-[44px] px-3 bg-[#D8C3A5] border border-r-0 border-[#171717] inline-flex items-center text-xs font-medium tabular-nums">
                      +91
                    </span>
                    <input
                      id="cust-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="9820411290"
                      className="flex-1 min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] tabular-nums focus:border-[#064E3B] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="cust-password" className="block text-xs font-medium text-[#171717]">
                    {authTab === 'recover' ? 'New Password (min. 6 characters)' : 'Password'}
                  </label>
                  {authTab === 'signin' && (
                    <button
                      type="button"
                      onClick={() => {
                        setAuthTab('recover');
                        setAuthError('');
                        setAuthSuccess('');
                      }}
                      className="text-[11px] font-medium text-[#064E3B] hover:text-[#171717] underline underline-offset-2 cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <input
                  id="cust-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
              >
                {authTab === 'signin' && 'SIGN IN'}
                {authTab === 'signup' && 'CREATE ACCOUNT'}
                {authTab === 'recover' && 'UPDATE PASSWORD'}
              </button>

              <div className="pt-4 border-t border-[#171717] flex flex-col gap-2 text-xs text-[#171717]">
                {authTab === 'signin' && (
                  <div>
                    <p className="font-medium text-[#064E3B]">Sample Client Account</p>
                    <p className="mt-1 tabular-nums">
                      Email: <span className="font-medium">ananya.mehta@example.in</span> · Password:{' '}
                      <span className="font-medium">password123</span>
                    </p>
                  </div>
                )}
                <button
                  type="button"
                  onClick={onNavigateTrackOrder}
                  className="pt-2 text-left font-medium text-[#064E3B] hover:text-[#171717] underline underline-offset-4 cursor-pointer"
                >
                  Checking out as a guest? Track an order by Order ID →
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Signed-in Customer Personal Orders & Visual Progress Tracker */
          <div className="space-y-8">
            <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-[#064E3B] text-[#FFFFFF] flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" strokeWidth={1.25} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
                    PERSONAL ORDER PORTAL
                  </p>
                  <h1 className="mt-1 font-serif font-light text-3xl sm:text-4xl text-[#171717]">
                    Welcome, {activeCustomer.fullName}
                  </h1>
                  <p className="mt-1 text-xs text-[#171717] tabular-nums">
                    {activeCustomer.email} · +91 {activeCustomer.phone}
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs tracking-[0.08em] text-[#171717]">YOUR ORDERS</p>
                <p className="font-serif text-3xl font-light text-[#064E3B] tabular-nums">
                  {customerOrders.length}
                </p>
              </div>
            </div>

            {customerOrders.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#171717] p-12 text-center">
                <Package className="w-8 h-8 mx-auto text-[#171717] mb-4" strokeWidth={1.25} aria-hidden="true" />
                <h2 className="font-serif text-3xl font-light text-[#171717]">
                  No orders placed yet
                </h2>
                <p className="mt-2 text-sm text-[#171717] max-w-md mx-auto">
                  Orders placed using {activeCustomer.email} appear here automatically with live fulfillment tracking and GST invoices.
                </p>
                <button
                  type="button"
                  onClick={onBackToStore}
                  className="mt-6 min-h-[48px] px-7 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
                >
                  EXPLORE 20 CANDLES
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {customerOrders.map((order) => {
                  const isCancelled = order.fulfillmentStatus === 'Cancelled';
                  const activeStageIdx = TRACKING_STAGES.findIndex(
                    (stage) => stage.status === order.fulfillmentStatus
                  );

                  return (
                    <article
                      key={order.id}
                      className="bg-[#FFFFFF] border border-[#171717]"
                    >
                      {/* Order Header */}
                      <div className="p-5 sm:p-6 bg-[#D8C3A5] border-b border-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-semibold tracking-[0.08em] tabular-nums">
                              ORDER {order.id}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{formatOrderDate(order.createdAt)}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#064E3B]">
                              {order.paymentMethod === 'Razorpay'
                                ? `Razorpay · ${order.paymentStatus}`
                                : order.paymentMethod === 'PhonePe'
                                ? `Paid via PhonePe`
                                : order.paymentStatus}
                            </span>
                          </div>
                          {(order.razorpayPaymentId || order.razorpayOrderId) ? (
                            <p className="text-[11px] text-[#171717] tabular-nums">
                              {order.razorpayPaymentId && `Payment ID: ${order.razorpayPaymentId}`}
                              {order.razorpayPaymentId && order.razorpayOrderId ? ' · ' : ''}
                              {order.razorpayOrderId && `RZP Order: ${order.razorpayOrderId}`}
                            </p>
                          ) : order.transactionId ? (
                            <p className="text-[11px] text-[#171717] tabular-nums">
                              Transaction Ref: {order.transactionId}
                            </p>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-serif text-2xl text-[#171717] tabular-nums">
                            {formatINR(order.grandTotal)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onViewInvoice(order)}
                            className="min-h-[44px] inline-flex items-center gap-2 px-4 bg-[#FFFFFF] border border-[#171717] text-xs font-medium tracking-[0.08em] text-[#171717] hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] cursor-pointer transition-colors whitespace-nowrap"
                          >
                            <FileText className="w-3.5 h-3.5" strokeWidth={1.25} aria-hidden="true" />
                            <span>VIEW INVOICE</span>
                          </button>
                        </div>
                      </div>

                      {/* Step-by-Step Visual Progress Tracker */}
                      <div className="p-5 sm:p-6 border-b border-[#171717]">
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B]">
                            SHIPMENT TRACKING
                          </p>
                          <span className="text-xs font-semibold text-[#171717]">
                            Current Status: {order.fulfillmentStatus}
                          </span>
                        </div>

                        {isCancelled ? (
                          <div className="p-4 bg-[#D8C3A5] border border-[#171717] text-xs font-medium text-[#171717]">
                            This order has been cancelled. For assistance or refund confirmation, reach our concierge via WhatsApp.
                          </div>
                        ) : (
                          <ol className="grid grid-cols-1 sm:grid-cols-5 border border-[#171717] divide-y sm:divide-y-0 sm:divide-x divide-[#171717]">
                            {TRACKING_STAGES.map((stage, idx) => {
                              const isCompleted = idx <= activeStageIdx;
                              const isCurrent = idx === activeStageIdx;
                              return (
                                <li
                                  key={stage.status}
                                  className={`p-3.5 flex flex-col justify-between gap-2 ${
                                    isCurrent
                                      ? 'bg-[#064E3B] text-[#FFFFFF]'
                                      : isCompleted
                                      ? 'bg-[#D8C3A5] text-[#171717]'
                                      : 'bg-[#FFFFFF] text-[#171717]'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-semibold tabular-nums">
                                      0{idx + 1}
                                    </span>
                                    {isCompleted && (
                                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                                    )}
                                  </div>
                                  <div>
                                    <p className="text-xs font-semibold">{stage.label}</p>
                                    <p
                                      className={`mt-0.5 text-[11px] ${
                                        isCurrent ? 'text-[#D8C3A5]' : 'text-[#171717]'
                                      }`}
                                    >
                                      {stage.caption}
                                    </p>
                                  </div>
                                </li>
                              );
                            })}
                          </ol>
                        )}

                        {(order.courierName || order.trackingNumber) && (
                          <div className="mt-4 p-3.5 bg-[#D8C3A5] border border-[#171717] flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-[#171717]">
                              Courier: {order.courierName || 'GLORYA Courier'}
                            </span>
                            {order.trackingNumber && (
                              <span className="font-semibold text-[#064E3B] tabular-nums">
                                Tracking #: {order.trackingNumber}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Ordered Items & Delivery Address */}
                      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 text-sm">
                        <div className="md:col-span-7 space-y-2.5">
                          <p className="text-[11px] font-semibold tracking-[0.1em] text-[#064E3B]">
                            ITEMS IN THIS ORDER
                          </p>
                          <ul className="divide-y divide-[#171717] border-y border-[#171717]">
                            {order.items.map((item) => (
                              <li
                                key={`${order.id}-${item.candleId}`}
                                className="py-3 flex items-center justify-between gap-4 text-xs"
                              >
                                <div>
                                  <p className="font-medium text-sm text-[#171717]">{item.name}</p>
                                  <p className="text-[#171717]">
                                    Qty {item.quantity} · {item.netWeight}
                                  </p>
                                </div>
                                <span className="font-medium tabular-nums">
                                  {formatINR(item.unitPrice * item.quantity)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="md:col-span-5 p-4 bg-[#D8C3A5] border border-[#171717] text-xs space-y-1.5">
                          <p className="font-semibold tracking-[0.1em] text-[#064E3B]">
                            DELIVERY ADDRESS
                          </p>
                          <p className="font-semibold text-sm text-[#171717]">
                            {order.shipping.fullName}
                          </p>
                          <p className="leading-relaxed">
                            {order.shipping.street}, {order.shipping.city}, {order.shipping.state} —{' '}
                            {order.shipping.pinCode}
                          </p>
                          <p className="tabular-nums pt-1">+91 {order.shipping.mobile}</p>
                          {order.paymentStatus === 'Paid' && (
                            <p className="pt-2 inline-flex items-center gap-1.5 text-[#064E3B] font-semibold">
                              <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.25} aria-hidden="true" />
                              <span>GST Invoice Verified</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
