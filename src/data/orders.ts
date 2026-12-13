export type FulfillmentStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Packed'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export type PaymentStatus = 'Paid' | 'Pending' | 'Failed' | 'COD Pending';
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
  'Delivered',
  'Cancelled',
];

export const TRACKING_STAGES: { status: FulfillmentStatus; label: string; caption: string }[] = [
  { status: 'Pending', label: 'Order Pending', caption: 'Received by GLORYA studio' },
  { status: 'Confirmed', label: 'Confirmed', caption: 'Verified & queued for pouring' },
  { status: 'Packed', label: 'Hand-Poured & Packed', caption: 'Inspected & gift-boxed' },
  { status: 'Shipped', label: 'Shipped', caption: 'Dispatched via priority courier' },
  { status: 'Delivered', label: 'Delivered', caption: 'Signed & received' },
];

export const FREE_SHIPPING_THRESHOLD_INR = 3000;
export const STANDARD_SHIPPING_FEE_INR = 150;

export const ORDERS_STORAGE_KEY = 'glorya_india_orders_v2';
export const CUSTOMERS_STORAGE_KEY = 'glorya_india_customers_v1';
export const ACTIVE_CUSTOMER_KEY = 'glorya_active_customer_email_v1';
export const ADMIN_SESSION_KEY = 'glorya_admin_authenticated_v2';

export function normalizeFulfillmentStatus(raw: string): FulfillmentStatus {
  switch (raw) {
    case 'Pending':
    case 'Confirmed':
    case 'Packed':
    case 'Shipped':
    case 'Delivered':
    case 'Cancelled':
      return raw;
    case 'Placed':
      return 'Pending';
    case 'Out for Delivery':
      return 'Shipped';
    default:
      return 'Pending';
  }
}

export const SEEDED_ORDERS: Order[] = [
  {
    id: 'GLR-1042',
    invoiceNumber: 'INV-GLR-2026-1042',
    createdAt: '2026-12-12T11:25:00.000Z',
    customerEmail: 'ananya.mehta@example.in',
    shipping: {
      fullName: 'Ananya Mehta',
      mobile: '9820411290',
      email: 'ananya.mehta@example.in',
      street: '1402 Sea Breeze Tower, Pali Hill, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pinCode: '400050',
    },
    items: [
      {
        candleId: 'glorya-15',
        name: 'Merry Christmas Wooden Dough Bowl Candle',
        collection: 'Festive Collection',
        unitPrice: 999,
        originalUnitPrice: 1429,
        quantity: 1,
        netWeight: '500 g (17.6 oz)',
        image: '/assets/aistudio/Gemini_Generated_Image_ohg1yaohg1yaohg1__1__d7caac5c.jpeg',
      },
      {
        candleId: 'glorya-11',
        name: 'Spiced Citrus & Wood Bowl Gift Candle',
        collection: 'Festive Collection',
        unitPrice: 499,
        originalUnitPrice: 713,
        quantity: 2,
        netWeight: '160 g (5.6 oz)',
        image: '/assets/aistudio/Gemini_Generated_Image_qef85iqef85iqef8__2__aeccc0d5.jpeg',
      },
    ],
    subtotal: 1997,
    shippingFee: 0,
    grandTotal: 1997,
    paymentMethod: 'Razorpay',
    paymentStatus: 'Paid',
    razorpayOrderId: 'order_P9kGLR1042Anan',
    razorpayPaymentId: 'pay_P9kGLR92847105',
    transactionId: 'pay_P9kGLR92847105',
    giftNote: 'Wishing you warmth and joy this Christmas — Love, Ananya',
    courierName: 'BlueDart Express',
    trackingNumber: 'BD784920145IN',
    fulfillmentStatus: 'Shipped',
  },
  {
    id: 'GLR-1041',
    invoiceNumber: 'INV-GLR-2026-1041',
    createdAt: '2026-12-11T16:10:00.000Z',
    customerEmail: 'kabir.nair@example.in',
    shipping: {
      fullName: 'Kabir Nair',
      mobile: '9845102934',
      email: 'kabir.nair@example.in',
      street: '42, 12th Main Road, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pinCode: '560038',
    },
    items: [
      {
        candleId: 'glorya-06',
        name: 'The Lotus Sanctuary Bowl Candle',
        collection: 'Sculptural Collection',
        unitPrice: 699,
        originalUnitPrice: 999,
        quantity: 1,
        netWeight: '380 g',
        image: '/assets/aistudio/Gemini_Generated_Image_uga0snuga0snuga0__2__aed7a052.jpeg',
      },
      {
        candleId: 'glorya-08',
        name: 'Ice Coffee Latte Candle',
        collection: 'Sculptural Collection',
        unitPrice: 699,
        originalUnitPrice: 999,
        quantity: 1,
        netWeight: '220 g',
        image: '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__3__6b215c83.jpeg',
      },
    ],
    subtotal: 1398,
    shippingFee: 150,
    grandTotal: 1548,
    paymentMethod: 'COD',
    paymentStatus: 'COD Pending',
    fulfillmentStatus: 'Packed',
  },
  {
    id: 'GLR-1040',
    invoiceNumber: 'INV-GLR-2026-1040',
    createdAt: '2026-12-10T09:45:00.000Z',
    customerEmail: 'meera.kapoor@example.in',
    shipping: {
      fullName: 'Meera Kapoor',
      mobile: '9811245780',
      email: 'meera.kapoor@example.in',
      street: 'B-28, Defence Colony',
      city: 'New Delhi',
      state: 'Delhi',
      pinCode: '110024',
    },
    items: [
      {
        candleId: 'glorya-07',
        name: 'The Royal Mithai Platter Candle',
        collection: 'Festive Gift Collection',
        unitPrice: 499,
        originalUnitPrice: 713,
        quantity: 2,
        netWeight: '310 g',
        image: '/assets/aistudio/Gemini_Generated_Image_s5ra7ks5ra7ks5ra_67b236b5.jpeg',
      },
      {
        candleId: 'glorya-01',
        name: 'Mini Bubble Candle Set of 4',
        collection: 'Festive Collection',
        unitPrice: 299,
        originalUnitPrice: 429,
        quantity: 2,
        netWeight: '160 g (Set of 4)',
        variant: 'Lavender',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.59.19_cdbd1a15.jpeg',
      },
    ],
    subtotal: 1596,
    shippingFee: 0,
    grandTotal: 1596,
    paymentMethod: 'Razorpay',
    paymentStatus: 'Paid',
    razorpayOrderId: 'order_P9kGLR1040Meer',
    razorpayPaymentId: 'pay_P9kGLR77410293',
    transactionId: 'pay_P9kGLR77410293',
    courierName: 'Delhivery Surface',
    trackingNumber: 'DLV9920148332',
    fulfillmentStatus: 'Delivered',
  },
  {
    id: 'GLR-1043',
    invoiceNumber: 'INV-GLR-2026-1043',
    createdAt: '2026-12-13T07:30:00.000Z',
    customerEmail: 'rohan.verma@example.in',
    shipping: {
      fullName: 'Rohan Verma',
      mobile: '9425201188',
      email: 'rohan.verma@example.in',
      street: 'Plot 18, Shankar Nagar Main Road',
      city: 'Raipur',
      state: 'Chhattisgarh',
      pinCode: '492007',
    },
    items: [
      {
        candleId: 'glorya-12',
        name: 'Crimson Holly & Bell Bubble Cube Candle',
        collection: 'Festive Collection',
        unitPrice: 399,
        originalUnitPrice: 570,
        quantity: 3,
        netWeight: '160 g (5.6 oz)',
        image: '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf_9c228157.jpeg',
      },
    ],
    subtotal: 1197,
    shippingFee: 0,
    grandTotal: 1197,
    paymentMethod: 'Razorpay',
    paymentStatus: 'Paid',
    razorpayOrderId: 'order_P9kGLR1043Roha',
    razorpayPaymentId: 'pay_P9kGLR61904412',
    transactionId: 'pay_P9kGLR61904412',
    giftNote: 'Secret Santa gift for the Raipur design team!',
    fulfillmentStatus: 'Confirmed',
  },
];

export const SEEDED_CUSTOMERS: CustomerAccount[] = [
  {
    id: 'cust-01',
    fullName: 'Ananya Mehta',
    email: 'ananya.mehta@example.in',
    phone: '9820411290',
    password: 'password123',
    createdAt: '2026-11-20T09:00:00.000Z',
  },
];

export function loadOrders(): Order[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(SEEDED_ORDERS));
      return SEEDED_ORDERS;
    }
    const parsed = JSON.parse(raw) as Order[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(SEEDED_ORDERS));
      return SEEDED_ORDERS;
    }
    return parsed.map((o) => ({
      ...o,
      fulfillmentStatus: normalizeFulfillmentStatus(o.fulfillmentStatus),
    }));
  } catch {
    return SEEDED_ORDERS;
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
    if (!raw) {
      window.localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(SEEDED_CUSTOMERS));
      return SEEDED_CUSTOMERS;
    }
    const parsed = JSON.parse(raw) as CustomerAccount[];
    return Array.isArray(parsed) ? parsed : SEEDED_CUSTOMERS;
  } catch {
    return SEEDED_CUSTOMERS;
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
