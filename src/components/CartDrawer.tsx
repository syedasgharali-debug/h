import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  FileText,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { Candle, formatINR } from '../data/candles';
import {
  CustomerAccount,
  FREE_SHIPPING_THRESHOLD_INR,
  INDIAN_STATES,
  Order,
  PaymentMethod,
  STANDARD_SHIPPING_FEE_INR,
} from '../data/orders';
import { CandleArtwork } from './CandleArtwork';
import { PhonePeModal } from './PhonePeModal';
import {
  buildOrderWhatsAppUrl,
  GLORYA_ORDER_EMAIL,
  GLORYA_WHATSAPP_DISPLAY,
  WhatsAppIcon,
} from './SocialIcons';

export interface CartItem {
  candle: Candle;
  quantity: number;
  selectedFragrance?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  initialStep?: 'bag' | 'checkout';
  items: CartItem[];
  activeCustomer: CustomerAccount | null;
  onClose: () => void;
  onUpdateQuantity: (candleId: string, delta: number, selectedFragrance?: string) => void;
  onRemoveItem: (candleId: string, selectedFragrance?: string) => void;
  onOrderCreated: (order: Order) => void;
  onSelectCandle: (candle: Candle) => void;
  onViewInvoice: (order: Order) => void;
  onOpenMyOrders: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export function CartDrawer({
  isOpen,
  initialStep = 'bag',
  items,
  activeCustomer,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onOrderCreated,
  onSelectCandle,
  onViewInvoice,
  onOpenMyOrders,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('PhonePe');
  const [phonePeOpen, setPhonePeOpen] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [notifyResult, setNotifyResult] = useState<{
    pending: boolean;
    emailSent: boolean;
    whatsappSent: boolean;
  }>({ pending: false, emailSent: false, whatsappSent: false });

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('Maharashtra');
  const [pinCode, setPinCode] = useState('');

  // Pre-fill signed-in customer details when opening checkout
  useEffect(() => {
    if (activeCustomer) {
      setFullName((prev) => prev || activeCustomer.fullName);
      setEmail((prev) => prev || activeCustomer.email);
      setMobile((prev) => prev || activeCustomer.phone);
    }
  }, [activeCustomer]);

  // Sync requested initial step (e.g., 'checkout' for Buy Now) whenever drawer opens
  useEffect(() => {
    if (isOpen && step !== 'confirmed') {
      setStep(initialStep === 'checkout' && items.length > 0 ? 'checkout' : 'bag');
    }
  }, [isOpen, initialStep, items.length]);

  // Prevent background scrolling and support Escape key while drawer is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !phonePeOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, phonePeOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.candle.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD_INR;
  const shippingFee = subtotal === 0 || qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE_INR;
  const grandTotal = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_INR - subtotal);
  const progressRatio = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD_INR);

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedOrder(null);
      setNotifyResult({ pending: false, emailSent: false, whatsappSent: false });
    }
    setPhonePeOpen(false);
    onClose();
  };

  const validateIndianAddress = (): boolean => {
    if (
      !fullName.trim() ||
      !email.trim() ||
      !street.trim() ||
      !city.trim() ||
      !stateName.trim()
    ) {
      setFormError('Please complete all required Indian delivery address fields.');
      return false;
    }
    const cleanMobile = mobile.replace(/\D/g, '');
    if (cleanMobile.length !== 10) {
      setFormError('Please enter a valid 10-digit Indian mobile number (+91).');
      return false;
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setFormError('Please provide a valid email address for your GST invoice.');
      return false;
    }
    const cleanPin = pinCode.replace(/\D/g, '');
    if (cleanPin.length !== 6) {
      setFormError('Please enter a valid 6-digit Indian PIN Code.');
      return false;
    }
    setFormError('');
    return true;
  };

  const finalizeOrder = (method: PaymentMethod, transactionId?: string) => {
    const orderNum = Math.floor(8500 + Math.random() * 1400);
    const invNum = Math.floor(1000 + Math.random() * 8999);
    const cleanMobile = mobile.replace(/\D/g, '');
    const cleanPin = pinCode.replace(/\D/g, '');

    const newOrder: Order = {
      id: `GLR-IN-${orderNum}`,
      invoiceNumber: `INV-GLR-2026-${invNum}`,
      createdAt: new Date().toISOString(),
      customerEmail: email.trim().toLowerCase(),
      shipping: {
        fullName: fullName.trim(),
        mobile: cleanMobile,
        email: email.trim().toLowerCase(),
        street: street.trim(),
        city: city.trim(),
        state: stateName,
        pinCode: cleanPin,
      },
      items: items.map((item) => ({
        candleId: item.candle.id,
        name: item.selectedFragrance
          ? `${item.candle.name} (${item.selectedFragrance})`
          : item.candle.name,
        collection: item.candle.collection,
        unitPrice: item.candle.price,
        quantity: item.quantity,
        netWeight: item.candle.specs.netWeight,
      })),
      subtotal,
      shippingFee,
      grandTotal,
      paymentMethod: method,
      paymentStatus: method === 'PhonePe' ? 'Paid' : 'COD Pending',
      transactionId,
      fulfillmentStatus: 'Placed',
    };

    onOrderCreated(newOrder);
    setConfirmedOrder(newOrder);
    setPhonePeOpen(false);
    setStep('confirmed');

    // Trigger automated server-side email (gloryacandle@gmail.com) & WhatsApp (+91 78288 92842) notifications
    setNotifyResult({ pending: true, emailSent: false, whatsappSent: false });
    void fetch('/api/notify-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newOrder),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { emailSent?: boolean; whatsappSent?: boolean } | null) => {
        setNotifyResult({
          pending: false,
          emailSent: Boolean(data?.emailSent),
          whatsappSent: Boolean(data?.whatsappSent),
        });
      })
      .catch(() => {
        setNotifyResult({ pending: false, emailSent: false, whatsappSent: false });
      });
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateIndianAddress()) return;

    if (paymentMethod === 'PhonePe') {
      setPhonePeOpen(true);
    } else {
      finalizeOrder('COD');
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex justify-end bg-[#171717]/40"
        role="dialog"
        aria-modal="true"
        aria-label="GLORYA Shopping Bag"
      >
        <button
          type="button"
          aria-label="Close shopping bag"
          onClick={handleClose}
          className="hidden sm:block flex-1 cursor-default"
        />

        <div className="w-full sm:max-w-md bg-[#FFFFFF] text-[#171717] h-full flex flex-col sm:border-l sm:border-[#171717]">
          {/* Sticky Drawer Header */}
          <div className="px-5 sm:px-6 h-16 border-b border-[#171717] flex items-center justify-between shrink-0 bg-[#FFFFFF]">
            <div className="flex items-center gap-2">
              {step === 'checkout' && (
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  aria-label="Return to shopping bag"
                  className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center text-[#171717] hover:text-[#064E3B] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.25} />
                </button>
              )}
              <h2 className="font-serif font-medium text-2xl tracking-tight text-[#171717]">
                {step === 'bag' && `Shopping Bag (${totalCount})`}
                {step === 'checkout' && 'India Delivery & Payment'}
                {step === 'confirmed' && 'Order Confirmed'}
              </h2>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close drawer"
              className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#171717] hover:text-[#064E3B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#064E3B]"
            >
              <X className="w-5 h-5" strokeWidth={1.25} />
            </button>
          </div>

          {/* Mobile-Only (< lg) Compact GLORYA Trust Strip */}
          {step !== 'confirmed' && (
            <div className="lg:hidden px-3.5 py-2 bg-[#D8C3A5] border-b border-[#171717] flex items-center justify-center flex-wrap gap-x-2 gap-y-0.5 text-[10px] font-sans font-semibold tracking-[0.04em] text-[#171717] shrink-0">
              <span>100% Hand-Poured</span>
              <span aria-hidden="true" className="text-[#064E3B]">·</span>
              <span className="text-[#064E3B]">PhonePe &amp; COD Available</span>
              <span aria-hidden="true" className="text-[#064E3B]">·</span>
              <span>Safe Pan-India Delivery</span>
            </div>
          )}

          {/* STEP 1: BAG */}
          {step === 'bag' && (
            <>
              {items.length > 0 && (
                <div className="px-5 sm:px-6 py-4 bg-[#D8C3A5] border-b border-[#171717] shrink-0">
                  <p className="text-xs text-[#171717]">
                    {qualifiesFreeShipping ? (
                      <span className="text-[#064E3B] font-semibold">
                        Complimentary Pan-India courier delivery unlocked.
                      </span>
                    ) : (
                      <span>
                        Add <strong className="tabular-nums">{formatINR(remainingForFreeShipping)}</strong> more for complimentary Pan-India shipping.
                      </span>
                    )}
                  </p>
                  <div className="mt-2.5 h-1.5 w-full bg-[#FFFFFF] border border-[#171717] overflow-hidden">
                    <div
                      className="h-full bg-[#064E3B] transition-transform duration-300 origin-left"
                      style={{ transform: `scaleX(${progressRatio})` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-6">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <ShoppingBag
                      className="w-8 h-8 text-[#171717] mb-4"
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />
                    <p className="font-serif text-3xl font-light tracking-tight text-[#171717]">
                      Your bag is empty
                    </p>
                    <p className="mt-2 font-sans font-light text-sm text-[#171717] max-w-[260px]">
                      Explore 20 handcrafted Indian luxury candles starting at ₹1,199.
                    </p>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-6 min-h-[48px] px-7 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
                    >
                      EXPLORE CATALOGUE
                    </button>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#171717]">
                    {items.map(({ candle, quantity, selectedFragrance }) => (
                      <li
                        key={`${candle.id}::${selectedFragrance ?? ''}`}
                        className="py-5 first:pt-0 flex gap-4"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onSelectCandle(candle);
                            onClose();
                          }}
                          className="w-20 aspect-[4/5] shrink-0 border border-[#171717] overflow-hidden bg-[#D8C3A5] cursor-pointer"
                          aria-label={`View ${candle.name}`}
                        >
                          <CandleArtwork candle={candle} compact />
                        </button>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-[11px] font-semibold tracking-[0.08em] text-[#064E3B] uppercase">
                                  {candle.collection}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectCandle(candle);
                                    onClose();
                                  }}
                                  className="text-left font-serif text-xl leading-tight text-[#171717] hover:text-[#064E3B] cursor-pointer truncate block max-w-full"
                                >
                                  {candle.name}
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => onRemoveItem(candle.id, selectedFragrance)}
                                aria-label={`Remove ${candle.name}`}
                                className="min-h-[44px] min-w-[44px] -mt-2 -mr-2 flex items-center justify-center text-[#171717] hover:text-[#064E3B] cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" strokeWidth={1.25} />
                              </button>
                            </div>

                            {selectedFragrance && (
                              <p className="mt-0.5 text-[11px] font-semibold text-[#064E3B]">
                                Fragrance: {selectedFragrance}
                              </p>
                            )}

                            <p className="mt-0.5 text-xs text-[#171717] tabular-nums">
                              {candle.specs.netWeight} · {candle.specs.burnTime}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-3">
                            <div className="inline-flex items-center border border-[#171717]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(candle.id, -1, selectedFragrance)}
                                aria-label={`Decrease quantity of ${candle.name}`}
                                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#171717] hover:bg-[#D8C3A5] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" strokeWidth={1.25} />
                              </button>
                              <span className="w-8 text-center text-xs font-medium tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(candle.id, 1, selectedFragrance)}
                                aria-label={`Increase quantity of ${candle.name}`}
                                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#171717] hover:bg-[#D8C3A5] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" strokeWidth={1.25} />
                              </button>
                            </div>

                            <span className="text-sm font-medium text-[#171717] tabular-nums">
                              {formatINR(candle.price * quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {items.length > 0 && (
                <div className="p-5 sm:p-6 bg-[#D8C3A5] border-t border-[#171717] space-y-4 shrink-0">
                  <div className="space-y-2 text-sm text-[#171717]">
                    <div className="flex justify-between">
                      <span>Subtotal (Incl. 18% GST)</span>
                      <span className="tabular-nums">{formatINR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pan-India Shipping</span>
                      <span className="tabular-nums">
                        {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                      </span>
                    </div>
                    <div className="pt-2.5 border-t border-[#171717] flex justify-between font-semibold">
                      <span>Total</span>
                      <span className="tabular-nums">{formatINR(grandTotal)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full min-h-[48px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
                  >
                    PROCEED TO CHECKOUT
                  </button>
                </div>
              )}
            </>
          )}

          {/* STEP 2: INDIAN DELIVERY FORM + PHONEPE / COD */}
          {step === 'checkout' && (
            <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
                <div className="p-4 bg-[#D8C3A5] border border-[#171717] flex items-center justify-between text-xs text-[#171717]">
                  <span>
                    {totalCount} handcrafted {totalCount === 1 ? 'candle' : 'candles'}
                  </span>
                  <span className="font-semibold tabular-nums">Total {formatINR(grandTotal)}</span>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#D8C3A5] border border-[#171717] text-xs font-medium text-[#171717]"
                  >
                    {formError}
                  </div>
                )}

                <div>
                  <label htmlFor="in-name" className="block text-xs font-medium text-[#171717] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="in-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Mehta"
                    className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="in-mobile" className="block text-xs font-medium text-[#171717] mb-1.5">
                      Mobile Number (+91)
                    </label>
                    <div className="flex">
                      <span className="min-h-[44px] px-2.5 bg-[#D8C3A5] border border-r-0 border-[#171717] inline-flex items-center text-xs font-medium tabular-nums">
                        +91
                      </span>
                      <input
                        id="in-mobile"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        maxLength={10}
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                        placeholder="9820411290"
                        className="flex-1 min-w-0 min-h-[44px] px-3 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] tabular-nums focus:border-[#064E3B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="in-email" className="block text-xs font-medium text-[#171717] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="in-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ananya@example.in"
                      className="w-full min-h-[44px] px-3 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="in-street" className="block text-xs font-medium text-[#171717] mb-1.5">
                    Street Address / House & Landmark
                  </label>
                  <input
                    id="in-street"
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="1402 Sea Breeze Tower, Pali Hill, Bandra West"
                    className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="in-city" className="block text-xs font-medium text-[#171717] mb-1.5">
                      City
                    </label>
                    <input
                      id="in-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Mumbai"
                      className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="in-pin" className="block text-xs font-medium text-[#171717] mb-1.5">
                      6-Digit PIN Code
                    </label>
                    <input
                      id="in-pin"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="400050"
                      className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] tabular-nums focus:border-[#064E3B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="in-state" className="block text-xs font-medium text-[#171717] mb-1.5">
                    State
                  </label>
                  <select
                    id="in-state"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Payment Method Selector: PhonePe vs COD */}
                <div className="pt-2">
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#064E3B] mb-2">
                    PAYMENT METHOD
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('PhonePe')}
                      aria-pressed={paymentMethod === 'PhonePe'}
                      className={`min-h-[62px] lg:min-h-[54px] p-3.5 lg:p-3 text-left border cursor-pointer transition-colors ${
                        paymentMethod === 'PhonePe'
                          ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#D8C3A5]'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em]">
                        <ShieldCheck className="w-4 h-4 lg:w-3.5 lg:h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        <span>PHONEPE UPI / QR</span>
                      </span>
                      <span
                        className={`block mt-1 text-[11px] ${
                          paymentMethod === 'PhonePe' ? 'text-[#D8C3A5]' : 'text-[#171717]'
                        }`}
                      >
                        Instant verified payment
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('COD')}
                      aria-pressed={paymentMethod === 'COD'}
                      className={`min-h-[62px] lg:min-h-[54px] p-3.5 lg:p-3 text-left border cursor-pointer transition-colors ${
                        paymentMethod === 'COD'
                          ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#D8C3A5]'
                      }`}
                    >
                      <span className="block text-xs font-semibold tracking-[0.06em]">
                        CASH ON DELIVERY (COD)
                      </span>
                      <span
                        className={`block mt-1 text-[11px] ${
                          paymentMethod === 'COD' ? 'text-[#D8C3A5]' : 'text-[#171717]'
                        }`}
                      >
                        Pay on doorstep arrival
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Sticky Bottom Place Order CTA */}
              <div className="sticky bottom-0 p-4 sm:p-6 bg-[#D8C3A5] border-t border-[#171717] shrink-0">
                <button
                  type="submit"
                  className="w-full min-h-[48px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors tabular-nums"
                >
                  <span className="lg:hidden">
                    Place Order — {formatINR(grandTotal)}
                  </span>
                  <span className="hidden lg:inline">
                    {paymentMethod === 'PhonePe'
                      ? `PAY VIA PHONEPE · ${formatINR(grandTotal)}`
                      : `PLACE COD ORDER · ${formatINR(grandTotal)}`}
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: ORDER CONFIRMATION RECEIPT */}
          {step === 'confirmed' && confirmedOrder && (
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-8 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 bg-[#064E3B] text-[#FFFFFF] flex items-center justify-center mb-6">
                  <Check className="w-5 h-5" strokeWidth={1.25} aria-hidden="true" />
                </div>

                <p className="text-xs font-semibold tracking-[0.1em] text-[#064E3B] tabular-nums">
                  ORDER {confirmedOrder.id} CONFIRMED
                </p>
                <h3 className="mt-2 font-serif font-light text-3xl sm:text-4xl tracking-tight leading-[1.1] text-[#171717]">
                  Thank you, {confirmedOrder.shipping.fullName}
                </h3>
                <p className="mt-3 font-sans font-light text-sm leading-relaxed text-[#171717]">
                  Your handcrafted GLORYA order is scheduled for atelier dispatch. Track live progress anytime inside My Account.
                </p>

                <dl className="mt-6 p-5 bg-[#D8C3A5] border border-[#171717] space-y-3 text-xs text-[#171717]">
                  <div className="flex justify-between gap-4">
                    <dt>Invoice Number</dt>
                    <dd className="font-semibold tabular-nums">{confirmedOrder.invoiceNumber}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Payment Mode</dt>
                    <dd className="font-semibold text-[#064E3B]">
                      {confirmedOrder.paymentMethod === 'PhonePe'
                        ? 'Paid via PhonePe'
                        : 'Cash on Delivery (COD Pending)'}
                    </dd>
                  </div>
                  {confirmedOrder.transactionId && (
                    <div className="flex justify-between gap-4">
                      <dt>PhonePe Txn ID</dt>
                      <dd className="font-medium tabular-nums">{confirmedOrder.transactionId}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4">
                    <dt>Delivery PIN</dt>
                    <dd className="text-right tabular-nums">
                      {confirmedOrder.shipping.city}, {confirmedOrder.shipping.state} —{' '}
                      {confirmedOrder.shipping.pinCode}
                    </dd>
                  </div>
                  <div className="pt-3 border-t border-[#171717] flex justify-between text-sm font-semibold">
                    <dt>Grand Total (Incl. GST)</dt>
                    <dd className="tabular-nums">{formatINR(confirmedOrder.grandTotal)}</dd>
                  </div>
                </dl>

                {/* Instant WhatsApp & Email Order Confirmation Block */}
                <div className="mt-5 p-4 bg-[#FFFFFF] border border-[#171717] space-y-3">
                  <div className="text-xs text-[#171717] leading-relaxed">
                    <p className="font-semibold tracking-[0.08em] text-[#064E3B] uppercase">
                      Studio Order Confirmation
                    </p>
                    <p className="mt-1">
                      {notifyResult.pending
                        ? `Sending order alert to ${GLORYA_ORDER_EMAIL} & WhatsApp (${GLORYA_WHATSAPP_DISPLAY})...`
                        : notifyResult.emailSent && notifyResult.whatsappSent
                          ? `Order confirmation sent to ${GLORYA_ORDER_EMAIL} and WhatsApp (${GLORYA_WHATSAPP_DISPLAY}).`
                          : notifyResult.emailSent
                            ? `Email confirmation sent to ${GLORYA_ORDER_EMAIL}. Tap below to share your receipt on WhatsApp (${GLORYA_WHATSAPP_DISPLAY}).`
                            : `Confirm your order receipt directly with our studio on WhatsApp (${GLORYA_WHATSAPP_DISPLAY}) or via ${GLORYA_ORDER_EMAIL}.`}
                    </p>
                  </div>

                  <a
                    href={buildOrderWhatsAppUrl(confirmedOrder)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[46px] px-4 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.08em] inline-flex items-center justify-center gap-2 hover:bg-[#171717] hover:border-[#171717] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>SEND ORDER CONFIRMATION ON WHATSAPP</span>
                  </a>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => onViewInvoice(confirmedOrder)}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 bg-[#FFFFFF] border border-[#171717] text-xs font-medium tracking-[0.06em] text-[#171717] hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] cursor-pointer transition-colors"
                  >
                    <FileText className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
                    <span>VIEW GST INVOICE</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      onOpenMyOrders();
                    }}
                    className="min-h-[44px] px-4 bg-[#D8C3A5] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.06em] cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
                  >
                    TRACK IN MY ORDERS
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="mt-8 w-full min-h-[48px] px-6 bg-[#171717] border border-[#171717] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] transition-colors"
              >
                CONTINUE EXPLORING
              </button>
            </div>
          )}
        </div>
      </div>

      {/* PhonePe Simulated Payment Gateway Modal */}
      <PhonePeModal
        isOpen={phonePeOpen}
        amount={grandTotal}
        customerName={fullName.trim() || 'GLORYA Client'}
        onCancel={() => setPhonePeOpen(false)}
        onSuccess={(txnId) => finalizeOrder('PhonePe', txnId)}
      />
    </>
  );
}
