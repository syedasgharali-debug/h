import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  FileText,
  Loader2,
  Mail,
  MapPin,
  PackageSearch,
  Phone,
} from 'lucide-react';
import { formatINR } from '../data/candles';
import { formatOrderDate, Order, TRACKING_STAGES } from '../data/orders';
import { ContactInquiry, SiteContentConfig } from '../data/storeState';
import {
  GLORYA_SOCIAL_HANDLE,
  GLORYA_SOCIAL_LINKS,
  GLORYA_WHATSAPP_NUMBER,
  INSTAGRAM_URL,
  InstagramIcon,
  SocialPlatformIcon,
  WHATSAPP_CONCIERGE_URL,
  WhatsAppIcon,
} from './SocialIcons';

/* ============================================================================
 * 1. DEDICATED TRACK MY ORDER PAGE (/track-order)
 * ========================================================================== */
export function TrackOrderPage({
  orders,
  onViewInvoice,
  onNavigateAccount,
  onBack,
}: {
  orders: Order[];
  onViewInvoice: (order: Order) => void;
  onNavigateAccount: () => void;
  onBack: () => void;
}) {
  const [orderIdInput, setOrderIdInput] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [lookupError, setLookupError] = useState('');
  const [matchedOrder, setMatchedOrder] = useState<Order | null>(null);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError('');
    const normalizedId = orderIdInput.trim().toUpperCase().replace(/^#/, '');
    const normalizedContact = contactInput.trim().toLowerCase();

    const found = orders.find((order) => {
      const idMatch = order.id.toUpperCase().replace(/^#/, '') === normalizedId;
      if (!idMatch) return false;
      if (!normalizedContact) return true;
      return (
        order.customerEmail.toLowerCase() === normalizedContact ||
        order.shipping.mobile.replace(/\D/g, '') === normalizedContact.replace(/\D/g, '')
      );
    });

    if (!found) {
      setMatchedOrder(null);
      setLookupError(
        'No matching order found. Please check your Order ID (e.g., GLR-XXXX) and registered email or 10-digit mobile number.'
      );
      return;
    }

    setMatchedOrder(found);
  };

  const activeStageIdx = matchedOrder
    ? TRACKING_STAGES.findIndex((s) => s.status === matchedOrder.fulfillmentStatus)
    : -1;

  return (
    <div className="bg-[#D8C3A5] text-[#171717] min-h-[75vh] pb-16">
      <div className="bg-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-2 flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] inline-flex items-center gap-2 font-semibold text-[#171717] hover:text-[#064E3B] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            <span className="tracking-[0.06em]">Back to Storefront</span>
          </button>
          <span className="font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
            ORDER TRACKING
          </span>
        </div>
      </div>

      <section className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 space-y-8">
        <div className="bg-[#FFFFFF] border border-[#171717]">
          <div className="p-6 sm:p-8 lg:p-10 border-b border-[#171717]">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              <PackageSearch className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              <span>PAN-INDIA COURIER STATUS</span>
            </p>
            <h1 className="mt-2 font-serif font-semibold text-3xl sm:text-5xl tracking-tight text-[#171717]">
              Track Your GLORYA Order
            </h1>
            <p className="mt-3 font-sans text-sm leading-relaxed text-[#171717] max-w-[58ch]">
              Enter your GLORYA Order ID and email address (or registered 10-digit mobile) to check
              real-time atelier packing and courier dispatch status.
            </p>
          </div>

          <form onSubmit={handleTrackSubmit} className="p-6 sm:p-8 lg:p-10 space-y-5">
            {lookupError && (
              <div
                role="alert"
                className="p-4 bg-[#D8C3A5] border border-[#171717] text-xs font-semibold text-[#171717]"
              >
                {lookupError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="track-order-id"
                  className="block text-xs font-semibold text-[#171717] mb-1.5"
                >
                  Order ID <span aria-hidden="true">*</span>
                </label>
                <input
                  id="track-order-id"
                  type="text"
                  required
                  value={orderIdInput}
                  onChange={(e) => setOrderIdInput(e.target.value)}
                  placeholder="GLR-XXXX"
                  className="w-full min-h-[46px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] uppercase tabular-nums focus:border-[#064E3B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="track-contact"
                  className="block text-xs font-semibold text-[#171717] mb-1.5"
                >
                  Email Address or Mobile Number <span aria-hidden="true">*</span>
                </label>
                <input
                  id="track-contact"
                  type="text"
                  required
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="you@example.com or 10-digit mobile"
                  className="w-full min-h-[46px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="min-h-[48px] px-7 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
              >
                <span>Track Shipment</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onNavigateAccount}
                className="min-h-[44px] px-4 text-xs font-semibold tracking-[0.06em] text-[#064E3B] hover:text-[#171717] underline underline-offset-4 cursor-pointer text-left sm:text-right"
              >
                Signed in? View all orders in My Account →
              </button>
            </div>
          </form>
        </div>

        {matchedOrder && (
          <article className="bg-[#FFFFFF] border border-[#171717]">
            <div className="p-5 sm:p-6 bg-[#D8C3A5] border-b border-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] text-[#064E3B] tabular-nums">
                  ORDER {matchedOrder.id} · {formatOrderDate(matchedOrder.createdAt)}
                </p>
                <p className="mt-1 font-serif font-semibold text-2xl text-[#171717]">
                  {matchedOrder.shipping.fullName} — {matchedOrder.shipping.city},{' '}
                  {matchedOrder.shipping.state}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-serif font-semibold text-2xl text-[#171717] tabular-nums">
                  {formatINR(matchedOrder.grandTotal)}
                </span>
                <button
                  type="button"
                  onClick={() => onViewInvoice(matchedOrder)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold tracking-[0.08em] text-[#171717] hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] cursor-pointer transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span>VIEW GST INVOICE</span>
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              {matchedOrder.fulfillmentStatus === 'Cancelled' ? (
                <div className="p-4 bg-[#D8C3A5] border border-[#171717] text-xs font-semibold">
                  This order has been cancelled. Contact our studio concierge on WhatsApp for
                  assistance.
                </div>
              ) : (
                <ol className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 border border-[#171717] divide-y sm:divide-y-0 sm:divide-x divide-[#171717]">
                  {TRACKING_STAGES.map((stage, idx) => {
                    const isCompleted = idx <= activeStageIdx;
                    const isCurrent = idx === activeStageIdx;
                    return (
                      <li
                        key={stage.status}
                        className={`p-4 flex flex-col justify-between gap-2 ${
                          isCurrent
                            ? 'bg-[#064E3B] text-[#FFFFFF]'
                            : isCompleted
                            ? 'bg-[#D8C3A5] text-[#171717]'
                            : 'bg-[#FFFFFF] text-[#171717]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold tabular-nums">0{idx + 1}</span>
                          {isCompleted && <Check className="w-3.5 h-3.5" strokeWidth={1.75} />}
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

              {(matchedOrder.courierName || matchedOrder.trackingNumber) && (
                <div className="mt-5 p-4 bg-[#D8C3A5] border border-[#171717] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                      COURIER &amp; TRACKING DETAILS
                    </p>
                    <p className="mt-0.5 font-semibold text-[#171717]">
                      {matchedOrder.courierName || 'GLORYA Courier Partner'}
                      {matchedOrder.trackingNumber ? ` · AWB ${matchedOrder.trackingNumber}` : ''}
                    </p>
                  </div>
                  <span className="font-semibold text-[#064E3B] uppercase tracking-[0.08em]">
                    {matchedOrder.fulfillmentStatus}
                  </span>
                </div>
              )}

              <div className="mt-4 p-4 bg-[#FFFFFF] border border-[#171717] flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                    PAYMENT VERIFICATION
                  </p>
                  <p className="mt-0.5 font-semibold text-[#171717]">
                    {matchedOrder.paymentMethod === 'Razorpay'
                      ? `Razorpay (${matchedOrder.paymentStatus})`
                      : matchedOrder.paymentMethod === 'PhonePe'
                      ? `PhonePe (${matchedOrder.paymentStatus})`
                      : `Cash on Delivery (${matchedOrder.paymentStatus})`}
                  </p>
                </div>
                {(matchedOrder.razorpayPaymentId || matchedOrder.razorpayOrderId) && (
                  <div className="sm:text-right text-[11px] tabular-nums text-[#171717]">
                    {matchedOrder.razorpayPaymentId && (
                      <p>
                        Payment ID: <strong>{matchedOrder.razorpayPaymentId}</strong>
                      </p>
                    )}
                    {matchedOrder.razorpayOrderId && (
                      <p>Order Ref: {matchedOrder.razorpayOrderId}</p>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-5 border-t border-[#171717]">
                <p className="text-[11px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                  Items in Shipment
                </p>
                <ul className="mt-2 divide-y divide-[#D8C3A5]">
                  {matchedOrder.items.map((item) => (
                    <li
                      key={`${matchedOrder.id}-${item.candleId}-${item.name}`}
                      className="py-2.5 flex items-center justify-between text-xs"
                    >
                      <span>
                        <strong className="tabular-nums">{item.quantity}×</strong> {item.name}
                      </span>
                      <span className="font-semibold tabular-nums">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        )}
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. CONTACT US PAGE (/contact)
 * Validated form with honeypot spam guard, loading state, real persistence
 * into Admin Inquiries Inbox + optional webhook dispatch, FAQs & order support
 * ========================================================================== */
const CONTACT_FAQS = [
  {
    q: 'How long does Pan-India shipping take and what are the charges?',
    a: 'Orders of ₹3,000 and above receive complimentary insured Pan-India delivery. Orders below ₹3,000 carry a flat ₹199 courier charge. In-stock candles dispatch from Raipur within 2–3 business days.',
  },
  {
    q: 'Do you accept custom orders for weddings, Diwali hampers, or corporate gifting?',
    a: 'Yes. Use the contact form or reach our studio directly on WhatsApp with your quantity, preferred scent notes (Lavender, Rose, Vanilla, Pine, Sandalwood), and delivery city for a tailored atelier quote.',
  },
  {
    q: 'What wax and wicks are used in GLORYA candles?',
    a: 'GLORYA pours clean-burning soy and botanical wax blends paired with unbleached braided cotton wicks or crackling wooden wicks, depending on the vessel or sculptural form.',
  },
  {
    q: 'What payment methods and invoices do you support?',
    a: 'We support Razorpay (UPI / QR / Cards / NetBanking) and Cash on Delivery across serviceable Indian PIN codes. Every order includes an itemized downloadable order invoice.',
  },
  {
    q: 'What if a candle arrives damaged in transit?',
    a: 'Share unboxing photos with your Order ID via WhatsApp or this contact form within 48 hours of delivery and our studio will arrange a complimentary replacement.',
  },
] as const;

export function ContactPage({
  siteContent,
  onSubmitInquiry,
  onNavigateHome,
  onNavigateTrackOrder,
}: {
  siteContent: SiteContentConfig;
  onSubmitInquiry: (payload: {
    fullName: string;
    email: string;
    subject: string;
    message: string;
  }) => Promise<{ ok: boolean; inquiry?: ContactInquiry; error?: string }>;
  onNavigateHome: () => void;
  onNavigateTrackOrder: () => void;
}) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Product & Fragrance Enquiry');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Hidden anti-spam field
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState<ContactInquiry | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Silent honeypot rejection for bots
    if (honeypot.trim().length > 0) {
      setErrorMsg('Submission blocked by spam verification.');
      return;
    }

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 2) {
      setErrorMsg('Please select or enter a subject.');
      return;
    }
    if (message.trim().length < 2) {
      setErrorMsg('Please enter your message so our studio can assist you.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await onSubmitInquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      if (!result.ok || !result.inquiry) {
        setErrorMsg(result.error ?? 'Unable to record your inquiry right now. Please try again.');
        return;
      }
      setSubmittedInquiry(result.inquiry);
      setFullName('');
      setEmail('');
      setMessage('');
    } catch {
      setErrorMsg('An unexpected error occurred while submitting your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#D8C3A5] text-[#171717] pb-16 min-h-[75vh]">
      <div className="bg-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3 flex items-center justify-between text-xs">
          <nav aria-label="Breadcrumb" className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase flex items-center gap-2">
            <button type="button" onClick={onNavigateHome} className="hover:text-[#064E3B] cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#064E3B]">Contact Us</span>
          </nav>
          <span className="font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
            CLIENT CONCIERGE
          </span>
        </div>
      </div>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#171717] bg-[#FFFFFF]">
          {/* Left: Verified Atelier Contact Info */}
          <div className="lg:col-span-5 p-6 sm:p-10 bg-[#FFFFFF] border-b lg:border-b-0 lg:border-r border-[#171717] flex flex-col justify-between gap-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
                GLORYA ATELIER INDIA
              </p>
              <h1 className="mt-2 font-serif font-semibold text-4xl sm:text-5xl tracking-tight leading-[1.08] text-[#171717]">
                Contact Our Studio
              </h1>
              <p className="mt-4 font-sans text-sm leading-[1.8] text-[#171717]">
                Reach our Raipur studio for bespoke Diwali and wedding gifting, wholesale inquiries,
                fragrance recommendations, or order assistance.
              </p>

              <dl className="mt-8 space-y-4 border-t border-[#171717] pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#064E3B] mt-1 shrink-0" strokeWidth={1.6} />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                      Studio Address
                    </dt>
                    <dd className="mt-0.5 text-sm text-[#171717]">{siteContent.contactAddress}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#064E3B] mt-1 shrink-0" strokeWidth={1.6} />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                      Official Email
                    </dt>
                    <dd className="mt-0.5 text-sm text-[#171717]">
                      <a
                        href={`mailto:${siteContent.contactEmail}`}
                        className="underline underline-offset-4 hover:text-[#064E3B]"
                      >
                        {siteContent.contactEmail}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#064E3B] mt-1 shrink-0" strokeWidth={1.6} />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                      WhatsApp &amp; Phone Concierge
                    </dt>
                    <dd className="mt-0.5 text-sm text-[#171717] tabular-nums">
                      <a
                        href={`tel:+${siteContent.contactPhone.replace(/\D/g, '') || GLORYA_WHATSAPP_NUMBER}`}
                        className="underline underline-offset-4 hover:text-[#064E3B]"
                      >
                        {siteContent.contactPhone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#064E3B] mt-1 shrink-0" strokeWidth={1.6} />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.1em] text-[#064E3B] uppercase">
                      Atelier Hours
                    </dt>
                    <dd className="mt-0.5 text-sm text-[#171717]">{siteContent.contactHours}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="pt-6 border-t border-[#171717] space-y-3">
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={WHATSAPP_CONCIERGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.08em] inline-flex items-center gap-2 hover:bg-[#171717] hover:border-[#171717] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Concierge</span>
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.08em] inline-flex items-center gap-2 hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 shrink-0" />
                  <span>{GLORYA_SOCIAL_HANDLE}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {GLORYA_SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[36px] px-3 bg-[#D8C3A5] border border-[#171717] text-[11px] font-semibold text-[#171717] inline-flex items-center gap-1.5 hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors"
                  >
                    <SocialPlatformIcon platform={social.id} className="w-3.5 h-3.5" />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Validated Functional Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-10 bg-[#FFFFFF]">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
              WRITE TO US
            </p>
            <h2 className="mt-1.5 font-serif font-semibold text-3xl tracking-tight text-[#171717]">
              Send an Atelier Note
            </h2>
            <p className="mt-1.5 text-xs text-[#171717]">
              Fields marked with <span className="font-semibold">*</span> are required. Every
              submission is logged directly into our studio inquiry desk.
            </p>

            {submittedInquiry ? (
              <div className="mt-6 p-6 bg-[#D8C3A5] border border-[#171717] space-y-4">
                <div className="flex items-start gap-2.5 text-[#064E3B]">
                  <Check className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div>
                    <p className="text-sm font-semibold text-[#171717]">
                      Thank you, {submittedInquiry.fullName}. Your inquiry has been logged.
                    </p>
                    <p className="mt-1 text-xs font-semibold tracking-[0.1em] text-[#064E3B] tabular-nums">
                      REFERENCE ID: {submittedInquiry.id}
                    </p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[#171717]">
                  Your message regarding <strong>{submittedInquiry.subject}</strong> has been
                  recorded in the GLORYA Studio Inbox. For urgent delivery updates, you may also
                  message us on WhatsApp quoting your reference ID.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedInquiry(null)}
                    className="min-h-[42px] px-5 bg-[#FFFFFF] border border-[#171717] text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
                  >
                    Send Another Note
                  </button>
                  <a
                    href={`https://wa.me/${GLORYA_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      `Hello GLORYA, following up on inquiry ${submittedInquiry.id} (${submittedInquiry.subject}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] px-5 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center hover:bg-[#171717] hover:border-[#171717] transition-colors"
                  >
                    Follow Up on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#D8C3A5] border border-[#171717] text-xs font-semibold text-[#171717]"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Honeypot Spam Trap (hidden from real users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave blank</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#171717] mb-1.5"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Rhea Deshmukh"
                      className="w-full min-h-[46px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#171717] mb-1.5"
                    >
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rhea@example.in"
                      className="w-full min-h-[46px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#171717] mb-1.5"
                  >
                    Subject <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 text-sm font-medium bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                  >
                    <option value="Product & Fragrance Enquiry">Product &amp; Fragrance Enquiry</option>
                    <option value="Wedding & Bulk Gifting">Wedding &amp; Bulk Gifting</option>
                    <option value="Corporate & Festive Hampers">Corporate &amp; Festive Hampers</option>
                    <option value="Order & Delivery Support">Order &amp; Delivery Support</option>
                    <option value="Wholesale & Stockists">Wholesale &amp; Stockists</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#171717] mb-1.5"
                  >
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your fragrance preference, order number, or event gifting requirements..."
                    className="w-full p-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[48px] px-7 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] disabled:opacity-70 transition-colors"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <span>Send Message</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Order Assistance & Frequently Asked Questions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-[#064E3B] text-[#FFFFFF] border border-[#171717] p-6 sm:p-8 space-y-4">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D8C3A5] uppercase">
              ORDER ASSISTANCE
            </p>
            <h2 className="font-serif font-semibold text-3xl text-[#FFFFFF]">
              Looking for an Existing Shipment?
            </h2>
            <p className="text-sm leading-relaxed text-[#D8C3A5]">
              Check real-time packing and Pan-India dispatch milestones or download your order
              invoice instantly using your Order ID.
            </p>
            <button
              type="button"
              onClick={onNavigateTrackOrder}
              className="w-full min-h-[46px] px-5 bg-[#FFFFFF] border border-[#FFFFFF] text-[#171717] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#D8C3A5] hover:border-[#D8C3A5] transition-colors"
            >
              <span>Track My Order</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#171717] p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="mt-1.5 font-serif font-semibold text-3xl text-[#171717]">
              Client Care &amp; Studio Answers
            </h2>

            <div className="mt-5 divide-y divide-[#171717] border-y border-[#171717]">
              {CONTACT_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[52px] py-3.5 text-left flex items-center justify-between gap-4 font-serif font-semibold text-xl text-[#171717] hover:text-[#064E3B] cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[#064E3B]' : ''
                        }`}
                        strokeWidth={1.75}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 font-sans text-sm leading-[1.8] text-[#171717]">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
