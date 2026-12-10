import { Printer, X } from 'lucide-react';
import { formatINR } from '../data/candles';
import { calculateGstBreakdown, formatOrderDate, Order } from '../data/orders';
import { GLORYA_ORDER_EMAIL, GLORYA_WHATSAPP_DISPLAY } from './SocialIcons';

interface InvoiceModalProps {
  order: Order | null;
  onClose: () => void;
}

export function InvoiceModal({ order, onClose }: InvoiceModalProps) {
  if (!order) return null;

  const gst = calculateGstBreakdown(order.subtotal);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="print-invoice-root fixed inset-0 z-50 bg-[#171717]/40 overflow-y-auto p-3 sm:p-6 flex items-start justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Tax Invoice ${order.invoiceNumber}`}
    >
      <div className="print-invoice-sheet w-full max-w-3xl bg-[#FFFFFF] text-[#171717] border border-[#171717] my-4">
        {/* Action Toolbar (Hidden when printing) */}
        <div className="no-print px-5 sm:px-8 py-4 bg-[#D8C3A5] border-b border-[#171717] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-semibold tracking-[0.1em] text-[#171717]">
            TAX INVOICE · {order.invoiceNumber}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.08em] cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4" strokeWidth={1.25} aria-hidden="true" />
              <span>PRINT / SAVE PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close invoice"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-[#FFFFFF] border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF] cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={1.25} />
            </button>
          </div>
        </div>

        {/* Printable Invoice Sheet */}
        <div className="p-6 sm:p-10 space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-[#171717]">
            <div>
              <img
                src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
                alt="GLORYA Candle"
                referrerPolicy="no-referrer"
                className="h-14 sm:h-16 w-auto object-contain select-none"
              />
              <p className="mt-2 text-xs text-[#064E3B] font-semibold tracking-[0.1em]">
                GLORYA ATELIER PRIVATE LIMITED
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#171717]">
                New Rajendra Nagar<br />
                Raipur, Chhattisgarh 492001, India<br />
                GSTIN: 22AABCG4821K1Z5 · State Code: 22<br />
                Phone / WhatsApp: <span className="tabular-nums">{GLORYA_WHATSAPP_DISPLAY}</span> · {GLORYA_ORDER_EMAIL}
              </p>
            </div>

            <div className="sm:text-right text-xs space-y-1.5">
              <p className="font-serif text-2xl font-normal text-[#171717]">TAX INVOICE</p>
              <p className="tabular-nums">
                <span className="font-semibold">Invoice No:</span> {order.invoiceNumber}
              </p>
              <p className="tabular-nums">
                <span className="font-semibold">Order ID:</span> {order.id}
              </p>
              <p className="tabular-nums">
                <span className="font-semibold">Date:</span> {formatOrderDate(order.createdAt)}
              </p>
              <p>
                <span className="font-semibold">Status:</span> {order.fulfillmentStatus}
              </p>
            </div>
          </div>

          {/* Customer & Payment Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-[#171717] text-xs">
            <div className="p-4 bg-[#D8C3A5] border border-[#171717]">
              <p className="font-semibold tracking-[0.1em] text-[#064E3B]">
                BILLED & SHIPPED TO
              </p>
              <p className="mt-2 font-semibold text-sm text-[#171717]">{order.shipping.fullName}</p>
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
                  PAYMENT DETAILS
                </p>
                <dl className="mt-3 space-y-2">
                  <div className="flex justify-between gap-4">
                    <dt>Payment Mode</dt>
                    <dd className="font-semibold">
                      {order.paymentMethod === 'PhonePe' ? 'PhonePe UPI / Digital' : 'Cash on Delivery (COD)'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Payment Status</dt>
                    <dd className="font-semibold text-[#064E3B]">{order.paymentStatus}</dd>
                  </div>
                  {order.transactionId && (
                    <div className="flex justify-between gap-4">
                      <dt>Transaction Ref</dt>
                      <dd className="font-medium tabular-nums">{order.transactionId}</dd>
                    </div>
                  )}
                </dl>
              </div>
              <p className="mt-4 pt-3 border-t border-[#171717] text-[11px] text-[#171717]">
                Place of Supply: {order.shipping.state} · HSN Code: 3406 (Handcrafted Candles)
              </p>
            </div>
          </div>

          {/* Itemized Line Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border border-[#171717] border-collapse">
              <thead>
                <tr className="bg-[#171717] text-[#FFFFFF]">
                  <th className="py-3 px-3.5 font-medium tracking-[0.06em]">DESCRIPTION</th>
                  <th className="py-3 px-3 font-medium tracking-[0.06em]">HSN</th>
                  <th className="py-3 px-3 font-medium tracking-[0.06em] text-center">QTY</th>
                  <th className="py-3 px-3 font-medium tracking-[0.06em] text-right">RATE (₹)</th>
                  <th className="py-3 px-3.5 font-medium tracking-[0.06em] text-right">AMOUNT (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717]">
                {order.items.map((item) => (
                  <tr key={`${order.id}-${item.candleId}`}>
                    <td className="py-3.5 px-3.5">
                      <p className="font-medium text-[#171717]">{item.name}</p>
                      <p className="text-[11px] text-[#171717]">
                        {item.collection} Collection · {item.netWeight}
                      </p>
                    </td>
                    <td className="py-3.5 px-3 tabular-nums">3406</td>
                    <td className="py-3.5 px-3 text-center tabular-nums">{item.quantity}</td>
                    <td className="py-3.5 px-3 text-right tabular-nums">
                      {formatINR(item.unitPrice)}
                    </td>
                    <td className="py-3.5 px-3.5 text-right font-medium tabular-nums">
                      {formatINR(item.unitPrice * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 18% GST Tax Summary (CGST 9% + SGST 9%) */}
          <div className="flex justify-end">
            <div className="w-full sm:w-80 border border-[#171717] text-xs">
              <div className="p-4 space-y-2.5 bg-[#FFFFFF]">
                <div className="flex justify-between">
                  <span>Taxable Value</span>
                  <span className="tabular-nums">₹{gst.taxableValue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between">
                  <span>CGST @ 9%</span>
                  <span className="tabular-nums">₹{gst.cgst.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between">
                  <span>SGST @ 9%</span>
                  <span className="tabular-nums">₹{gst.sgst.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#171717]">
                  <span>Subtotal (Incl. 18% GST)</span>
                  <span className="tabular-nums font-medium">{formatINR(order.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Pan-India Courier</span>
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
          <div className="pt-6 border-t border-[#171717] flex flex-col sm:flex-row justify-between gap-4 text-[11px] text-[#171717]">
            <p className="max-w-md leading-relaxed">
              Certified that the particulars given above are true and correct. All prices are inclusive of 18% Goods and Services Tax (9% CGST + 9% SGST).
            </p>
            <div className="sm:text-right">
              <p className="font-serif italic text-base">For GLORYA Atelier</p>
              <p className="mt-1">Authorized Signatory · Computer Generated Tax Invoice</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
