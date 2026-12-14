import type { Order, ShippingAddress } from '../data/orders';

export interface RazorpayGatewayStatus {
  ok?: boolean;
  configured: boolean;
  hasKeyId?: boolean;
  hasKeySecret?: boolean;
  hasWebhookSecret?: boolean;
  keyMode?: 'live' | 'test' | 'unknown';
  mode: 'live' | 'test' | 'unconfigured';
  maskedKeyId: string | null;
  webhookConfigured: boolean;
  missingKeys: string[];
  vercelEnv?: string;
}

export interface CreateRazorpayOrderPayload {
  items: {
    productId: string;
    variant?: string;
    quantity: number;
  }[];
  customer: ShippingAddress;
  giftNote?: string;
}

export interface CreateRazorpayOrderResponse {
  ok: boolean;
  razorpayOrderId?: string;
  amount?: number; // paise
  currency?: 'INR';
  keyId?: string;
  internalOrderId?: string;
  orderToken?: string;
  code?: string;
  missingKeys?: string[];
  error?: string;
}

export interface VerifyRazorpayPaymentPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  internalOrderId: string;
  orderToken?: string;
}

export interface VerifyRazorpayPaymentResponse {
  ok: boolean;
  verified?: boolean;
  order?: Order;
  emailSent?: boolean;
  whatsappSent?: boolean;
  error?: string;
}

export interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export interface RazorpayFailureResponse {
  error?: {
    code?: string;
    description?: string;
    source?: string;
    step?: string;
    reason?: string;
    metadata?: {
      order_id?: string;
      payment_id?: string;
    };
  };
}

export interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  image?: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme?: {
    color?: string;
  };
  modal?: {
    ondismiss?: () => void;
    escape?: boolean;
    confirm_close?: boolean;
    backdropclose?: boolean;
  };
  handler: (response: RazorpaySuccessResponse) => void;
}

interface RazorpayInstance {
  open: () => void;
  close?: () => void;
  on: (event: 'payment.failed', callback: (response: RazorpayFailureResponse) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayCheckoutOptions) => RazorpayInstance;
  }
}

const RAZORPAY_CHECKOUT_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';
const SCRIPT_LOAD_TIMEOUT_MS = 12000;

let scriptLoadPromise: Promise<boolean> | null = null;

/**
 * Dynamically loads the official Razorpay Standard Checkout SDK once per session,
 * with a timeout safeguard so a blocked or offline CDN never hangs checkout.
 */
export function loadRazorpayCheckoutScript(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);

  if (scriptLoadPromise) return scriptLoadPromise;

  scriptLoadPromise = new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      if (!ok) scriptLoadPromise = null;
      resolve(ok);
    };

    const timer = window.setTimeout(() => {
      finish(Boolean(window.Razorpay));
    }, SCRIPT_LOAD_TIMEOUT_MS);

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${RAZORPAY_CHECKOUT_SCRIPT_URL}"]`
    );
    if (existing) {
      if (window.Razorpay) {
        finish(true);
        return;
      }
      existing.addEventListener('load', () => finish(Boolean(window.Razorpay)), { once: true });
      existing.addEventListener('error', () => finish(false), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = RAZORPAY_CHECKOUT_SCRIPT_URL;
    script.async = true;
    script.onload = () => finish(Boolean(window.Razorpay));
    script.onerror = () => finish(false);
    document.body.appendChild(script);
  });

  return scriptLoadPromise;
}

export async function fetchRazorpayStatus(): Promise<RazorpayGatewayStatus> {
  try {
    const res = await fetch(`/api/razorpay/status?_t=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
        'Cache-Control': 'no-cache',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const data = (await res.json()) as Partial<RazorpayGatewayStatus>;
    const configured = Boolean(data.configured);
    return {
      ok: Boolean(data.ok ?? true),
      configured,
      hasKeyId: Boolean(data.hasKeyId),
      hasKeySecret: Boolean(data.hasKeySecret),
      hasWebhookSecret: Boolean(data.hasWebhookSecret),
      keyMode: data.keyMode ?? 'unknown',
      mode: data.mode ?? (configured ? 'live' : 'unconfigured'),
      maskedKeyId: data.maskedKeyId ?? null,
      webhookConfigured: Boolean(data.webhookConfigured ?? data.hasWebhookSecret),
      missingKeys: Array.isArray(data.missingKeys) ? data.missingKeys : [],
      vercelEnv: data.vercelEnv,
    };
  } catch {
    return {
      ok: false,
      configured: false,
      hasKeyId: false,
      hasKeySecret: false,
      hasWebhookSecret: false,
      keyMode: 'unknown',
      mode: 'unconfigured',
      maskedKeyId: null,
      webhookConfigured: false,
      missingKeys: ['RAZORPAY_KEY_ID', 'RAZORPAY_KEY_SECRET', 'RAZORPAY_WEBHOOK_SECRET'],
    };
  }
}

export async function createRazorpayOrder(
  payload: CreateRazorpayOrderPayload
): Promise<CreateRazorpayOrderResponse> {
  const res = await fetch('/api/razorpay/create-order', {
    method: 'POST',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => null)) as CreateRazorpayOrderResponse | null;
  if (!res.ok || !data) {
    return {
      ok: false,
      code: data?.code,
      missingKeys: data?.missingKeys,
      error:
        data?.error ||
        (res.status >= 500
          ? 'Payment server is temporarily unavailable (HTTP 500). Please retry in a moment or choose Cash on Delivery.'
          : 'Unable to initiate Razorpay order. Please check your details and try again.'),
    };
  }
  return data;
}

export async function verifyRazorpayPayment(
  payload: VerifyRazorpayPaymentPayload
): Promise<VerifyRazorpayPaymentResponse> {
  const res = await fetch('/api/razorpay/verify-payment', {
    method: 'POST',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => null)) as VerifyRazorpayPaymentResponse | null;
  if (!res.ok || !data) {
    return {
      ok: false,
      verified: false,
      error:
        data?.error ||
        'Payment verification could not reach the server. Please retry or contact support with your Payment ID.',
    };
  }
  return data;
}
