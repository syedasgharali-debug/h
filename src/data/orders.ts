export type FulfillmentStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Packed'
  | 'Shipped'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export type PaymentStatus = 'Paid' | 'Pending' | 'Failed' | 'COD Pending' | 'Refunded';
export type PaymentMethod = 'Razorpay' | 'COD' | 'PhonePe';

export interface OrderItem {
  candleId: string;
  name: string;
  collection: string;
  unitPrice: number;
  originalUnitPrice?: number;
  quantity: number;
  netWeight: string;
  variant?: string;
  image?: string;
}

export interface ShippingAddress {
  fullName: string;
  mobile: string; // 10-digit +91 Indian mobile
  email: string;
  street: string;
  city: string;
  state: string;
  pinCode: string; // 6-digit Indian PIN
}

export interface Order {
  id: string;
  invoiceNumber: string;
  createdAt: string; // ISO date string
  customerEmail: string;
  shipping: ShippingAddress;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  grandTotal: number; // Inclusive of 18% GST (CGST 9% + SGST 9%)
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  transactionId?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  giftNote?: string;
  courierName?: string;
  trackingNumber?: string;
  fulfillmentStatus: FulfillmentStatus;
}

export interface CustomerAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  createdAt: string;
}

export const INDIAN_STATES: string[] = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

export const FULFILLMENT_STATUSES: FulfillmentStatus[] = [
  'Pending',
  'Confirmed',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

export const TRACKING_STAGES: { status: FulfillmentStatus; label: string; caption: string }[] = [
  { status: 'Pending', label: 'Order Pending', caption: 'Received by GLORYA studio' },
  { status: 'Confirmed', label: 'Confirmed', caption: 'Verified & queued for pouring' },
  { status: 'Packed', label: 'Hand-Poured & Packed', caption: 'Inspected & gift-boxed' },
  { status: 'Shipped', label: 'Shipped', caption: 'Dispatched via priority courier' },
  { status: 'Out for Delivery', label: 'Out for Delivery', caption: 'With local delivery partner' },
  { status: 'Delivered', label: 'Delivered', caption: 'Signed & received' },
];

export const FREE_SHIPPING_THRESHOLD_INR = 3000;
export const STANDARD_SHIPPING_FEE_INR = 150;

export const ORDERS_STORAGE_KEY = 'glorya_india_orders_v3';
export const CUSTOMERS_STORAGE_KEY = 'glorya_india_customers_v2';
export const ACTIVE_CUSTOMER_KEY = 'glorya_active_customer_email_v1';
export const ADMIN_SESSION_KEY = 'glorya_admin_authenticated_v2';

export function normalizeFulfillmentStatus(raw: string): FulfillmentStatus {
  switch (raw) {
    case 'Pending':
    case 'Confirmed':
    case 'Packed':
    case 'Shipped':
    case 'Out for Delivery':
    case 'Delivered':
    case 'Cancelled':
      return raw;
    case 'Placed':
      return 'Pending';
    default:
      return 'Pending';
  }
}

export function loadOrders(): Order[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Order[];
    if (!Array.isArray(parsed)) return [];
    return parsed.map((o) => ({
      ...o,
      fulfillmentStatus: normalizeFulfillmentStatus(o.fulfillmentStatus),
    }));
  } catch {
    return [];
  }
}

export function saveOrders(orders: Order[]): void {
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore restricted storage errors
  }
}

export function loadCustomers(): CustomerAccount[] {
  try {
    const raw = window.localStorage.getItem(CUSTOMERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CustomerAccount[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomers(customers: CustomerAccount[]): void {
  try {
    window.localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customers));
  } catch {
    // Ignore restricted storage errors
  }
}

/**
 * Computes inclusive 18% GST breakdown (CGST 9% + SGST 9%) for Indian Tax Invoices.
 */
export function calculateGstBreakdown(inclusiveSubtotal: number): {
  taxableValue: number;
  cgst: number;
  sgst: number;
  totalTax: number;
} {
  const taxableValue = Math.round((inclusiveSubtotal / 1.18) * 100) / 100;
  const totalTax = Math.round((inclusiveSubtotal - taxableValue) * 100) / 100;
  const cgst = Math.round((totalTax / 2) * 100) / 100;
  const sgst = Math.round((totalTax - cgst) * 100) / 100;
  return { taxableValue, cgst, sgst, totalTax };
}

export function calculateOrderSavings(order: Order): {
  compareAtSubtotal: number;
  discountSavings: number;
  discountPercent: number;
} {
  const compareAtSubtotal = order.items.reduce((sum, item) => {
    const mrp =
      item.originalUnitPrice && item.originalUnitPrice > item.unitPrice
        ? item.originalUnitPrice
        : item.unitPrice;
    return sum + mrp * item.quantity;
  }, 0);
  const discountSavings = Math.max(0, compareAtSubtotal - order.subtotal);
  const discountPercent =
    compareAtSubtotal > 0 ? Math.round((discountSavings / compareAtSubtotal) * 100) : 0;
  return { compareAtSubtotal, discountSavings, discountPercent };
}

export function formatOrderDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

export function formatOrderDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}
