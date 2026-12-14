import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, Download, Printer, X } from 'lucide-react';
import { formatINR } from '../data/candles';
import {
  calculateGstBreakdown,
  calculateOrderSavings,
  formatOrderDate,
  Order,
} from '../data/orders';
import { downloadOrderInvoicePdf } from '../utils/invoicePdf';
import { GLORYA_ORDER_EMAIL, GLORYA_WHATSAPP_DISPLAY } from './SocialIcons';

interface InvoiceModalProps {
  order: Order | null;
  onClose: () => void;
}

export function InvoiceModal({ order, onClose }: InvoiceModalProps) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  // Mark body while invoice modal is open so @media print hides the entire storefront/catalog
  useEffect(() => {
    if (!order) return;
    document.body.classList.add('invoice-modal-open');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('invoice-modal-open');
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [order, onClose]);

  if (!order) return null;

  const gst = calculateGstBreakdown(order.subtotal);
  const { compareAtSubtotal, discountSavings, discountPercent } =
    calculateOrderSavings(order);

  const handleDownloadPdf = () => {
    downloadOrderInvoicePdf(order);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2400);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopySummary = async () => {
    const itemLines = order.items
      .map(
        (item) =>
          `• ${item.quantity}× ${item.name}${item.variant ? ` (${item.variant})` : ''} — ${formatINR(item.unitPrice * item.quantity)}`
      )
      .join('\n');

    const summary = [
      `GLORYA — Official Order Receipt`,
      `Receipt / Invoice: ${order.invoiceNumber}`,
      `Order ID: #${order.id}`,
      `Date: ${formatOrderDate(order.createdAt)}`,
      `Status: ${order.fulfillmentStatus}`,
      order.courierName || order.trackingNumber
        ? `Tracking: ${[order.courierName, order.trackingNumber].filter(Boolean).join(' · ')}`
        : null,
      ``,
      `Customer: ${order.shipping.fullName} (+91 ${order.shipping.mobile})`,
      `Address: ${order.shipping.street}, ${order.shipping.city}, ${order.shipping.state} - ${order.shipping.pinCode}`,
      ``,
      `Items:`,
      itemLines,
      ``,
      discountSavings > 0
        ? `Holiday Savings (${discountPercent}% OFF): -${formatINR(discountSavings)}`
        : null,
      `Subtotal (Incl. 18% GST): ${formatINR(order.subtotal)}`,
      `Shipping: ${order.shippingFee === 0 ? 'Complimentary' : formatINR(order.shippingFee)}`,
      `Grand Total: ${formatINR(order.grandTotal)}`,
      `Payment: ${order.paymentMethod} (${order.paymentStatus})`,
      order.razorpayPaymentId ? `Razorpay Payment ID: ${order.razorpayPaymentId}` : null,
      order.razorpayOrderId ? `Razorpay Order ID: ${order.razorpayOrderId}` : null,
      order.giftNote ? `Holiday Gift Note: "${order.giftNote}"` : null,
      ``,
      `Thank you for shopping with GLORYA Candles (${GLORYA_WHATSAPP_DISPLAY})`,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return createPortal(
    <div
      className="print-invoice-root fixed inset-0 z-[60] bg-[#171717]/45 overflow-y-auto p-3 sm:p-6 flex items-start justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Tax Invoice and Receipt ${order.invoiceNumber}`}
    >
      <div className="print-invoice-sheet w-full max-w-3xl bg-[#FFFFFF] text-[#171717] border border-[#171717] my-4">
        {/* Action Toolbar (Hidden when printing) */}
        <div className="no-print px-5 sm:px-8 py-4 bg-[#D8C3A5] border-b border-[#171717] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-semibold tracking-[0.1em] text-[#171717] tabular-nums">
            TAX INVOICE &amp; RECEIPT · {order.invoiceNumber}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopySummary}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.06em] cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#064E3B]" strokeWidth={1.8} />
                  <span>COPIED SUMMARY</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>COPY SUMMARY</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.08em] cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors whitespace-nowrap"
            >
              {downloaded ? (
                <>
                  <Check className="w-3.5 h-3.5" strokeWidth={1.8} />
                  <span>INVOICE PDF SAVED</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>DOWNLOAD PDF INVOICE</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.06em] cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>PRINT</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close receipt"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center bg-[#FFFFFF] border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF] cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Printable Invoice & Receipt Sheet */}
        <div className="p-6 sm:p-10 space-y-7">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-[#171717]">
            <div>
              <img
                src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
                alt="GLORYA Candle"
                referrerPolicy="no-referrer"
                className="h-[52px] w-auto object-contain select-none"
              />
              <p className="mt-1.5 text-xs text-[#064E3B] font-semibold tracking-[0.1em]">
                GLORYA ATELIER PRIVATE LIMITED
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#171717]">
                New Rajendra Nagar
                <br />
                Raipur, Chhattisgarh 492001, India
                <br />
                GSTIN: 22AABCG4821K1Z5 · State Code: 22
                <br />
                Phone / WhatsApp:{' '}
                <span className="tabular-nums">{GLORYA_WHATSAPP_DISPLAY}</span> ·{' '}
                {GLORYA_ORDER_EMAIL}
              </p>
            </div>

            <div className="sm:text-right text-xs space-y-1.5">
              <p className="font-serif text-2xl font-semibold text-[#171717]">
                TAX INVOICE &amp; RECEIPT
              </p>
              <p className="tabular-nums">
                <span className="font-semibold">Invoice No:</span> {order.invoiceNumber}
              </p>
              <p className="tabular-nums">
                <span className="font-semibold">Order ID:</span> #{order.id}
              </p>
              <p className="tabular-nums">
                <span className="font-semibold">Order Date:</span>{' '}
                {formatOrderDate(order.createdAt)}
              </p>
              <p>
                <span className="font-semibold">Status:</span>{' '}
                <span className="text-[#064E3B] font-semibold">{order.fulfillmentStatus}</span>
              </p>
            </div>
          </div>

          {/* Customer & Payment Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-[#171717] text-xs">
            <div className="p-4 bg-[#D8C3A5] border border-[#171717]">
              <p className="font-semibold tracking-[0.1em] text-[#064E3B]">
                BILLED &amp; SHIPPED TO
              </p>
              <p className="mt-2 font-semibold text-sm text-[#171717]">
                {order.shipping.fullName}
              </p>
              <p className="mt-1 leading-relaxed text-[#171717]">
                {order.shipping.street}
                <br />
                {order.shipping.city}, {order.shipping.state} — {order.shipping.pinCode}
              </p>
              <p className="mt-2 tabular-nums text-[#171717]">
                Mobile: +91 {order.shipping.mobile}
                <br />
                Email: {order.shipping.email}
              </p>
            </div>

            <div className="p-4 bg-[#FFFFFF] border border-[#171717] flex flex-col justify-between">
              <div>
                <p className="font-semibold tracking-[0.1em] text-[#064E3B]">
                  PAYMENT &amp; DISPATCH DETAILS
                </p>
                <dl className="mt-3 space-y-2">
                  <div className="flex justify-between gap-4">
                    <dt>Payment Mode</dt>
                    <dd className="font-semibold">
                      {order.paymentMethod === 'Razorpay'
                        ? 'Razorpay (UPI / Card / NetBanking)'
                        : order.paymentMethod === 'PhonePe'
                        ? 'PhonePe UPI / Digital'
                        : 'Cash on Delivery (COD)'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Payment Status</dt>
                    <dd className="font-semibold text-[#064E3B]">{order.paymentStatus}</dd>
                  </div>
                  {order.razorpayPaymentId && (
                    <div className="flex justify-between gap-4">
                      <dt>Razorpay Payment ID</dt>
                      <dd className="font-medium tabular-nums">{order.razorpayPaymentId}</dd>
                    </div>
                  )}
                  {order.razorpayOrderId && (
                    <div className="flex justify-between gap-4">
                      <dt>Razorpay Order ID</dt>
                      <dd className="font-medium tabular-nums">{order.razorpayOrderId}</dd>
                    </div>
                  )}
                  {!order.razorpayPaymentId && order.transactionId && (
                    <div className="flex justify-between gap-4">
                      <dt>Transaction Ref</dt>
                      <dd className="font-medium tabular-nums">{order.transactionId}</dd>
                    </div>
                  )}
                  {(order.courierName || order.trackingNumber) && (
                    <div className="flex justify-between gap-4">
                      <dt>Courier / Tracking</dt>
                      <dd className="font-medium tabular-nums text-right">
                        {[order.courierName, order.trackingNumber].filter(Boolean).join(' · ')}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
              <p className="mt-4 pt-3 border-t border-[#171717] text-[11px] text-[#171717]">
                Place of Supply: {order.shipping.state} · HSN Code: 3406 (Handcrafted Candles)
              </p>
            </div>
          </div>

          {/* Itemized Line Table (Product Name, Variant, Qty, MRP, Discounted Unit Price, Line Total) */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border border-[#171717] border-collapse">
              <thead>
                <tr className="bg-[#171717] text-[#FFFFFF]">
                  <th className="py-3 px-3.5 font-medium tracking-[0.06em]">PRODUCT &amp; VARIANT</th>
                  <th className="py-3 px-3 font-medium tracking-[0.06em] text-center">QTY</th>
                  <th className="py-3 px-3 font-medium tracking-[0.06em] text-right">MRP (₹)</th>
                  <th className="py-3 px-3 font-medium tracking-[0.06em] text-right">UNIT PRICE (₹)</th>
                  <th className="py-3 px-3.5 font-medium tracking-[0.06em] text-right">LINE TOTAL (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717]">
                {order.items.map((item, idx) => {
                  const mrp =
                    item.originalUnitPrice && item.originalUnitPrice > item.unitPrice
                      ? item.originalUnitPrice
                      : item.unitPrice;
                  return (
                    <tr key={`${order.id}-${item.candleId}-${idx}`}>
                      <td className="py-3.5 px-3.5">
                        <p className="font-medium text-[#171717]">{item.name}</p>
                        <p className="text-[11px] text-[#064E3B]">
                          {item.collection}
                          {item.variant ? ` · Variant: ${item.variant}` : ''}
                          {item.netWeight ? ` · ${item.netWeight}` : ''}
                        </p>
                      </td>
                      <td className="py-3.5 px-3 text-center tabular-nums">{item.quantity}</td>
                      <td className="py-3.5 px-3 text-right tabular-nums text-[#171717]/65">
                        {mrp > item.unitPrice ? (
                          <span className="line-through">{formatINR(mrp)}</span>
                        ) : (
                          formatINR(mrp)
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-right font-medium tabular-nums">
                        {formatINR(item.unitPrice)}
                      </td>
                      <td className="py-3.5 px-3.5 text-right font-semibold tabular-nums">
                        {formatINR(item.unitPrice * item.quantity)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Gift Note & Totals Breakdown */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6">
            <div className="flex-1 w-full">
              {order.giftNote && (
                <div className="p-4 bg-[#D8C3A5]/60 border border-[#171717] text-xs">
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                    Complimentary Holiday Gift Note
                  </p>
                  <p className="mt-1 font-serif italic text-base text-[#171717]">
                    &ldquo;{order.giftNote}&rdquo;
                  </p>
                </div>
              )}
            </div>

            <div className="w-full sm:w-80 border border-[#171717] text-xs shrink-0">
              <div className="p-4 space-y-2 bg-[#FFFFFF]">
                {discountSavings > 0 && (
                  <>
                    <div className="flex justify-between text-[#171717]/75">
                      <span>MRP Total</span>
                      <span className="tabular-nums line-through">
                        {formatINR(compareAtSubtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between font-semibold text-[#064E3B]">
                      <span>Discount Savings ({discountPercent}% OFF)</span>
                      <span className="tabular-nums">− {formatINR(discountSavings)}</span>
                    </div>
                  </>
                )}
                <div className="flex justify-between pt-2 border-t border-[#D8C3A5]">
                  <span>Taxable Value</span>
                  <span className="tabular-nums">
                    ₹
                    {gst.taxableValue.toLocaleString('en-IN', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>CGST @ 9% + SGST @ 9%</span>
                  <span className="tabular-nums">
                    ₹
                    {gst.totalTax.toLocaleString('en-IN', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#171717]">
                  <span>Subtotal (Incl. 18% GST)</span>
                  <span className="tabular-nums font-medium">{formatINR(order.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span className="tabular-nums">
                    {order.shippingFee === 0 ? 'Complimentary' : formatINR(order.shippingFee)}
                  </span>
                </div>
              </div>
              <div className="px-4 py-3.5 bg-[#171717] text-[#FFFFFF] flex justify-between items-center text-sm font-semibold">
                <span>GRAND TOTAL</span>
                <span className="tabular-nums">{formatINR(order.grandTotal)}</span>
              </div>
            </div>
          </div>

          {/* Declaration Footer */}
          <div className="pt-5 border-t border-[#171717] flex flex-col sm:flex-row justify-between gap-4 text-[11px] text-[#171717]">
            <p className="max-w-md leading-relaxed">
              Certified that the particulars given above are true and correct. All prices are
              inclusive of 18% Goods and Services Tax (9% CGST + 9% SGST).
            </p>
            <div className="sm:text-right">
              <p className="font-serif italic text-base">For GLORYA Candles</p>
              <p className="mt-1">Authorized Signatory · Computer Generated Tax Invoice</p>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
