import { formatINR } from '../data/candles';
import type { Order } from '../data/orders';
import { GLORYA_ORDER_EMAIL } from '../components/SocialIcons';

const STORE_PUBLIC_ORIGIN = 'https://www.gloryacandles.com';
const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(GLORYA_ORDER_EMAIL)}`;

const forwardedOrderIds = new Set<string>();

function resolvePublicImageUrl(imagePath?: string): string {
  if (!imagePath || typeof imagePath !== 'string') return '';
  const trimmed = imagePath.trim();
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('/src/assets/')) {
    return `${STORE_PUBLIC_ORIGIN}${encodeURI(trimmed)}`;
  }
  return '';
}

function formatOrderTimestampIST(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export interface OrderEmailForwardResult {
  sent: boolean;
  deduplicated?: boolean;
  activationRequired?: boolean;
}

/**
 * Forwards every confirmed GLORYA order (COD or Razorpay Paid) — including
 * full customer details, payment reference, and direct product image URLs —
 * straight to gloryacandle@gmail.com with zero SMTP setup required.
 */
export async function forwardOrderEmailToGlorya(
  order: Order
): Promise<OrderEmailForwardResult> {
  if (!order?.id) return { sent: false };
  if (forwardedOrderIds.has(order.id)) {
    return { sent: true, deduplicated: true };
  }
  forwardedOrderIds.add(order.id);

  const isOnlinePaid = order.paymentMethod === 'Razorpay';
  const paymentLabel = isOnlinePaid
    ? `Razorpay Online (${order.paymentStatus})`
    : `Cash on Delivery (${order.paymentStatus})`;

  const payload: Record<string, string> = {
    _subject: `GLORYA New Order #${order.id} — ${formatINR(order.grandTotal)} (${
      isOnlinePaid ? 'PAID ONLINE' : 'COD'
    }) — ${order.shipping.fullName}`,
    _template: 'table',
    _captcha: 'false',
    _replyto: order.shipping.email,
    _url:
      typeof window !== 'undefined' && window.location.href.startsWith('http')
        ? window.location.href
        : `${STORE_PUBLIC_ORIGIN}/`,
    'Order ID': `#${order.id}`,
    'Invoice Number': order.invoiceNumber,
    'Order Date (IST)': formatOrderTimestampIST(order.createdAt),
    'Payment Mode & Status': paymentLabel,
  };

  if (order.razorpayPaymentId) {
    payload['Razorpay Payment ID'] = order.razorpayPaymentId;
  }
  if (order.razorpayOrderId) {
    payload['Razorpay Order ID'] = order.razorpayOrderId;
  }

  payload['Customer Name'] = order.shipping.fullName;
  payload['Customer Mobile'] = `+91 ${order.shipping.mobile}`;
  payload['Customer Email'] = order.shipping.email;
  payload['Delivery Address'] = `${order.shipping.street}, ${order.shipping.city}, ${order.shipping.state} - ${order.shipping.pinCode}`;

  if (order.giftNote) {
    payload['Holiday Gift Note'] = order.giftNote;
  }

  const imageLinks: string[] = [];

  order.items.forEach((item, index) => {
    const num = index + 1;
    const variantPart = item.variant ? ` | Fragrance: ${item.variant}` : '';
    const weightPart = item.netWeight ? ` | Weight: ${item.netWeight}` : '';
    const lineTotal = item.unitPrice * item.quantity;

    payload[`Item ${num}`] = `${item.name} (${item.collection})${variantPart}${weightPart} | Qty: ${item.quantity} × ${formatINR(item.unitPrice)} = ${formatINR(lineTotal)}`;

    const publicImg = resolvePublicImageUrl(item.image);
    if (publicImg) {
      payload[`Item ${num} Image`] = publicImg;
      imageLinks.push(`${num}. ${item.name}: ${publicImg}`);
    }
  });

  if (imageLinks.length > 0) {
    payload['All Ordered Product Photos'] = imageLinks.join('\n');
  }

  payload['Subtotal'] = formatINR(order.subtotal);
  payload['Shipping'] = order.shippingFee === 0 ? 'FREE' : formatINR(order.shippingFee);
  payload['Grand Total'] = formatINR(order.grandTotal);

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = (await res.json().catch(() => null)) as
      | { success?: boolean | string; message?: string }
      | null;

    const succeeded =
      res.ok &&
      (data?.success === true ||
        data?.success === 'true' ||
        String(data?.message || '').toLowerCase().includes('success'));

    const needsActivation = String(data?.message || '')
      .toLowerCase()
      .includes('activat');

    if (succeeded || needsActivation) {
      return { sent: true, activationRequired: needsActivation };
    }

    forwardedOrderIds.delete(order.id);
    return { sent: false };
  } catch {
    forwardedOrderIds.delete(order.id);
    return { sent: false };
  } finally {
    window.clearTimeout(timer);
  }
}
