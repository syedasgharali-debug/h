import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Download,
  FileText,
  Loader2,
  Minus,
  Plus,
  RefreshCw,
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
import {
  createRazorpayOrder,
  fetchRazorpayStatus,
  loadRazorpayCheckoutScript,
  RazorpayGatewayStatus,
  reconcileRazorpayOrder,
  verifyRazorpayPayment,
} from '../utils/razorpay';
import { downloadOrderInvoicePdf } from '../utils/invoicePdf';
import { forwardOrderEmailToGlorya } from '../utils/orderEmailForwarding';
import { CandleArtwork } from './CandleArtwork';
import {
  buildOrderWhatsAppUrl,
  GLORYA_ORDER_EMAILS_DISPLAY,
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
  onlinePaymentEnabled?: boolean;
  codPaymentEnabled?: boolean;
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
  onlinePaymentEnabled = true,
  codPaymentEnabled = true,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onOrderCreated,
  onSelectCandle,
  onViewInvoice,
  onOpenMyOrders,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(() =>
    onlinePaymentEnabled ? 'Razorpay' : 'COD'
  );
  const [razorpayStatus, setRazorpayStatus] = useState<RazorpayGatewayStatus | null>(null);
  const [paymentBusy, setPaymentBusy] = useState<
    'idle' | 'creating' | 'modal_open' | 'verifying' | 'reconciling'
  >('idle');
  const [paymentRetryAvailable, setPaymentRetryAvailable] = useState(false);
  const [pendingRzpSession, setPendingRzpSession] = useState<{
    internalOrderId: string;
    razorpayOrderId: string;
    orderToken: string;
  } | null>(null);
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
  const [giftNote, setGiftNote] = useState('');

  const formScrollRef = useRef<HTMLDivElement | null>(null);
  const wasOpenRef = useRef(false);
  const activePaymentCompletedRef = useRef(false);

  // Pre-fill signed-in customer details when opening checkout
  useEffect(() => {
    if (activeCustomer) {
      setFullName((prev) => prev || activeCustomer.fullName);
      setEmail((prev) => prev || activeCustomer.email);
      setMobile((prev) => prev || activeCustomer.phone);
    }
  }, [activeCustomer]);

  // Auto-scroll checkout drawer to top whenever an error appears
  useEffect(() => {
    if (formError && formScrollRef.current) {
      formScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [formError]);

  // Sync requested initial step ONLY when the drawer transitions from closed -> open
  // (Never reset back to 'bag' when paymentBusy returns to 'idle' during checkout!)
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      if (step !== 'confirmed') {
        setStep(initialStep === 'checkout' && items.length > 0 ? 'checkout' : 'bag');
      }
    }
    wasOpenRef.current = isOpen;
  }, [isOpen, initialStep, items.length, step]);

  // Sync payment method when admin toggles online/COD availability
  useEffect(() => {
    if (paymentMethod === 'Razorpay' && !onlinePaymentEnabled && codPaymentEnabled) {
      setPaymentMethod('COD');
    } else if (paymentMethod === 'COD' && !codPaymentEnabled && onlinePaymentEnabled) {
      setPaymentMethod('Razorpay');
    }
  }, [onlinePaymentEnabled, codPaymentEnabled, paymentMethod]);

  // Fetch fresh Razorpay status (cache: no-store) and preload Checkout SDK when entering Checkout
  useEffect(() => {
    if (!isOpen || step !== 'checkout') return;
    let active = true;
    void fetchRazorpayStatus().then((status) => {
      if (active) setRazorpayStatus(status);
    });
    if (onlinePaymentEnabled) {
      void loadRazorpayCheckoutScript();
    }
    return () => {
      active = false;
    };
  }, [isOpen, step, onlinePaymentEnabled]);

  // Prevent background scrolling and support Escape key while drawer is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && paymentBusy === 'idle') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, paymentBusy, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.candle.price * item.quantity, 0);
  const compareAtSubtotal = items.reduce((sum, item) => {
    const compareAt =
      item.candle.originalPrice && item.candle.originalPrice > item.candle.price
        ? item.candle.originalPrice
        : item.candle.price;
    return sum + compareAt * item.quantity;
  }, 0);
  const totalSavings = Math.max(0, compareAtSubtotal - subtotal);
  const savingsPercent =
    compareAtSubtotal > 0 ? Math.round((totalSavings / compareAtSubtotal) * 100) : 0;

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD_INR;
  const isPrepaidFreeShipping = step === 'checkout' && paymentMethod === 'Razorpay';
  const shippingFee =
    subtotal === 0 || qualifiesFreeShipping || isPrepaidFreeShipping
      ? 0
      : STANDARD_SHIPPING_FEE_INR;
  const grandTotal = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_INR - subtotal);
  const progressRatio = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD_INR);

  const handleClose = () => {
    if (paymentBusy !== 'idle') return;
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedOrder(null);
      setGiftNote('');
      setNotifyResult({ pending: false, emailSent: false, whatsappSent: false });
    }
    setFormError('');
    setPaymentRetryAvailable(false);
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
      setFormError('Please provide a valid email address for your order invoice.');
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

  const finalizeCodOrder = () => {
    const orderNum = Math.floor(1050 + Math.random() * 8900);
    const invNum = Math.floor(1000 + Math.random() * 8999);
    const cleanMobile = mobile.replace(/\D/g, '');
    const cleanPin = pinCode.replace(/\D/g, '');

    const finalShippingFee =
      subtotal === 0 || qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE_INR;
    const finalGrandTotal = subtotal + finalShippingFee;

    const newOrder: Order = {
      id: `GLR-${orderNum}`,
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
        name: item.candle.name,
        variant: item.selectedFragrance,
        collection: item.candle.collection,
        unitPrice: item.candle.price,
        originalUnitPrice: item.candle.originalPrice,
        quantity: item.quantity,
        netWeight: item.candle.specs.netWeight,
        image: item.candle.image,
      })),
      subtotal,
      shippingFee: finalShippingFee,
      grandTotal: finalGrandTotal,
      paymentMethod: 'COD',
      paymentStatus: 'COD Pending',
      fulfillmentStatus: 'Pending',
      giftNote: giftNote.trim() || undefined,
    };

    onOrderCreated(newOrder);
    setConfirmedOrder(newOrder);
    setStep('confirmed');

    // Trigger automatic order forwarding to syedasgharkazmii@gmail.com (zero SMTP required)
    setNotifyResult({ pending: true, emailSent: false, whatsappSent: false });
    void fetch('/api/notify-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newOrder),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then(async (data: { emailSent?: boolean; whatsappSent?: boolean } | null) => {
        let emailSent = Boolean(data?.emailSent);
        if (!emailSent) {
          const direct = await forwardOrderEmailToGlorya(newOrder);
          emailSent = direct.sent;
        }
        setNotifyResult({
          pending: false,
          emailSent,
          whatsappSent: Boolean(data?.whatsappSent),
        });
      })
      .catch(async () => {
        const direct = await forwardOrderEmailToGlorya(newOrder);
        setNotifyResult({
          pending: false,
          emailSent: direct.sent,
          whatsappSent: false,
        });
      });
  };

  const completePaidOrder = (
    order: Order,
    emailSent?: boolean,
    whatsappSent?: boolean
  ) => {
    activePaymentCompletedRef.current = true;
    setPendingRzpSession(null);
    onOrderCreated(order);
    setConfirmedOrder(order);
    setFormError('');
    setPaymentBusy('idle');
    setPaymentRetryAvailable(false);
    setStep('confirmed');

    if (emailSent) {
      setNotifyResult({
        pending: false,
        emailSent: true,
        whatsappSent: Boolean(whatsappSent),
      });
    } else {
      // Forward verified paid order + product photos directly from browser to syedasgharkazmii@gmail.com
      setNotifyResult({
        pending: true,
        emailSent: false,
        whatsappSent: Boolean(whatsappSent),
      });
      void forwardOrderEmailToGlorya(order).then((direct) => {
        setNotifyResult({
          pending: false,
          emailSent: direct.sent,
          whatsappSent: Boolean(whatsappSent),
        });
      });
    }
  };

  const checkPendingOrderStatus = async (
    sessionOverride?: {
      internalOrderId: string;
      razorpayOrderId: string;
      orderToken: string;
    },
    fallbackReason?: string
  ) => {
    const target = sessionOverride ?? pendingRzpSession;
    if (!target || activePaymentCompletedRef.current) return;

    setPaymentBusy('reconciling');
    setFormError('');

    const recon = await reconcileRazorpayOrder(target);
    if (activePaymentCompletedRef.current) return;

    if (recon.ok && recon.paid && recon.order) {
      completePaidOrder(recon.order, recon.emailSent, recon.whatsappSent);
      return;
    }

    setPaymentBusy('idle');
    setPaymentRetryAvailable(true);

    if (recon.status === 'processing') {
      setFormError(
        'Your bank or UPI app is still processing the payment. Wait a few seconds and tap "Check Payment Status" before paying again.'
      );
      return;
    }

    const reasonText = recon.failureReason || fallbackReason;
    if (reasonText) {
      setFormError(
        `Payment could not be completed (${reasonText}). Your bag is saved — tap Retry Razorpay Payment whenever ready.`
      );
    } else {
      setFormError(
        'Payment was not completed before closing Razorpay. If money was debited, tap "Check Payment Status" — otherwise tap Retry Razorpay Payment.'
      );
    }
  };

  /**
   * Secure 3-Step Razorpay Checkout Flow with UPI/Mobile Recovery:
   * 1. Server calculates authoritative total in paise & creates Razorpay order
   * 2. Official Razorpay Standard Checkout modal captures payment (10-min timeout + in-modal retries)
   * 3. Server verifies HMAC-SHA256 signature + live capture, with automatic server reconciliation if modal closes early
   */
  const initiateRazorpayPayment = async () => {
    setFormError('');
    setPaymentRetryAvailable(false);
    setPaymentBusy('creating');
    activePaymentCompletedRef.current = false;

    const cleanMobile = mobile.replace(/\D/g, '');
    const cleanPin = pinCode.replace(/\D/g, '');

    try {
      // Step 1: Authoritative server-side order creation (no client prices sent)
      const orderRes = await createRazorpayOrder({
        items: items.map((item) => ({
          productId: item.candle.id,
          variant: item.selectedFragrance,
          quantity: item.quantity,
        })),
        customer: {
          fullName: fullName.trim(),
          mobile: cleanMobile,
          email: email.trim().toLowerCase(),
          street: street.trim(),
          city: city.trim(),
          state: stateName,
          pinCode: cleanPin,
        },
        giftNote: giftNote.trim() || undefined,
      });

      if (
        !orderRes.ok ||
        !orderRes.razorpayOrderId ||
        !orderRes.keyId ||
        !orderRes.internalOrderId
      ) {
        if (orderRes.code === 'RAZORPAY_NOT_CONFIGURED') {
          void fetchRazorpayStatus().then((fresh) => setRazorpayStatus(fresh));
        }
        setFormError(orderRes.error || 'Could not initialize Razorpay checkout.');
        setPaymentRetryAvailable(true);
        setPaymentBusy('idle');
        return;
      }

      // Live order created — ensure any previously cached unconfigured banner is cleared
      setRazorpayStatus((prev) => ({
        ok: true,
        configured: true,
        hasKeyId: true,
        hasKeySecret: true,
        hasWebhookSecret: prev?.hasWebhookSecret ?? prev?.webhookConfigured ?? false,
        keyMode: orderRes.keyId?.startsWith('rzp_live_') ? 'live' : 'test',
        mode: orderRes.keyId?.startsWith('rzp_live_') ? 'live' : 'test',
        maskedKeyId: prev?.maskedKeyId ?? null,
        webhookConfigured: prev?.webhookConfigured ?? false,
        missingKeys: [],
        vercelEnv: prev?.vercelEnv,
      }));

      const currentSession = orderRes.orderToken
        ? {
            internalOrderId: orderRes.internalOrderId,
            razorpayOrderId: orderRes.razorpayOrderId,
            orderToken: orderRes.orderToken,
          }
        : null;
      setPendingRzpSession(currentSession);

      // Step 2: Dynamically load official Razorpay Standard Checkout SDK
      const sdkLoaded = await loadRazorpayCheckoutScript();
      if (!sdkLoaded || !window.Razorpay) {
        setFormError(
          'Unable to load Razorpay Checkout right now. Please check your internet connection and retry.'
        );
        setPaymentRetryAvailable(true);
        setPaymentBusy('idle');
        return;
      }

      const internalOrderId = orderRes.internalOrderId;
      let handlerStarted = false;
      let lastFailureReason = '';

      const isHttps = window.location.protocol === 'https:';
      const rzp = new window.Razorpay({
        key: orderRes.keyId,
        amount: orderRes.amount ?? Math.round(grandTotal * 100),
        currency: orderRes.currency ?? 'INR',
        name: 'GLORYA Candles',
        description: `Order #${internalOrderId} — Handcrafted Candles`,
        ...(isHttps
          ? {
              image: `${window.location.origin}/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png`,
            }
          : {}),
        order_id: orderRes.razorpayOrderId,
        timeout: 600, // 10 minutes so UPI apps / bank OTPs never time out prematurely
        remember_customer: true,
        retry: {
          enabled: true,
          max_count: 4,
        },
        prefill: {
          name: fullName.trim(),
          email: email.trim().toLowerCase(),
          contact: cleanMobile,
        },
        notes: {
          internalOrderId,
        },
        theme: {
          color: '#064E3B',
        },
        modal: {
          escape: false,
          backdropclose: false,
          confirm_close: true,
          ondismiss: () => {
            if (handlerStarted || activePaymentCompletedRef.current) return;
            // Delay briefly in case Razorpay invokes handler immediately after closing on mobile UPI
            window.setTimeout(() => {
              if (handlerStarted || activePaymentCompletedRef.current) return;
              if (currentSession) {
                void checkPendingOrderStatus(currentSession, lastFailureReason || undefined);
              } else {
                setPaymentBusy('idle');
                setPaymentRetryAvailable(true);
                setFormError(
                  lastFailureReason
                    ? `Payment failed: ${lastFailureReason} Please try again.`
                    : 'Payment window was closed before completion. Your bag is saved — click Retry Payment whenever ready.'
                );
              }
            }, 650);
          },
        },
        handler: async (response) => {
          handlerStarted = true;
          setPaymentBusy('verifying');
          setFormError('');

          try {
            // Step 3: Mandatory server-side HMAC-SHA256 verification (with auto-retries)
            const verifyRes = await verifyRazorpayPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              internalOrderId,
              orderToken: orderRes.orderToken,
            });

            if (verifyRes.ok && verifyRes.verified && verifyRes.order) {
              completePaidOrder(verifyRes.order, verifyRes.emailSent, verifyRes.whatsappSent);
              return;
            }

            // Fallback: double-check directly with Razorpay via server reconciliation
            if (currentSession && (verifyRes.retryable || verifyRes.processing)) {
              const recon = await reconcileRazorpayOrder(currentSession);
              if (recon.ok && recon.paid && recon.order) {
                completePaidOrder(recon.order, recon.emailSent, recon.whatsappSent);
                return;
              }
            }

            setPaymentBusy('idle');
            setPaymentRetryAvailable(true);
            setFormError(
              verifyRes.error ||
                'Payment is still being confirmed with Razorpay. Tap "Check Payment Status" below before paying again.'
            );
          } catch {
            setPaymentBusy('idle');
            setPaymentRetryAvailable(true);
            setFormError(
              'Network interruption while verifying payment. Tap "Check Payment Status" below to confirm your order.'
            );
          }
        },
      });

      // Record bank/UPI decline reason without closing checkout state while Razorpay retry UI is open
      rzp.on('payment.failed', (failRes) => {
        const reason =
          failRes?.error?.description ||
          failRes?.error?.reason ||
          'Your bank or UPI provider declined the attempt.';
        lastFailureReason = reason;
      });

      setPaymentBusy('modal_open');
      rzp.open();
    } catch {
      setPaymentBusy('idle');
      setPaymentRetryAvailable(true);
      setFormError('Unable to start Razorpay checkout. Please try again.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentBusy !== 'idle') return;
    if (!onlinePaymentEnabled && !codPaymentEnabled) {
      setFormError('No payment methods are currently enabled. Please contact GLORYA support.');
      return;
    }
    if (!validateIndianAddress()) return;

    if (paymentMethod === 'Razorpay') {
      void initiateRazorpayPayment();
    } else {
      finalizeCodOrder();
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
              <span className="text-[#064E3B]">Razorpay &amp; COD Available</span>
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
                        Complimentary Pan-India courier delivery unlocked on all payment modes.
                      </span>
                    ) : (
                      <span>
                        <strong className="text-[#064E3B]">Free shipping on Prepaid (Razorpay)</strong> · Add{' '}
                        <strong className="tabular-nums">{formatINR(remainingForFreeShipping)}</strong> for free COD shipping.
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
                      Explore handcrafted festive candles starting at ₹299 with 30% OFF sitewide.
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

                            <div className="text-right">
                              {candle.originalPrice && candle.originalPrice > candle.price && (
                                <span className="block text-[11px] text-[#171717]/60 line-through tabular-nums">
                                  {formatINR(candle.originalPrice * quantity)}
                                </span>
                              )}
                              <span className="text-sm font-semibold text-[#171717] tabular-nums">
                                {formatINR(candle.price * quantity)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Optional Complimentary Holiday Gift Note */}
                {items.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#171717]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label
                        htmlFor="holiday-gift-note"
                        className="font-sans text-[11px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase"
                      >
                        Free Holiday Gift Note (Optional)
                      </label>
                      <span className="font-sans text-[10px] text-[#171717]">
                        Handwritten card included
                      </span>
                    </div>
                    <textarea
                      id="holiday-gift-note"
                      rows={2}
                      maxLength={220}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Warm wishes for a joyful Christmas & winter season..."
                      className="w-full px-3 py-2.5 text-xs bg-[#FFFFFF] border border-[#171717] text-[#171717] placeholder:text-[#171717]/50 focus:border-[#064E3B] focus:outline-none resize-none"
                    />
                  </div>
                )}
              </div>

              {items.length > 0 && (
                <div className="p-5 sm:p-6 bg-[#D8C3A5] border-t border-[#171717] space-y-4 shrink-0">
                  {totalSavings > 0 && (
                    <div className="px-3.5 py-2.5 bg-[#FFFFFF] border border-[#171717] flex items-center justify-between gap-2 text-xs">
                      <span className="font-sans font-semibold tracking-[0.06em] text-[#064E3B] uppercase">
                        Holiday Savings Applied
                      </span>
                      <span className="font-sans font-semibold text-[#064E3B] tabular-nums">
                        You saved {formatINR(totalSavings)} ({savingsPercent}% OFF)
                      </span>
                    </div>
                  )}

                  <div className="space-y-2 text-sm text-[#171717]">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="tabular-nums">{formatINR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pan-India Shipping</span>
                      <span className="tabular-nums text-right">
                        {qualifiesFreeShipping
                          ? 'Complimentary'
                          : 'Free on Prepaid · ₹150 COD'}
                      </span>
                    </div>
                    <div className="pt-2.5 border-t border-[#171717] flex justify-between font-semibold">
                      <span>Estimated Total</span>
                      <span className="tabular-nums">{formatINR(subtotal)}</span>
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

          {/* STEP 2: INDIAN DELIVERY FORM + RAZORPAY / COD */}
          {step === 'checkout' && (
            <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
              <div ref={formScrollRef} className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
                <div className="p-4 bg-[#D8C3A5] border border-[#171717] space-y-1.5 text-xs text-[#171717]">
                  <div className="flex items-center justify-between">
                    <span>
                      {totalCount} handcrafted {totalCount === 1 ? 'candle' : 'candles'} ·{' '}
                      {shippingFee === 0 ? 'Free Shipping' : `+ ${formatINR(shippingFee)} COD`}
                    </span>
                    <span className="font-semibold tabular-nums">Total {formatINR(grandTotal)}</span>
                  </div>
                  {totalSavings > 0 && (
                    <p className="font-semibold text-[#064E3B] tabular-nums">
                      You saved {formatINR(totalSavings)} ({savingsPercent}% OFF)
                    </p>
                  )}
                  {giftNote.trim() && (
                    <p className="pt-1.5 border-t border-[#171717]/30 italic text-[#171717]">
                      Gift Note: &ldquo;{giftNote.trim()}&rdquo;
                    </p>
                  )}
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#D8C3A5] border border-[#171717] text-xs font-medium text-[#171717] space-y-2"
                  >
                    <p className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" strokeWidth={1.6} />
                      <span>{formError}</span>
                    </p>
                    {paymentRetryAvailable && paymentMethod === 'Razorpay' && (
                      <div className="flex flex-wrap items-center gap-2">
                        {pendingRzpSession && (
                          <button
                            type="button"
                            onClick={() => void checkPendingOrderStatus()}
                            disabled={paymentBusy !== 'idle'}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-[11px] font-semibold tracking-[0.08em] uppercase cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF]"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.6} />
                            <span>Check Payment Status</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => void initiateRazorpayPayment()}
                          disabled={paymentBusy !== 'idle'}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#064E3B] text-[#FFFFFF] text-[11px] font-semibold tracking-[0.08em] uppercase cursor-pointer hover:bg-[#171717]"
                        >
                          <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.6} />
                          <span>Retry Razorpay Payment</span>
                        </button>
                      </div>
                    )}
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
                    placeholder="Your Full Name"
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
                        placeholder="10-digit mobile"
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
                      placeholder="you@example.com"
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

                {/* Payment Method Selector: Razorpay Online vs COD */}
                <div className="pt-2 space-y-3">
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#064E3B]">
                    PAYMENT METHOD
                  </p>
                  <div className="grid grid-cols-1 gap-2.5">
                    {onlinePaymentEnabled && (
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentMethod('Razorpay');
                          setFormError('');
                          void fetchRazorpayStatus().then((fresh) => setRazorpayStatus(fresh));
                        }}
                        aria-pressed={paymentMethod === 'Razorpay'}
                        className={`min-h-[64px] p-3.5 text-left border cursor-pointer transition-colors ${
                          paymentMethod === 'Razorpay'
                            ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#D8C3A5]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em]">
                            <ShieldCheck className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                            <span>PAY ONLINE VIA RAZORPAY</span>
                          </span>
                          <span
                            className={`text-[10px] font-semibold tracking-[0.08em] uppercase px-2 py-0.5 border ${
                              paymentMethod === 'Razorpay'
                                ? 'border-[#D8C3A5] text-[#D8C3A5]'
                                : 'border-[#064E3B] text-[#064E3B]'
                            }`}
                          >
                            Free Shipping
                          </span>
                        </div>
                        <span
                          className={`block mt-1 text-[11px] ${
                            paymentMethod === 'Razorpay' ? 'text-[#D8C3A5]' : 'text-[#171717]'
                          }`}
                        >
                          UPI, Credit/Debit Cards, NetBanking &amp; Wallets · Verified Secure Checkout
                        </span>
                      </button>
                    )}

                    {codPaymentEnabled && (
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentMethod('COD');
                          setFormError('');
                        }}
                        aria-pressed={paymentMethod === 'COD'}
                        className={`min-h-[58px] p-3.5 text-left border cursor-pointer transition-colors ${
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
                          Pay on doorstep arrival{qualifiesFreeShipping ? ' · Complimentary shipping' : ` · +${formatINR(STANDARD_SHIPPING_FEE_INR)} COD fee`}
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Customer-safe notice if online gateway is not yet active on the server */}
                  {paymentMethod === 'Razorpay' && razorpayStatus && !razorpayStatus.configured && (
                    <div className="p-3.5 bg-[#D8C3A5] border border-[#171717] text-xs space-y-1.5 text-[#171717]">
                      <p className="font-semibold text-[#064E3B] uppercase tracking-[0.08em] text-[11px]">
                        Online Checkout Initializing
                      </p>
                      <p className="leading-relaxed">
                        Online payment is currently being activated by the store.
                        {codPaymentEnabled
                          ? ' You can switch to Cash on Delivery (COD) right now to complete your order without delay.'
                          : ' Please try again shortly.'}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Sticky Bottom Place Order CTA */}
              <div className="sticky bottom-0 px-4 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] lg:p-6 bg-[#D8C3A5] border-t border-[#171717] shrink-0 space-y-2.5">
                {formError && (
                  <p
                    role="alert"
                    className="px-3 py-2 bg-[#FFFFFF] border border-[#171717] text-[11px] font-medium text-[#171717] leading-snug"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={paymentBusy !== 'idle'}
                  className="w-full min-h-[48px] px-4 lg:px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.08em] lg:tracking-[0.1em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#171717] disabled:opacity-70 transition-colors tabular-nums inline-flex items-center justify-center gap-2"
                >
                  {paymentBusy !== 'idle' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                      <span>
                        {paymentBusy === 'creating'
                          ? 'Creating Secure Razorpay Order...'
                          : paymentBusy === 'modal_open'
                          ? 'Complete Payment in Razorpay...'
                          : paymentBusy === 'reconciling'
                          ? 'Checking Payment Status with Razorpay...'
                          : 'Verifying Payment with Razorpay...'}
                      </span>
                    </>
                  ) : paymentMethod === 'Razorpay' ? (
                    <>
                      <span className="lg:hidden">PAY NOW — {formatINR(grandTotal)}</span>
                      <span className="hidden lg:inline">
                        PAY NOW WITH RAZORPAY · {formatINR(grandTotal)}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="lg:hidden">PLACE ORDER — {formatINR(grandTotal)}</span>
                      <span className="hidden lg:inline">
                        PLACE COD ORDER · {formatINR(grandTotal)}
                      </span>
                    </>
                  )}
                </button>

                {paymentBusy === 'modal_open' && (
                  <button
                    type="button"
                    onClick={() => {
                      if (pendingRzpSession) {
                        void checkPendingOrderStatus(pendingRzpSession);
                      } else {
                        setPaymentBusy('idle');
                        setPaymentRetryAvailable(true);
                        setFormError(
                          'Payment reset. If the Razorpay window did not appear, check popup blockers or click Pay Now again.'
                        );
                      }
                    }}
                    className="w-full text-center text-[11px] font-medium text-[#171717] underline underline-offset-2 cursor-pointer hover:text-[#064E3B]"
                  >
                    Already paid or window closed? Check status / retry
                  </button>
                )}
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
                      {confirmedOrder.paymentMethod === 'Razorpay'
                        ? `Paid via Razorpay (${confirmedOrder.paymentStatus})`
                        : confirmedOrder.paymentMethod === 'PhonePe'
                        ? 'Paid via PhonePe'
                        : 'Cash on Delivery (COD Pending)'}
                    </dd>
                  </div>
                  {confirmedOrder.razorpayPaymentId && (
                    <div className="flex justify-between gap-4">
                      <dt>Razorpay Payment ID</dt>
                      <dd className="font-medium tabular-nums">{confirmedOrder.razorpayPaymentId}</dd>
                    </div>
                  )}
                  {confirmedOrder.razorpayOrderId && (
                    <div className="flex justify-between gap-4">
                      <dt>Razorpay Order ID</dt>
                      <dd className="font-medium tabular-nums">{confirmedOrder.razorpayOrderId}</dd>
                    </div>
                  )}
                  {!confirmedOrder.razorpayPaymentId && confirmedOrder.transactionId && (
                    <div className="flex justify-between gap-4">
                      <dt>Transaction ID</dt>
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
                  {confirmedOrder.giftNote && (
                    <div className="flex justify-between gap-4">
                      <dt className="shrink-0">Holiday Gift Note</dt>
                      <dd className="text-right italic">
                        &ldquo;{confirmedOrder.giftNote}&rdquo;
                      </dd>
                    </div>
                  )}
                  <div className="pt-3 border-t border-[#171717] flex justify-between text-sm font-semibold">
                    <dt>Grand Total</dt>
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
                        ? `Sending order alert to ${GLORYA_ORDER_EMAILS_DISPLAY} & WhatsApp (${GLORYA_WHATSAPP_DISPLAY})...`
                        : notifyResult.emailSent && notifyResult.whatsappSent
                          ? `Order confirmation sent to ${GLORYA_ORDER_EMAILS_DISPLAY} and WhatsApp (${GLORYA_WHATSAPP_DISPLAY}).`
                          : notifyResult.emailSent
                            ? `Email confirmation sent to ${GLORYA_ORDER_EMAILS_DISPLAY}. Tap below to share your receipt on WhatsApp (${GLORYA_WHATSAPP_DISPLAY}).`
                            : `Confirm your order receipt directly with our studio on WhatsApp (${GLORYA_WHATSAPP_DISPLAY}) or via ${GLORYA_ORDER_EMAILS_DISPLAY}.`}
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

                <div className="mt-4 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => downloadOrderInvoicePdf(confirmedOrder)}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold tracking-[0.08em] text-[#171717] hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] cursor-pointer transition-colors"
                  >
                    <Download className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                    <span>DOWNLOAD PDF INVOICE</span>
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => onViewInvoice(confirmedOrder)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 bg-[#FFFFFF] border border-[#171717] text-xs font-medium tracking-[0.06em] text-[#171717] hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] cursor-pointer transition-colors"
                    >
                      <FileText className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
                      <span>VIEW ORDER INVOICE</span>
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
    </>
  );
}
