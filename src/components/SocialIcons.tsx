import type { SVGProps } from 'react';
import type { Order } from '../data/orders';

export const GLORYA_WHATSAPP_NUMBER = '917828892842';
export const GLORYA_WHATSAPP_DISPLAY = '+91 78288 92842';
export const GLORYA_ORDER_EMAIL = 'syedasgharkazmii@gmail.com';
export const GLORYA_SECONDARY_ORDER_EMAIL = 'gloryacandle@gmail.com';
export const GLORYA_ORDER_EMAILS = [
  GLORYA_ORDER_EMAIL,
  GLORYA_SECONDARY_ORDER_EMAIL,
] as const;
export const GLORYA_ORDER_EMAILS_DISPLAY = `${GLORYA_ORDER_EMAIL} & ${GLORYA_SECONDARY_ORDER_EMAIL}`;

export const WHATSAPP_CONCIERGE_URL = `https://wa.me/${GLORYA_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello GLORYA, I would like to enquire about your candles.'
)}`;

export const INSTAGRAM_URL = 'https://www.instagram.com/glorya_candle';

export const GLORYA_SOCIAL_HANDLE = '@glorya_candle';

export function buildOrderWhatsAppMessage(order: Order): string {
  const itemLines = order.items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} × ${item.quantity} — ₹${Math.round(
          item.unitPrice * item.quantity
        ).toLocaleString('en-IN')}`
    )
    .join('\n');

  const paymentSummary =
    order.paymentMethod === 'Razorpay'
      ? `Razorpay (${order.paymentStatus}${
          order.razorpayPaymentId ? ` · Payment ID: ${order.razorpayPaymentId}` : ''
        })`
      : order.paymentMethod === 'PhonePe'
      ? `PhonePe UPI (${order.paymentStatus}${order.transactionId ? ` · Txn: ${order.transactionId}` : ''})`
      : `Cash on Delivery (${order.paymentStatus})`;

  return [
    `✨ *NEW GLORYA ORDER CONFIRMATION* ✨`,
    `Order ID: ${order.id}`,
    `Invoice: ${order.invoiceNumber}`,
    ``,
    `*Customer Details*`,
    `Name: ${order.shipping.fullName}`,
    `Mobile: +91 ${order.shipping.mobile}`,
    `Email: ${order.shipping.email}`,
    `Address: ${order.shipping.street}, ${order.shipping.city}, ${order.shipping.state} - ${order.shipping.pinCode}`,
    ``,
    `*Order Items*`,
    itemLines,
    ``,
    `Subtotal: ₹${Math.round(order.subtotal).toLocaleString('en-IN')}`,
    `Shipping: ${order.shippingFee === 0 ? 'FREE' : `₹${Math.round(order.shippingFee).toLocaleString('en-IN')}`}`,
    `*Grand Total (Incl. GST): ₹${Math.round(order.grandTotal).toLocaleString('en-IN')}*`,
    `Payment: ${paymentSummary}`,
  ].join('\n');
}

export function buildOrderWhatsAppUrl(order: Order): string {
  const text = buildOrderWhatsAppMessage(order);
  return `https://wa.me/${GLORYA_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export type SocialPlatform = 'instagram' | 'facebook' | 'pinterest' | 'whatsapp';

export interface SocialLinkItem {
  id: SocialPlatform;
  label: string;
  handle: string;
  href: string;
}

export const GLORYA_SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@glorya_candle',
    href: INSTAGRAM_URL,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: '@glorya_candle',
    href: 'https://facebook.com/glorya.candles',
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    handle: '@glorya_candle',
    href: 'https://pinterest.com/gloryacandles',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: GLORYA_WHATSAPP_DISPLAY,
    href: WHATSAPP_CONCIERGE_URL,
  },
];

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="0.65" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v3.5H8V21h3.75v-7.5h2.75L15.25 10H11.75V7.5c0-.69.56-1.25 1.25-1.25H15V3Z" />
    </svg>
  );
}

export function PinterestIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9.6 19.6 11.4 13" />
      <path d="M10.8 14.9c.55.55 1.35.85 2.2.85 2.45 0 4.25-1.95 4.25-4.55 0-2.7-2.1-4.7-5.05-4.7-3.3 0-5.45 2.25-5.45 5 0 1.25.55 2.4 1.45 2.9" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.5 11.75a8.5 8.5 0 0 1-12.57 7.46L3.5 20.5l1.36-4.27A8.5 8.5 0 1 1 20.5 11.75Z" />
      <path d="M9.6 8.8c-.2-.45-.42-.46-.62-.47h-.53c-.19 0-.49.07-.75.35-.25.28-.97.95-.97 2.31 0 1.37 1 2.69 1.13 2.88.14.18 1.92 3.07 4.74 4.18 2.34.92 2.82.74 3.33.69.51-.05 1.64-.67 1.87-1.32.23-.65.23-1.2.16-1.32-.07-.12-.25-.19-.53-.33-.28-.14-1.64-.81-1.9-.9-.25-.09-.44-.14-.62.14-.19.28-.72.9-.88 1.09-.16.19-.33.21-.6.07-.28-.14-1.18-.43-2.24-1.38-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.12.28-.32.42-.49.14-.16.18-.28.28-.46.09-.19.05-.35-.02-.49-.07-.14-.61-1.5-.85-2.05Z" />
    </svg>
  );
}

export function SocialPlatformIcon({
  platform,
  className = 'w-4 h-4',
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case 'instagram':
      return <InstagramIcon className={className} />;
    case 'facebook':
      return <FacebookIcon className={className} />;
    case 'pinterest':
      return <PinterestIcon className={className} />;
    case 'whatsapp':
      return <WhatsAppIcon className={className} />;
  }
}
