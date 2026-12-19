import { formatINR } from '../data/candles';
import type { Order } from '../data/orders';
import type { ContactInquiry, NewsletterSubscriber } from '../data/storeState';
import { GLORYA_ORDER_EMAILS } from '../components/SocialIcons';

const STORE_PUBLIC_ORIGIN = 'https://www.gloryacandles.com';

const forwardedOrderIds = new Set<string>();

function resolvePublicImageUrl(imagePath?: string): string {
  if (!imagePath || typeof imagePath !== 'string') return '';
  const trimmed = imagePath.trim();
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('/src/assets/')) {
    return `${STORE_PUBLIC_ORIGIN}${encodeURI(trimmed)}`;
  }
  return '';
}

function formatTimestampIST(isoDate: string): string {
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

export interface EmailForwardResult {
  sent: boolean;
  deduplicated?: boolean;
  activationRequired?: boolean;
}

async function postViaSameOriginApi(
  payload: Record<string, string>
): Promise<EmailForwardResult> {
  const { _subject, _replyto, ...fields } = payload;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch('/api/forward-email', {
      method: 'POST',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        subject: _subject || 'GLORYA Storefront Notification',
        replyTo: _replyto,
        fields,
      }),
      signal: controller.signal,
    });
    const data = (await res.json().catch(() => null)) as
      | { sent?: boolean; activationRequired?: boolean }
      | null;
    if (res.ok && data) {
      return {
        sent: Boolean(data.sent),
        activationRequired: Boolean(data.activationRequired),
      };
    }
    return { sent: false };
  } catch {
    return { sent: false };
  } finally {
    window.clearTimeout(timer);
  }
}

async function postToSingleRecipient(
  recipient: string,
  payload: Record<string, string>
): Promise<{ sent: boolean; activationRequired: boolean; reachable: boolean }> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _template: 'table',
        _captcha: 'false',
        _url: `${STORE_PUBLIC_ORIGIN}/`,
        ...payload,
      }),
      signal: controller.signal,
    });

    const data = (await res.json().catch(() => null)) as
      | { success?: boolean | string; message?: string }
      | null;

    const msg = String(data?.message || '').toLowerCase();
    const succeeded =
      res.ok &&
      (data?.success === true ||
        data?.success === 'true' ||
        msg.includes('success'));

    const needsActivation = msg.includes('activat');

    return {
      sent: Boolean(succeeded),
      activationRequired: needsActivation,
      reachable: true,
    };
  } catch {
    return { sent: false, activationRequired: false, reachable: false };
  } finally {
    window.clearTimeout(timer);
  }
}

async function postToFormSubmit(
  payload: Record<string, string>
): Promise<EmailForwardResult> {
  const results = await Promise.all(
    GLORYA_ORDER_EMAILS.map((recipient) => postToSingleRecipient(recipient, payload))
  );

  const anySent = results.some((r) => r.sent);
  const anyActivation = results.some((r) => r.activationRequired);
  const anyReachable = results.some((r) => r.reachable);

  if (anySent || anyActivation) {
    return {
      sent: anySent,
      activationRequired: anyActivation,
    };
  }

  // If browser privacy shields or ad blockers blocked direct FormSubmit requests,
  // forward via same-origin /api/forward-email (which sends to both addresses server-side).
  if (!anyReachable) {
    return postViaSameOriginApi(payload);
  }

  return postViaSameOriginApi(payload);
}

function buildOrderFields(order: Order): Record<string, string> {
  const isOnlinePaid = order.paymentMethod === 'Razorpay';
  const paymentLabel = isOnlinePaid
    ? `Razorpay Online (${order.paymentStatus})`
    : `Cash on Delivery (${order.paymentStatus})`;

  const fields: Record<string, string> = {
    'Order ID': `#${order.id}`,
    'Invoice Number': order.invoiceNumber,
    'Order Date (IST)': formatTimestampIST(order.createdAt),
    'Payment Mode & Status': paymentLabel,
    'Fulfillment Status': order.fulfillmentStatus,
  };

  if (order.razorpayPaymentId) {
    fields['Razorpay Payment ID'] = order.razorpayPaymentId;
  }
  if (order.razorpayOrderId) {
    fields['Razorpay Order ID'] = order.razorpayOrderId;
  }
  if (order.courierName) {
    fields['Courier Partner'] = order.courierName;
  }
  if (order.trackingNumber) {
    fields['Tracking Number'] = order.trackingNumber;
  }

  fields['Customer Name'] = order.shipping.fullName;
  fields['Customer Mobile'] = `+91 ${order.shipping.mobile}`;
  fields['Customer Email'] = order.shipping.email;
  fields['Delivery Address'] = `${order.shipping.street}, ${order.shipping.city}, ${order.shipping.state} - ${order.shipping.pinCode}`;

  if (order.giftNote) {
    fields['Holiday Gift Note'] = order.giftNote;
  }

  const imageLinks: string[] = [];

  order.items.forEach((item, index) => {
    const num = index + 1;
    const variantPart = item.variant ? ` | Fragrance: ${item.variant}` : '';
    const weightPart = item.netWeight ? ` | Weight: ${item.netWeight}` : '';
    const lineTotal = item.unitPrice * item.quantity;

    fields[`Item ${num}`] = `${item.name} (${item.collection})${variantPart}${weightPart} | Qty: ${item.quantity} × ${formatINR(item.unitPrice)} = ${formatINR(lineTotal)}`;

    const publicImg = resolvePublicImageUrl(item.image);
    if (publicImg) {
      fields[`Item ${num} Product Image`] = publicImg;
      imageLinks.push(`${num}. ${item.name}: ${publicImg}`);
    }
  });

  if (imageLinks.length > 0) {
    fields['All Ordered Product Photos'] = imageLinks.join('\n');
  }

  fields['Subtotal'] = formatINR(order.subtotal);
  fields['Shipping'] = order.shippingFee === 0 ? 'FREE' : formatINR(order.shippingFee);
  fields['Grand Total'] = formatINR(order.grandTotal);

  return fields;
}

/**
 * Forwards every confirmed GLORYA order (COD or Razorpay Paid) — including
 * full customer details, payment reference, and direct product image URLs —
 * straight to both syedasgharkazmii@gmail.com and gloryacandle@gmail.com with zero SMTP setup required.
 */
export async function forwardOrderEmailToGlorya(
  order: Order
): Promise<EmailForwardResult> {
  if (!order?.id) return { sent: false };
  if (forwardedOrderIds.has(order.id)) {
    return { sent: true, deduplicated: true };
  }
  forwardedOrderIds.add(order.id);

  const isOnlinePaid = order.paymentMethod === 'Razorpay';
  const result = await postToFormSubmit({
    _subject: `GLORYA New Order #${order.id} — ${formatINR(order.grandTotal)} (${
      isOnlinePaid ? 'PAID ONLINE' : 'COD'
    }) — ${order.shipping.fullName}`,
    _replyto: order.shipping.email,
    'Event Type': 'NEW ORDER PLACED',
    ...buildOrderFields(order),
  });

  if (!result.sent) {
    forwardedOrderIds.delete(order.id);
  }
  return result;
}

/**
 * Forwards every order status, payment status, or courier/tracking update
 * directly to syedasgharkazmii@gmail.com.
 */
export async function forwardOrderUpdateToGlorya(
  order: Order,
  changedFields: Partial<
    Pick<Order, 'fulfillmentStatus' | 'paymentStatus' | 'courierName' | 'trackingNumber'>
  >
): Promise<EmailForwardResult> {
  if (!order?.id) return { sent: false };

  const updatesList: string[] = [];
  if (changedFields.fulfillmentStatus) {
    updatesList.push(`Fulfillment: ${changedFields.fulfillmentStatus}`);
  }
  if (changedFields.paymentStatus) {
    updatesList.push(`Payment: ${changedFields.paymentStatus}`);
  }
  if (changedFields.courierName) {
    updatesList.push(`Courier: ${changedFields.courierName}`);
  }
  if (changedFields.trackingNumber) {
    updatesList.push(`Tracking: ${changedFields.trackingNumber}`);
  }

  return postToFormSubmit({
    _subject: `GLORYA Order Update #${order.id} — ${updatesList.join(' | ') || 'Updated'}`,
    _replyto: order.shipping.email,
    'Event Type': 'ORDER UPDATE',
    'Updated Fields': updatesList.join(' | ') || 'Order details updated',
    'Updated At (IST)': formatTimestampIST(new Date().toISOString()),
    ...buildOrderFields(order),
  });
}

/**
 * Forwards every customer contact query / enquiry directly to syedasgharkazmii@gmail.com.
 */
export async function forwardContactInquiryToGlorya(
  inquiry: ContactInquiry
): Promise<EmailForwardResult> {
  return postToFormSubmit({
    _subject: `GLORYA Customer Query [${inquiry.id}] — ${inquiry.subject} (${inquiry.fullName})`,
    _replyto: inquiry.email,
    'Event Type': 'CUSTOMER QUERY',
    'Reference ID': inquiry.id,
    'Submitted At (IST)': formatTimestampIST(inquiry.createdAt),
    'Customer Name': inquiry.fullName,
    'Customer Email': inquiry.email,
    Subject: inquiry.subject,
    Message: inquiry.message,
  });
}

/**
 * Forwards newsletter / waitlist updates directly to syedasgharkazmii@gmail.com.
 */
export async function forwardNewsletterSignupToGlorya(
  subscriber: NewsletterSubscriber
): Promise<EmailForwardResult> {
  return postToFormSubmit({
    _subject: `GLORYA New Subscriber (${subscriber.source}) — ${subscriber.email}`,
    _replyto: subscriber.email,
    'Event Type': 'SUBSCRIBER / WAITLIST UPDATE',
    'Subscriber ID': subscriber.id,
    'Subscriber Email': subscriber.email,
    Source: subscriber.source,
    'Signed Up At (IST)': formatTimestampIST(subscriber.createdAt),
  });
}
