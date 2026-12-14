import { useEffect, useState } from 'react';
import { Check, FileText, Truck, X } from 'lucide-react';
import { formatINR } from '../data/candles';
import {
  calculateOrderSavings,
  formatOrderDateTime,
  FULFILLMENT_STATUSES,
  FulfillmentStatus,
  Order,
  PaymentStatus,
} from '../data/orders';
import { ManagedCandle } from '../data/storeState';

interface AdminOrderDrawerProps {
  order: Order | null;
  candles: ManagedCandle[];
  onClose: () => void;
  onUpdateOrder: (
    orderId: string,
    patch: Partial<
      Pick<Order, 'fulfillmentStatus' | 'paymentStatus' | 'courierName' | 'trackingNumber'>
    >
  ) => void;
  onViewInvoice: (order: Order) => void;
}

export function AdminOrderDrawer({
  order,
  candles,
  onClose,
  onUpdateOrder,
  onViewInvoice,
}: AdminOrderDrawerProps) {
  const [courierName, setCourierName] = useState(order?.courierName ?? '');
  const [trackingNumber, setTrackingNumber] = useState(order?.trackingNumber ?? '');
  const [trackingSaved, setTrackingSaved] = useState(false);

  useEffect(() => {
    setCourierName(order?.courierName ?? '');
    setTrackingNumber(order?.trackingNumber ?? '');
    setTrackingSaved(false);
  }, [order?.id, order?.courierName, order?.trackingNumber]);

  if (!order) return null;

  const { discountSavings, discountPercent } = calculateOrderSavings(order);

  const handleSaveTracking = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateOrder(order.id, {
      courierName: courierName.trim() || undefined,
      trackingNumber: trackingNumber.trim() || undefined,
    });
    setTrackingSaved(true);
    window.setTimeout(() => setTrackingSaved(false), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#171717]/45"
      role="dialog"
      aria-modal="true"
      aria-label={`Order details for ${order.id}`}
    >
      <button
        type="button"
        aria-label="Close order drawer"
        onClick={onClose}
        className="hidden sm:block flex-1 cursor-default"
      />

      <div className="w-full sm:max-w-xl bg-[#FFFFFF] text-[#171717] h-full flex flex-col sm:border-l sm:border-[#171717]">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#171717] text-[#FFFFFF] flex items-center justify-between gap-3 shrink-0">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#D8C3A5] uppercase tabular-nums">
              {order.invoiceNumber} · {formatOrderDateTime(order.createdAt)}
            </p>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#FFFFFF] tabular-nums">
              Order #{order.id}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order details"
            className="min-h-[42px] min-w-[42px] border border-[#D8C3A5] text-[#FFFFFF] flex items-center justify-center cursor-pointer hover:bg-[#064E3B] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 text-xs">
          {/* Live Status Updater */}
          <div className="p-4 bg-[#D8C3A5] border border-[#171717] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                Live Order Status
              </p>
              <span className="font-semibold text-[#171717]">{order.fulfillmentStatus}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {FULFILLMENT_STATUSES.map((status) => {
                const active = order.fulfillmentStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() =>
                      onUpdateOrder(order.id, { fulfillmentStatus: status as FulfillmentStatus })
                    }
                    className={`min-h-[36px] px-2 border text-[11px] font-semibold cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[#171717]/30 flex items-center justify-between gap-3">
              <span className="font-semibold">
                Payment ({order.paymentMethod})
              </span>
              <select
                aria-label="Update payment status"
                value={order.paymentStatus}
                onChange={(e) =>
                  onUpdateOrder(order.id, {
                    paymentStatus: e.target.value as PaymentStatus,
                  })
                }
                className="min-h-[36px] px-2.5 bg-[#FFFFFF] border border-[#171717] font-semibold"
              >
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
                <option value="COD Pending">COD Pending</option>
                <option value="Refunded">Refunded</option>
              </select>
            </div>
          </div>

          {/* Courier & Tracking Number */}
          <form
            onSubmit={handleSaveTracking}
            className="p-4 bg-[#FFFFFF] border border-[#171717] space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                <Truck className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>Courier &amp; Live Tracking</span>
              </p>
              {trackingSaved && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#064E3B]">
                  <Check className="w-3.5 h-3.5" />
                  <span>Synced to Customer Tracking</span>
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="admin-courier" className="block font-semibold mb-1">
                  Courier Name
                </label>
                <input
                  id="admin-courier"
                  type="text"
                  value={courierName}
                  onChange={(e) => setCourierName(e.target.value)}
                  placeholder="BlueDart / Delhivery"
                  className="w-full min-h-[38px] px-3 bg-[#FFFFFF] border border-[#171717]"
                />
              </div>
              <div>
                <label htmlFor="admin-tracking" className="block font-semibold mb-1">
                  Tracking Number (AWB)
                </label>
                <input
                  id="admin-tracking"
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="BD784920145IN"
                  className="w-full min-h-[38px] px-3 bg-[#FFFFFF] border border-[#171717] tabular-nums"
                />
              </div>
            </div>

            <button
              type="submit"
              className="min-h-[38px] px-4 bg-[#171717] border border-[#171717] text-[#FFFFFF] text-[11px] font-semibold tracking-[0.1em] uppercase cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] transition-colors"
            >
              Save Tracking Details
            </button>
          </form>

          {/* Customer & Shipping Details */}
          <div className="p-4 bg-[#FFFFFF] border border-[#171717] space-y-1.5">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
              Customer &amp; Delivery Address
            </p>
            <p className="font-serif font-semibold text-xl text-[#171717]">
              {order.shipping.fullName}
            </p>
            <p className="tabular-nums">
              +91 {order.shipping.mobile} · {order.shipping.email}
            </p>
            <p className="leading-relaxed">
              {order.shipping.street}
              <br />
              {order.shipping.city}, {order.shipping.state} — {order.shipping.pinCode}
            </p>
            {order.razorpayPaymentId && (
              <p className="pt-1.5 text-[11px] text-[#064E3B] font-semibold tabular-nums">
                Razorpay Payment ID: {order.razorpayPaymentId}
              </p>
            )}
            {order.razorpayOrderId && (
              <p className="text-[11px] text-[#171717] tabular-nums">
                Razorpay Order ID: {order.razorpayOrderId}
              </p>
            )}
            {!order.razorpayPaymentId && order.transactionId && (
              <p className="pt-1.5 text-[11px] text-[#064E3B] tabular-nums">
                Transaction ID: {order.transactionId}
              </p>
            )}
          </div>

          {/* Gift Note */}
          {order.giftNote && (
            <div className="p-4 bg-[#D8C3A5]/60 border border-[#171717]">
              <p className="text-[10px] font-semibold tracking-[0.12em] text-[#064E3B] uppercase">
                Complimentary Holiday Gift Note
              </p>
              <p className="mt-1 font-serif italic text-base text-[#171717]">
                &ldquo;{order.giftNote}&rdquo;
              </p>
            </div>
          )}

          {/* Ordered Items */}
          <div className="border border-[#171717]">
            <div className="px-4 py-2.5 bg-[#D8C3A5] border-b border-[#171717] text-[11px] font-semibold tracking-[0.1em] uppercase">
              Ordered Items ({order.items.reduce((s, i) => s + i.quantity, 0)})
            </div>
            <ul className="divide-y divide-[#171717]">
              {order.items.map((item, idx) => {
                const matched = candles.find((c) => c.id === item.candleId);
                const thumb = item.image ?? matched?.image;
                return (
                  <li
                    key={`${order.id}-${item.candleId}-${idx}`}
                    className="p-3.5 flex items-center gap-3.5"
                  >
                    <div className="w-14 h-16 bg-[#D8C3A5] border border-[#171717] shrink-0 overflow-hidden flex items-center justify-center">
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <span className="font-serif text-[10px] text-[#171717]">GLORYA</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif font-semibold text-base leading-tight text-[#171717]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#064E3B]">
                        {item.collection}
                        {item.variant ? ` · ${item.variant}` : ''}
                      </p>
                      <p className="mt-0.5 text-[11px] tabular-nums">
                        Qty {item.quantity} × {formatINR(item.unitPrice)}
                        {item.originalUnitPrice && item.originalUnitPrice > item.unitPrice && (
                          <span className="ml-1.5 line-through text-[#171717]/60">
                            {formatINR(item.originalUnitPrice)}
                          </span>
                        )}
                      </p>
                    </div>
                    <span className="font-semibold tabular-nums shrink-0">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Totals Summary */}
          <dl className="p-4 bg-[#FFFFFF] border border-[#171717] space-y-2">
            <div className="flex justify-between">
              <dt>Subtotal (Incl. 18% GST)</dt>
              <dd className="tabular-nums font-medium">{formatINR(order.subtotal)}</dd>
            </div>
            {discountSavings > 0 && (
              <div className="flex justify-between text-[#064E3B] font-semibold">
                <dt>Discount Savings ({discountPercent}% OFF)</dt>
                <dd className="tabular-nums">− {formatINR(discountSavings)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd className="tabular-nums">
                {order.shippingFee === 0 ? 'Complimentary' : formatINR(order.shippingFee)}
              </dd>
            </div>
            <div className="pt-2.5 border-t border-[#171717] flex justify-between text-sm font-semibold">
              <dt>Grand Total</dt>
              <dd className="tabular-nums">{formatINR(order.grandTotal)}</dd>
            </div>
          </dl>
        </div>

        {/* Footer CTA */}
        <div className="p-4 sm:p-5 bg-[#D8C3A5] border-t border-[#171717] shrink-0">
          <button
            type="button"
            onClick={() => onViewInvoice(order)}
            className="w-full min-h-[46px] px-5 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
          >
            <FileText className="w-4 h-4" strokeWidth={1.6} />
            <span>View / Print Receipt &amp; Tax Invoice</span>
          </button>
        </div>
      </div>
    </div>
  );
}
