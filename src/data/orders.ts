export type FulfillmentStatus =
  | 'Placed'
  | 'Packed'
  | 'Shipped'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export type PaymentStatus = 'Paid' | 'COD Pending';
export type PaymentMethod = 'PhonePe' | 'COD';

export interface OrderItem {
  candleId: string;
  name: string;
  collection: string;
  unitPrice: number;
  quantity: number;
  netWeight: string;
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
  'Placed',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

export const TRACKING_STAGES: { status: FulfillmentStatus; label: string; caption: string }[] = [
  { status: 'Placed', label: 'Order Placed', caption: 'Confirmed in atelier queue' },
  { status: 'Packed', label: 'Hand-Poured & Packed', caption: 'Inspected & archival boxed' },
  { status: 'Shipped', label: 'Shipped', caption: 'Dispatched via priority courier' },
  { status: 'Out for Delivery', label: 'Out for Delivery', caption: 'Arriving at your address today' },
  { status: 'Delivered', label: 'Delivered', caption: 'Signed & received' },
];

export const FREE_SHIPPING_THRESHOLD_INR = 3000;
export const STANDARD_SHIPPING_FEE_INR = 199;

export const ORDERS_STORAGE_KEY = 'glorya_india_orders_v1';
export const CUSTOMERS_STORAGE_KEY = 'glorya_india_customers_v1';
export const ACTIVE_CUSTOMER_KEY = 'glorya_active_customer_email_v1';
export const ADMIN_SESSION_KEY = 'glorya_admin_authenticated_v1';

export const SEEDED_ORDERS: Order[] = [
  {
    id: 'GLR-IN-8421',
    invoiceNumber: 'INV-GLR-2026-0841',
    createdAt: '2026-12-01T10:15:00.000Z',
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
        candleId: 'glorya-01',
        name: 'Winter Wonderland Candle',
        collection: 'Winter',
        unitPrice: 2850,
        quantity: 2,
        netWeight: '280g / 9.8 oz',
      },
      {
        candleId: 'glorya-11',
        name: 'Fluted Sandalwood & Cashmere',
        collection: 'Woody & Amber',
        unitPrice: 3150,
        quantity: 1,
        netWeight: '285g / 10.0 oz',
      },
    ],
    subtotal: 8850,
    shippingFee: 0,
    grandTotal: 8850,
    paymentMethod: 'PhonePe',
    paymentStatus: 'Paid',
    transactionId: 'TXN_PP_9284710542',
    fulfillmentStatus: 'Shipped',
  },
  {
    id: 'GLR-IN-8422',
    invoiceNumber: 'INV-GLR-2026-0842',
    createdAt: '2026-12-02T14:40:00.000Z',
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
        candleId: 'glorya-13',
        name: 'Cashmere Oud Reserve',
        collection: 'Woody & Amber',
        unitPrice: 4999,
        quantity: 1,
        netWeight: '330g / 11.6 oz',
      },
    ],
    subtotal: 4999,
    shippingFee: 0,
    grandTotal: 4999,
    paymentMethod: 'COD',
    paymentStatus: 'COD Pending',
    fulfillmentStatus: 'Packed',
  },
  {
    id: 'GLR-IN-8423',
    invoiceNumber: 'INV-GLR-2026-0843',
    createdAt: '2026-12-03T18:20:00.000Z',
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
        candleId: 'glorya-02',
        name: 'Snow Village Ceramic Candle',
        collection: 'Winter',
        unitPrice: 2299,
        quantity: 1,
        netWeight: '210g / 7.4 oz',
      },
      {
        candleId: 'glorya-18',
        name: 'Amalfi Citron & Verbena',
        collection: 'Floral & Citrus',
        unitPrice: 1299,
        quantity: 1,
        netWeight: '215g / 7.6 oz',
      },
    ],
    subtotal: 3598,
    shippingFee: 0,
    grandTotal: 3598,
    paymentMethod: 'PhonePe',
    paymentStatus: 'Paid',
    transactionId: 'TXN_PP_7741029384',
    fulfillmentStatus: 'Delivered',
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
    return parsed;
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
