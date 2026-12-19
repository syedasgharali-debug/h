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
  retryable?: boolean;
  processing?: boolean;
  order?: Order;
  emailSent?: boolean;
  whatsappSent?: boolean;
  error?: string;
}

export interface ReconcileRazorpayOrderPayload {
  internalOrderId: string;
  razorpayOrderId: string;
  orderToken: string;
}

export interface ReconcileRazorpayOrderResponse {
  ok: boolean;
  paid?: boolean;
  status?: 'captured' | 'processing' | 'failed' | 'unpaid' | 'pending';
  failureReason?: string;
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
  timeout?: number;
  remember_customer?: boolean;
  retry?: {
    enabled: boolean;
    max_count?: number;
  };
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
const SCRIPT_LOAD_TIMEOUT_MS = 15000;

let scriptLoadPromise: Promise<boolean> | null = null;

function waitMs(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function fetchJsonWithTimeout<T>(
  url: string,
  init: RequestInit,
  timeoutMs = 18000
): Promise<{ ok: boolean; status: number; data: T | null }> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...init, signal: controller.signal });
    const data = (await res.json().catch(() => null)) as T | null;
    return { ok: res.ok, status: res.status, data };
  } finally {
    window.clearTimeout(timer);
  }
}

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
    const { ok, status, data } = await fetchJsonWithTimeout<Partial<RazorpayGatewayStatus>>(
      `/api/razorpay/status?_t=${Date.now()}`,
      {
        method: 'GET',
        cache: 'no-store',
        headers: {
          Accept: 'application/json',
          'Cache-Control': 'no-cache',
        },
      },
      10000
    );
    if (!ok || !data) {
      throw new Error(`HTTP ${status}`);
    }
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
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const { ok, status, data } = await fetchJsonWithTimeout<CreateRazorpayOrderResponse>(
        '/api/razorpay/create-order',
        {
          method: 'POST',
          cache: 'no-store',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        },
        25000
      );
      if (!ok || !data) {
        return {
          ok: false,
          code: data?.code,
          missingKeys: data?.missingKeys,
          error:
            data?.error ||
            (status >= 500
              ? 'Payment server is temporarily unavailable. Please retry in a moment or choose Cash on Delivery.'
              : 'Unable to initiate Razorpay order. Please check your details and try again.'),
        };
      }
      return data;
    } catch (err) {
      if (attempt === 0) {
        await waitMs(900);
        continue;
      }
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      return {
        ok: false,
        error: isAbort
          ? 'Razorpay server took too long to respond. Please tap Retry Razorpay Payment.'
          : 'Could not reach the payment server. Please ensure you are on https://www.gloryacandles.com and tap Retry Razorpay Payment.',
      };
    }
  }
  return {
    ok: false,
    error: 'Unable to reach the payment server right now. Please tap Retry Razorpay Payment.',
  };
}

export async function verifyRazorpayPayment(
  payload: VerifyRazorpayPaymentPayload
): Promise<VerifyRazorpayPaymentResponse> {
  let lastError: VerifyRazorpayPaymentResponse | null = null;

  // Retry up to 2 additional times on transient network, 5xx, or 202 UPI-settling responses
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const { ok, status, data } = await fetchJsonWithTimeout<VerifyRazorpayPaymentResponse>(
        '/api/razorpay/verify-payment',
        {
          method: 'POST',
          cache: 'no-store',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        },
        18000
      );

      if (ok && data?.verified && data.order) {
        return data;
      }

      const shouldRetry =
        attempt < 2 && (status === 202 || status >= 500 || Boolean(data?.retryable));
      if (shouldRetry) {
        lastError = data ?? {
          ok: false,
          verified: false,
          retryable: true,
          error: 'Confirming your payment with Razorpay...',
        };
        await waitMs(1400 * (attempt + 1));
        continue;
      }

      return {
        ok: false,
        verified: false,
        retryable: Boolean(data?.retryable),
        processing: Boolean(data?.processing),
        error:
          data?.error ||
          'Payment verification could not complete yet. Please tap Check Payment Status below.',
      };
    } catch {
      lastError = {
        ok: false,
        verified: false,
        retryable: true,
        error:
          'Network interruption while verifying payment. Your payment is safe — tap Check Payment Status to confirm.',
      };
      if (attempt < 2) {
        await waitMs(1400 * (attempt + 1));
      }
    }
  }

  return (
    lastError ?? {
      ok: false,
      verified: false,
      retryable: true,
      error:
        'Payment verification could not reach the server. Please tap Check Payment Status or contact support.',
    }
  );
}

export async function reconcileRazorpayOrder(
  payload: ReconcileRazorpayOrderPayload
): Promise<ReconcileRazorpayOrderResponse> {
  try {
    const { ok, data } = await fetchJsonWithTimeout<ReconcileRazorpayOrderResponse>(
      '/api/razorpay/reconcile-order',
      {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      },
      15000
    );
    if (!ok || !data) {
      return { ok: false, paid: false, status: 'pending' };
    }
    return data;
  } catch {
    return { ok: false, paid: false, status: 'pending' };
  }
}
