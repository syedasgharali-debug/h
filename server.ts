import 'dotenv/config';
import crypto from 'crypto';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import { CANDLES } from './src/data/candles';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Server-locked notification recipients (callers cannot override destinations)
const STORE_OWNER_EMAILS = (
  process.env.ORDER_NOTIFICATION_EMAIL ||
  'gloryacandle@gmail.com,syedasgharkazmii@gmail.com'
)
  .split(',')
  .map((addr) => addr.trim())
  .filter((addr) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr));
const STORE_WHATSAPP_TO = (
  process.env.WHATSAPP_ORDER_TO || '917828892842'
).replace(/\D/g, '');

const PRIMARY_STORE_DOMAIN = 'https://www.gloryacandles.com';
const ALLOWED_PRODUCTION_ORIGINS = new Set([
  'https://www.gloryacandles.com',
  'https://gloryacandles.com',
]);

/**
 * Verifies that browser-originated payment & checkout mutations come from
 * https://www.gloryacandles.com (or the same host serving the app) rather than
 * an unauthorized third-party domain.
 */
function isAllowedStoreOrigin(req: Request): boolean {
  const origin = req.header('origin')?.trim();
  if (!origin) return true; // Non-CORS / same-origin fetch without Origin header
  if (ALLOWED_PRODUCTION_ORIGINS.has(origin)) return true;

  const requestHost = (req.header('x-forwarded-host') || req.header('host') || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  try {
    const parsed = new URL(origin);
    if (requestHost && parsed.host.toLowerCase() === requestHost) {
      return true;
    }
    const configuredAppUrl = process.env.APP_URL?.trim();
    if (configuredAppUrl && parsed.origin === new URL(configuredAppUrl).origin) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

// Authoritative server-side catalog lookup (never trust client-sent prices)
const AUTHORITATIVE_CATALOG = new Map(CANDLES.map((candle) => [candle.id, candle]));

interface OrderItemInput {
  candleId?: string;
  name: string;
  collection: string;
  unitPrice: number;
  originalUnitPrice?: number;
  quantity: number;
  netWeight?: string;
  variant?: string;
  image?: string;
}

interface ValidatedOrderPayload {
  id: string;
  invoiceNumber: string;
  createdAt: string;
  customerEmail?: string;
  paymentMethod: 'Razorpay' | 'COD' | 'PhonePe';
  paymentStatus: 'Paid' | 'Pending' | 'Failed' | 'COD Pending' | 'Refunded';
  transactionId?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  giftNote?: string;
  fulfillmentStatus?:
    | 'Pending'
    | 'Confirmed'
    | 'Packed'
    | 'Shipped'
    | 'Out for Delivery'
    | 'Delivered'
    | 'Cancelled';
  subtotal: number;
  shippingFee: number;
  grandTotal: number;
  shipping: {
    fullName: string;
    mobile: string;
    email: string;
    street: string;
    city: string;
    state: string;
    pinCode: string;
  };
  items: OrderItemInput[];
}

interface ServerRazorpayOrderRecord {
  order: ValidatedOrderPayload;
  amountPaise: number;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  createdAtMs: number;
}

// Lightweight in-memory rate limits, server-authoritative order store & webhook idempotency
const ipHitLog = new Map<string, number[]>();
const notifiedOrderIds = new Map<string, number>();
const serverOrdersById = new Map<string, ServerRazorpayOrderRecord>();
const serverOrderIdByRzpOrderId = new Map<string, string>();
const verifiedPaymentIds = new Map<string, string>(); // razorpay_payment_id -> internalOrderId (replay protection)
const processedWebhookEvents = new Map<string, number>();

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 30;
const DEDUPE_TTL_MS = 30 * 60 * 1000;
const WEBHOOK_EVENT_TTL_MS = 24 * 60 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHitLog.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipHitLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHitLog.set(ip, timestamps);
  return false;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

/**
 * Reads Razorpay secrets strictly from server-side process.env.
 * Never logs or exposes RAZORPAY_KEY_SECRET or RAZORPAY_WEBHOOK_SECRET.
 */
function getRazorpayServerConfig(): {
  keyId: string;
  keySecret: string;
  webhookSecret: string;
  configured: boolean;
  mode: 'live' | 'test' | 'unconfigured';
  maskedKeyId: string | null;
  webhookConfigured: boolean;
  missingKeys: string[];
} {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim() || '';
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim() || '';
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim() || '';

  const missingKeys: string[] = [];
  if (!keyId) missingKeys.push('RAZORPAY_KEY_ID');
  if (!keySecret) missingKeys.push('RAZORPAY_KEY_SECRET');
  if (!webhookSecret) missingKeys.push('RAZORPAY_WEBHOOK_SECRET');

  const configured = Boolean(keyId && keySecret);
  const mode: 'live' | 'test' | 'unconfigured' = !configured
    ? 'unconfigured'
    : keyId.startsWith('rzp_live_')
    ? 'live'
    : 'test';

  let maskedKeyId: string | null = null;
  if (keyId.length >= 8) {
    const prefix = keyId.slice(0, Math.min(9, keyId.length - 4));
    const suffix = keyId.slice(-4);
    maskedKeyId = `${prefix}••••${suffix}`;
  } else if (keyId) {
    maskedKeyId = '••••';
  }

  return {
    keyId,
    keySecret,
    webhookSecret,
    configured,
    mode,
    maskedKeyId,
    webhookConfigured: Boolean(webhookSecret),
    missingKeys,
  };
}

/**
 * Constant-time hex signature comparison to prevent timing attacks.
 */
function timingSafeHexEqual(expectedHex: string, actualHex: string): boolean {
  if (
    typeof expectedHex !== 'string' ||
    typeof actualHex !== 'string' ||
    expectedHex.length === 0 ||
    expectedHex.length !== actualHex.length ||
    !/^[0-9a-fA-F]+$/.test(expectedHex) ||
    !/^[0-9a-fA-F]+$/.test(actualHex)
  ) {
    return false;
  }

  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const actualBuf = Buffer.from(actualHex, 'hex');
  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

function validateShippingAddress(raw: unknown): ValidatedOrderPayload['shipping'] | null {
  if (!raw || typeof raw !== 'object') return null;
  const shipRaw = raw as Record<string, unknown>;

  const fullName = cleanStr(shipRaw.fullName, 120);
  const mobile = cleanStr(shipRaw.mobile, 20).replace(/\D/g, '').slice(-10);
  const email = cleanStr(shipRaw.email, 160).toLowerCase();
  const street = cleanStr(shipRaw.street, 240);
  const city = cleanStr(shipRaw.city, 80);
  const state = cleanStr(shipRaw.state, 80);
  const pinCode = cleanStr(shipRaw.pinCode, 10).replace(/\D/g, '').slice(0, 6);

  if (
    !fullName ||
    mobile.length !== 10 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !street ||
    !city ||
    !state ||
    pinCode.length !== 6
  ) {
    return null;
  }

  return { fullName, mobile, email, street, city, state, pinCode };
}

function validateOrderBody(body: unknown): ValidatedOrderPayload | null {
  if (!body || typeof body !== 'object') return null;
  const raw = body as Record<string, unknown>;

  const id = cleanStr(raw.id, 40);
  const invoiceNumber = cleanStr(raw.invoiceNumber, 40);
  const createdAt = cleanStr(raw.createdAt, 60) || new Date().toISOString();
  const paymentMethod =
    raw.paymentMethod === 'Razorpay'
      ? 'Razorpay'
      : raw.paymentMethod === 'COD'
      ? 'COD'
      : raw.paymentMethod === 'PhonePe'
      ? 'PhonePe'
      : null;

  const rawPaymentStatus = cleanStr(raw.paymentStatus, 40);
  const paymentStatus: ValidatedOrderPayload['paymentStatus'] =
    rawPaymentStatus === 'Paid' ||
    rawPaymentStatus === 'Pending' ||
    rawPaymentStatus === 'Failed' ||
    rawPaymentStatus === 'COD Pending'
      ? rawPaymentStatus
      : paymentMethod === 'COD'
      ? 'COD Pending'
      : 'Paid';

  const transactionId = cleanStr(raw.transactionId, 80) || undefined;
  const razorpayOrderId = cleanStr(raw.razorpayOrderId, 80) || undefined;
  const razorpayPaymentId = cleanStr(raw.razorpayPaymentId, 80) || undefined;
  const giftNote = cleanStr(raw.giftNote, 240) || undefined;

  if (!id || !invoiceNumber || !paymentMethod) return null;

  const subtotal = Number(raw.subtotal);
  const shippingFee = Number(raw.shippingFee);
  const grandTotal = Number(raw.grandTotal);
  if (
    !Number.isFinite(subtotal) ||
    subtotal < 0 ||
    !Number.isFinite(shippingFee) ||
    shippingFee < 0 ||
    !Number.isFinite(grandTotal) ||
    grandTotal <= 0
  ) {
    return null;
  }

  const shipping = validateShippingAddress(raw.shipping);
  if (!shipping) return null;

  if (!Array.isArray(raw.items) || raw.items.length === 0 || raw.items.length > 50) {
    return null;
  }

  const items: OrderItemInput[] = [];
  for (const item of raw.items) {
    if (!item || typeof item !== 'object') return null;
    const itemObj = item as Record<string, unknown>;
    const name = cleanStr(itemObj.name, 160);
    const collection = cleanStr(itemObj.collection, 80);
    const unitPrice = Number(itemObj.unitPrice);
    const quantity = Number(itemObj.quantity);
    if (
      !name ||
      !Number.isFinite(unitPrice) ||
      unitPrice < 0 ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 50
    ) {
      return null;
    }
    items.push({
      candleId: cleanStr(itemObj.candleId, 60) || undefined,
      name,
      collection,
      unitPrice,
      quantity,
      variant: cleanStr(itemObj.variant, 80) || undefined,
    });
  }

  return {
    id,
    invoiceNumber,
    createdAt,
    customerEmail: shipping.email,
    paymentMethod,
    paymentStatus,
    transactionId,
    razorpayOrderId,
    razorpayPaymentId,
    giftNote,
    subtotal,
    shippingFee,
    grandTotal,
    shipping,
    items,
  };
}

function buildOrderPlainText(order: ValidatedOrderPayload): string {
  const itemLines = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name}${item.variant ? ` (${item.variant})` : ''} × ${item.quantity} — ${formatINR(
          item.unitPrice * item.quantity
        )}`
    )
    .join('\n');

  const paymentLine =
    order.paymentMethod === 'Razorpay'
      ? `Razorpay Online (${order.paymentStatus}${
          order.razorpayPaymentId ? ` | Payment ID: ${order.razorpayPaymentId}` : ''
        }${order.razorpayOrderId ? ` | Order ID: ${order.razorpayOrderId}` : ''})`
      : order.paymentMethod === 'PhonePe'
      ? `PhonePe UPI (${order.paymentStatus}${order.transactionId ? ` | Txn: ${order.transactionId}` : ''})`
      : `Cash on Delivery (${order.paymentStatus})`;

  return [
    `NEW GLORYA ORDER CONFIRMATION`,
    `Order ID: #${order.id}`,
    `Invoice No: ${order.invoiceNumber}`,
    `Placed At: ${order.createdAt}`,
    ``,
    `Customer Details:`,
    `Name: ${order.shipping.fullName}`,
    `Mobile: +91 ${order.shipping.mobile}`,
    `Email: ${order.shipping.email}`,
    `Delivery Address: ${order.shipping.street}, ${order.shipping.city}, ${order.shipping.state} - ${order.shipping.pinCode}`,
    ``,
    `Items Ordered:`,
    itemLines,
    order.giftNote ? `\nHoliday Gift Note: "${order.giftNote}"` : '',
    ``,
    `Subtotal: ${formatINR(order.subtotal)}`,
    `Shipping: ${order.shippingFee === 0 ? 'FREE' : formatINR(order.shippingFee)}`,
    `Grand Total (Incl. GST): ${formatINR(order.grandTotal)}`,
    `Payment: ${paymentLine}`,
  ]
    .filter((line) => line !== '')
    .join('\n');
}

function buildOrderEmailHtml(order: ValidatedOrderPayload): string {
  const rowsHtml = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #171717;font-size:13px;color:#171717;">
          <strong>${escapeHtml(item.name)}</strong><br/>
          <span style="font-size:11px;color:#064E3B;">${escapeHtml(item.collection)}${
            item.variant ? ` · ${escapeHtml(item.variant)}` : ''
          }</span>
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #171717;font-size:13px;text-align:center;color:#171717;">
          ${item.quantity}
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #171717;font-size:13px;text-align:right;color:#171717;">
          ${escapeHtml(formatINR(item.unitPrice * item.quantity))}
        </td>
      </tr>`
    )
    .join('');

  const paymentDisplay =
    order.paymentMethod === 'Razorpay'
      ? `Razorpay (${order.paymentStatus}${
          order.razorpayPaymentId ? ` · Payment ${order.razorpayPaymentId}` : ''
        })`
      : order.paymentMethod === 'PhonePe'
      ? `PhonePe UPI (${order.paymentStatus}${order.transactionId ? ` · Txn ${order.transactionId}` : ''})`
      : `Cash on Delivery (${order.paymentStatus})`;

  return `<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#D8C3A5;font-family:Arial,Helvetica,sans-serif;color:#171717;">
  <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #171717;">
    <div style="background:#064E3B;color:#FFFFFF;padding:20px 24px;border-bottom:1px solid #171717;">
      <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#D8C3A5;">GLORYA CANDLE STUDIO</p>
      <h1 style="margin:6px 0 0;font-size:22px;font-weight:600;color:#FFFFFF;">New Order Received — #${escapeHtml(order.id)}</h1>
    </div>
    <div style="padding:24px;">
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;">
        A new order has been confirmed on the GLORYA storefront.
      </p>
      <div style="background:#D8C3A5;border:1px solid #171717;padding:14px 16px;margin-bottom:20px;font-size:13px;line-height:1.7;">
        <strong>Order ID:</strong> #${escapeHtml(order.id)}<br/>
        <strong>Invoice No:</strong> ${escapeHtml(order.invoiceNumber)}<br/>
        <strong>Payment:</strong> ${escapeHtml(paymentDisplay)}<br/>
        ${order.razorpayOrderId ? `<strong>Razorpay Order ID:</strong> ${escapeHtml(order.razorpayOrderId)}<br/>` : ''}
        <strong>Customer:</strong> ${escapeHtml(order.shipping.fullName)}<br/>
        <strong>Mobile:</strong> +91 ${escapeHtml(order.shipping.mobile)}<br/>
        <strong>Email:</strong> ${escapeHtml(order.shipping.email)}<br/>
        <strong>Shipping Address:</strong> ${escapeHtml(order.shipping.street)}, ${escapeHtml(order.shipping.city)}, ${escapeHtml(order.shipping.state)} — ${escapeHtml(order.shipping.pinCode)}
      </div>

      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #171717;margin-bottom:18px;">
        <thead>
          <tr style="background:#171717;color:#FFFFFF;">
            <th align="left" style="padding:10px 12px;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Creation</th>
            <th align="center" style="padding:10px 12px;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Qty</th>
            <th align="right" style="padding:10px 12px;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" style="font-size:13px;line-height:1.8;">
        <tr>
          <td>Subtotal</td>
          <td align="right">${escapeHtml(formatINR(order.subtotal))}</td>
        </tr>
        <tr>
          <td>Shipping</td>
          <td align="right">${order.shippingFee === 0 ? 'FREE' : escapeHtml(formatINR(order.shippingFee))}</td>
        </tr>
        <tr>
          <td style="padding-top:8px;border-top:1px solid #171717;font-size:15px;font-weight:700;">Grand Total (Incl. GST)</td>
          <td align="right" style="padding-top:8px;border-top:1px solid #171717;font-size:15px;font-weight:700;color:#064E3B;">${escapeHtml(formatINR(order.grandTotal))}</td>
        </tr>
      </table>
    </div>
  </div>
</body>
</html>`;
}

async function dispatchOwnerEmail(
  order: ValidatedOrderPayload,
  plainText: string,
  html: string
): Promise<{ sent: boolean; mode: 'smtp' | 'resend' | 'not_configured' }> {
  const subject = `GLORYA New Order #${order.id} — ${formatINR(order.grandTotal)} (${order.shipping.fullName})`;

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpUser && smtpPass) {
    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    if (STORE_OWNER_EMAILS.length === 0) {
      return { sent: false, mode: 'not_configured' };
    }

    await transporter.sendMail({
      from: `"GLORYA Candle Orders" <${smtpUser}>`,
      to: STORE_OWNER_EMAILS,
      replyTo: order.shipping.email,
      subject,
      text: plainText,
      html,
    });
    return { sent: true, mode: 'smtp' };
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey && STORE_OWNER_EMAILS.length > 0) {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || 'GLORYA Orders <onboarding@resend.dev>';
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: STORE_OWNER_EMAILS,
        reply_to: order.shipping.email,
        subject,
        text: plainText,
        html,
      }),
    });
    if (!res.ok) {
      throw new Error(`Resend HTTP ${res.status}`);
    }
    return { sent: true, mode: 'resend' };
  }

  return { sent: false, mode: 'not_configured' };
}

async function dispatchOwnerWhatsApp(
  plainText: string
): Promise<{ sent: boolean; mode: 'meta' | 'twilio' | 'not_configured' }> {
  const metaToken = process.env.WHATSAPP_CLOUD_TOKEN?.trim();
  const metaPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (metaToken && metaPhoneId && STORE_WHATSAPP_TO) {
    const safePhoneId = metaPhoneId.replace(/[^0-9]/g, '');
    const res = await fetch(`https://graph.facebook.com/v21.0/${safePhoneId}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${metaToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: STORE_WHATSAPP_TO,
        type: 'text',
        text: { body: plainText },
      }),
    });
    if (!res.ok) {
      throw new Error(`Meta WhatsApp HTTP ${res.status}`);
    }
    return { sent: true, mode: 'meta' };
  }

  const twilioSid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const twilioToken = process.env.TWILIO_AUTH_TOKEN?.trim();
  const twilioFrom = process.env.TWILIO_WHATSAPP_FROM?.trim();
  if (twilioSid && twilioToken && twilioFrom && STORE_WHATSAPP_TO) {
    const safeSid = twilioSid.replace(/[^A-Za-z0-9]/g, '');
    const fromFormatted = twilioFrom.startsWith('whatsapp:')
      ? twilioFrom
      : `whatsapp:${twilioFrom}`;
    const toFormatted = `whatsapp:+${STORE_WHATSAPP_TO}`;
    const params = new URLSearchParams({
      From: fromFormatted,
      To: toFormatted,
      Body: plainText,
    });
    const authHeader = Buffer.from(`${twilioSid}:${twilioToken}`).toString('base64');
    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${safeSid}/Messages.json`,
      {
        method: 'POST',
        headers: {
          Authorization: `Basic ${authHeader}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString(),
      }
    );
    if (!res.ok) {
      throw new Error(`Twilio WhatsApp HTTP ${res.status}`);
    }
    return { sent: true, mode: 'twilio' };
  }

  return { sent: false, mode: 'not_configured' };
}

async function notifyOwnerOnce(order: ValidatedOrderPayload): Promise<{
  emailSent: boolean;
  whatsappSent: boolean;
  deduplicated?: boolean;
}> {
  const now = Date.now();
  for (const [key, ts] of notifiedOrderIds.entries()) {
    if (now - ts > DEDUPE_TTL_MS) notifiedOrderIds.delete(key);
  }
  if (notifiedOrderIds.has(order.id)) {
    return { emailSent: false, whatsappSent: false, deduplicated: true };
  }
  notifiedOrderIds.set(order.id, now);

  const plainText = buildOrderPlainText(order);
  const html = buildOrderEmailHtml(order);

  let emailSent = false;
  let whatsappSent = false;

  try {
    const emailRes = await dispatchOwnerEmail(order, plainText, html);
    emailSent = emailRes.sent;
  } catch (err) {
    console.error(
      '[GLORYA] Order email dispatch failed:',
      err instanceof Error ? err.message : 'Unknown error'
    );
  }

  try {
    const waRes = await dispatchOwnerWhatsApp(plainText);
    whatsappSent = waRes.sent;
  } catch (err) {
    console.error(
      '[GLORYA] Order WhatsApp dispatch failed:',
      err instanceof Error ? err.message : 'Unknown error'
    );
  }

  return { emailSent, whatsappSent };
}

const ORDER_TOKEN_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

/**
 * Signs an authoritative pending order snapshot using server-only RAZORPAY_KEY_SECRET
 * so verification stays 100% tamper-proof even across serverless cold starts (e.g. Vercel).
 */
function signOrderToken(
  record: { order: ValidatedOrderPayload; amountPaise: number; razorpayOrderId: string },
  keySecret: string
): string {
  const payloadJson = JSON.stringify({
    order: record.order,
    amountPaise: record.amountPaise,
    razorpayOrderId: record.razorpayOrderId,
    exp: Date.now() + ORDER_TOKEN_TTL_MS,
  });
  const payloadB64 = Buffer.from(payloadJson, 'utf8').toString('base64url');
  const sigHex = crypto.createHmac('sha256', keySecret).update(payloadB64).digest('hex');
  return `${payloadB64}.${sigHex}`;
}

function verifyOrderToken(
  token: string,
  keySecret: string
): ServerRazorpayOrderRecord | null {
  if (!token || typeof token !== 'string') return null;
  const dotIdx = token.lastIndexOf('.');
  if (dotIdx <= 0) return null;
  const payloadB64 = token.slice(0, dotIdx);
  const sigHex = token.slice(dotIdx + 1);
  if (!payloadB64 || !sigHex) return null;

  const expectedHex = crypto.createHmac('sha256', keySecret).update(payloadB64).digest('hex');
  if (!timingSafeHexEqual(expectedHex, sigHex)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      order?: ValidatedOrderPayload;
      amountPaise?: number;
      razorpayOrderId?: string;
      exp?: number;
    };
    if (
      !parsed ||
      !parsed.order ||
      !parsed.razorpayOrderId ||
      !Number.isFinite(parsed.amountPaise) ||
      !Number.isFinite(parsed.exp) ||
      Date.now() > Number(parsed.exp)
    ) {
      return null;
    }
    return {
      order: parsed.order,
      amountPaise: Number(parsed.amountPaise),
      razorpayOrderId: parsed.razorpayOrderId,
      createdAtMs: Date.now(),
    };
  } catch {
    return null;
  }
}

export function createApiApp() {
  const app = express();
  app.set('trust proxy', 1);

  /* ==========================================================================
   * 1. IDEMPOTENT RAZORPAY WEBHOOK ENDPOINT (Raw Body HMAC-SHA256 Verification)
   * Mounted BEFORE express.json() so signature verification runs on exact raw bytes.
   * ======================================================================== */
  app.post(
    '/api/razorpay/webhook',
    express.raw({ type: 'application/json', limit: '256kb' }),
    async (req: Request, res: Response) => {
      const cfg = getRazorpayServerConfig();
      if (!cfg.webhookSecret) {
        res.status(503).json({
          ok: false,
          error: 'RAZORPAY_WEBHOOK_SECRET is not configured on the server.',
        });
        return;
      }

      const receivedSignature = req.header('x-razorpay-signature')?.trim() || '';
      const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from('');
      if (!receivedSignature || rawBody.length === 0) {
        res.status(400).json({ ok: false, error: 'Missing Razorpay webhook signature or payload.' });
        return;
      }

      const expectedSignature = crypto
        .createHmac('sha256', cfg.webhookSecret)
        .update(rawBody)
        .digest('hex');

      if (!timingSafeHexEqual(expectedSignature, receivedSignature)) {
        res.status(400).json({ ok: false, error: 'Invalid Razorpay webhook signature.' });
        return;
      }

      let payload: Record<string, unknown>;
      try {
        payload = JSON.parse(rawBody.toString('utf8')) as Record<string, unknown>;
      } catch {
        res.status(400).json({ ok: false, error: 'Malformed JSON payload.' });
        return;
      }

      const eventType = cleanStr(payload.event, 80);
      const paymentEntity = (
        (payload.payload as Record<string, unknown> | undefined)?.payment as
          | Record<string, unknown>
          | undefined
      )?.entity as Record<string, unknown> | undefined;

      const rzpPaymentId = cleanStr(paymentEntity?.id, 80);
      const rzpOrderId = cleanStr(paymentEntity?.order_id, 80);
      const paidAmountPaise = Number(paymentEntity?.amount);
      const webhookEventId =
        req.header('x-razorpay-event-id')?.trim() || `${eventType}:${rzpPaymentId || rzpOrderId}`;

      // Prune expired idempotency records and prevent duplicate processing
      const now = Date.now();
      for (const [key, ts] of processedWebhookEvents.entries()) {
        if (now - ts > WEBHOOK_EVENT_TTL_MS) processedWebhookEvents.delete(key);
      }
      if (webhookEventId && processedWebhookEvents.has(webhookEventId)) {
        res.status(200).json({ ok: true, deduplicated: true });
        return;
      }
      if (webhookEventId) {
        processedWebhookEvents.set(webhookEventId, now);
      }

      const internalOrderId = rzpOrderId ? serverOrderIdByRzpOrderId.get(rzpOrderId) : undefined;
      const record = internalOrderId ? serverOrdersById.get(internalOrderId) : undefined;

      if ((eventType === 'payment.captured' || eventType === 'order.paid') && record) {
        const paidCurrency = cleanStr(paymentEntity?.currency, 10).toUpperCase();
        // Verify captured amount & currency match server-authoritative order
        if (
          (Number.isFinite(paidAmountPaise) && paidAmountPaise !== record.amountPaise) ||
          (paidCurrency && paidCurrency !== 'INR')
        ) {
          console.error(
            `[GLORYA] Webhook amount/currency mismatch for order ${record.order.id}: expected ${record.amountPaise} INR, got ${paidAmountPaise} ${paidCurrency}`
          );
          res.status(400).json({ ok: false, error: 'Captured amount or currency mismatch.' });
          return;
        }

        if (rzpPaymentId) {
          const existingOrderForPayment = verifiedPaymentIds.get(rzpPaymentId);
          if (existingOrderForPayment && existingOrderForPayment !== record.order.id) {
            res.status(400).json({ ok: false, error: 'Payment ID already associated with another order.' });
            return;
          }
          verifiedPaymentIds.set(rzpPaymentId, record.order.id);
        }

        if (record.order.paymentStatus !== 'Paid') {
          record.razorpayPaymentId = rzpPaymentId || record.razorpayPaymentId;
          record.order.paymentStatus = 'Paid';
          record.order.fulfillmentStatus = 'Confirmed';
          record.order.razorpayPaymentId = rzpPaymentId || record.order.razorpayPaymentId;
          record.order.transactionId = rzpPaymentId || record.order.transactionId;
          await notifyOwnerOnce(record.order);
        }
      } else if (eventType === 'payment.failed' && record) {
        if (record.order.paymentStatus !== 'Paid') {
          record.order.paymentStatus = 'Failed';
          record.order.razorpayPaymentId = rzpPaymentId || record.order.razorpayPaymentId;
        }
      } else if (eventType === 'refund.created' && record) {
        record.order.paymentStatus = 'Refunded';
      }

      res.status(200).json({ ok: true, received: eventType || 'acknowledged' });
    }
  );

  // Standard JSON parser for all non-webhook routes
  app.use(express.json({ limit: '50kb' }));

  /* ==========================================================================
   * 2. MASKED RAZORPAY GATEWAY STATUS (Zero secrets exposed)
   * ======================================================================== */
  app.get('/api/razorpay/status', (_req: Request, res: Response) => {
    const cfg = getRazorpayServerConfig();
    res.json({
      configured: cfg.configured,
      mode: cfg.mode,
      maskedKeyId: cfg.maskedKeyId,
      webhookConfigured: cfg.webhookConfigured,
      missingKeys: cfg.missingKeys,
    });
  });

  /* ==========================================================================
   * 3. SERVER-SIDE ORDER CREATION & AUTHORITATIVE PRICE CALCULATION
   * POST /api/razorpay/create-order
   * ======================================================================== */
  app.post('/api/razorpay/create-order', async (req: Request, res: Response) => {
    if (!isAllowedStoreOrigin(req)) {
      res.status(403).json({ ok: false, error: 'Unauthorized checkout origin.' });
      return;
    }
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many requests. Please try again shortly.' });
      return;
    }

    const cfg = getRazorpayServerConfig();
    if (!cfg.configured) {
      res.status(503).json({
        ok: false,
        code: 'RAZORPAY_NOT_CONFIGURED',
        error:
          'Online payment gateway is currently being activated. Please try again shortly or use Cash on Delivery (COD).',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request body.' });
      return;
    }

    const shipping = validateShippingAddress(body.customer);
    if (!shipping) {
      res.status(400).json({
        ok: false,
        error: 'Please complete all required Indian delivery address fields (valid 10-digit mobile & 6-digit PIN).',
      });
      return;
    }

    if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50) {
      res.status(400).json({ ok: false, error: 'Cart must contain at least one valid product.' });
      return;
    }

    // Look up authoritative prices directly from server catalog (ignore any client price!)
    const resolvedItems: OrderItemInput[] = [];
    let authoritativeSubtotal = 0;

    for (const rawItem of body.items) {
      if (!rawItem || typeof rawItem !== 'object') {
        res.status(400).json({ ok: false, error: 'Invalid item entry in cart.' });
        return;
      }
      const row = rawItem as Record<string, unknown>;
      const productId = cleanStr(row.productId, 60);
      const variant = cleanStr(row.variant, 80) || undefined;
      const quantity = Number(row.quantity);

      if (!productId || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        res.status(400).json({ ok: false, error: 'Invalid product ID or quantity.' });
        return;
      }

      const catalogCandle = AUTHORITATIVE_CATALOG.get(productId);
      if (!catalogCandle) {
        res.status(400).json({
          ok: false,
          error: `Product "${productId}" could not be verified against the server catalog.`,
        });
        return;
      }

      const unitPrice = catalogCandle.price; // Authoritative discounted selling price in INR
      authoritativeSubtotal += unitPrice * quantity;

      resolvedItems.push({
        candleId: catalogCandle.id,
        name: catalogCandle.name,
        collection: catalogCandle.collection,
        unitPrice,
        originalUnitPrice: catalogCandle.originalPrice,
        quantity,
        netWeight: catalogCandle.specs.netWeight,
        variant,
        image: catalogCandle.image,
      });
    }

    if (authoritativeSubtotal <= 0) {
      res.status(400).json({ ok: false, error: 'Calculated order amount must be greater than zero.' });
      return;
    }

    // Prepaid online orders via Razorpay receive complimentary Pan-India shipping
    const shippingFee = 0;
    const grandTotalINR = authoritativeSubtotal + shippingFee;
    const amountPaise = Math.round(grandTotalINR * 100);

    let internalOrderId = `GLR-${crypto.randomInt(100000, 999999)}`;
    while (serverOrdersById.has(internalOrderId)) {
      internalOrderId = `GLR-${crypto.randomInt(100000, 999999)}`;
    }
    const invoiceNumber = `INV-GLR-2026-${crypto.randomInt(10000, 99999)}`;
    const giftNote = cleanStr(body.giftNote, 240) || undefined;

    try {
      const authHeader = Buffer.from(`${cfg.keyId}:${cfg.keySecret}`).toString('base64');
      const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${authHeader}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amountPaise,
          currency: 'INR',
          receipt: internalOrderId,
          payment_capture: 1,
          notes: {
            internalOrderId,
            storeDomain: PRIMARY_STORE_DOMAIN,
            customerEmail: shipping.email,
            customerName: shipping.fullName,
          },
        }),
      });

      const rzpData = (await rzpRes.json().catch(() => ({}))) as {
        id?: string;
        amount?: number;
        currency?: string;
        error?: { description?: string };
      };

      if (!rzpRes.ok || !rzpData.id) {
        console.error('[GLORYA] Razorpay order creation failed:', rzpRes.status);
        res.status(502).json({
          ok: false,
          error:
            rzpData.error?.description ||
            'Unable to start Razorpay checkout right now. Please retry or choose Cash on Delivery.',
        });
        return;
      }

      const pendingOrder: ValidatedOrderPayload = {
        id: internalOrderId,
        invoiceNumber,
        createdAt: new Date().toISOString(),
        customerEmail: shipping.email,
        shipping,
        items: resolvedItems,
        subtotal: authoritativeSubtotal,
        shippingFee,
        grandTotal: grandTotalINR,
        paymentMethod: 'Razorpay',
        paymentStatus: 'Pending',
        razorpayOrderId: rzpData.id,
        giftNote,
        fulfillmentStatus: 'Pending',
      };

      const pendingRecord: ServerRazorpayOrderRecord = {
        order: pendingOrder,
        amountPaise,
        razorpayOrderId: rzpData.id,
        createdAtMs: Date.now(),
      };
      serverOrdersById.set(internalOrderId, pendingRecord);
      serverOrderIdByRzpOrderId.set(rzpData.id, internalOrderId);

      const orderToken = signOrderToken(pendingRecord, cfg.keySecret);

      // Return ONLY safe public fields + server-signed orderToken (zero secrets exposed)
      res.json({
        ok: true,
        razorpayOrderId: rzpData.id,
        amount: amountPaise,
        currency: 'INR',
        keyId: cfg.keyId,
        internalOrderId,
        orderToken,
      });
    } catch (err) {
      console.error(
        '[GLORYA] Razorpay network error:',
        err instanceof Error ? err.message : 'Unknown error'
      );
      res.status(502).json({
        ok: false,
        error: 'Unable to reach Razorpay servers right now. Please try again in a moment.',
      });
    }
  });

  /* ==========================================================================
   * 4. CRYPTOGRAPHIC HMAC-SHA256 SIGNATURE VERIFICATION
   * POST /api/razorpay/verify-payment
   * ======================================================================== */
  app.post('/api/razorpay/verify-payment', async (req: Request, res: Response) => {
    if (!isAllowedStoreOrigin(req)) {
      res.status(403).json({ ok: false, verified: false, error: 'Unauthorized verification origin.' });
      return;
    }
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many requests. Please try again shortly.' });
      return;
    }

    const cfg = getRazorpayServerConfig();
    if (!cfg.configured) {
      res.status(503).json({
        ok: false,
        error: 'Razorpay secret key is not configured on the server.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const razorpayOrderId = cleanStr(body?.razorpay_order_id, 100);
    const razorpayPaymentId = cleanStr(body?.razorpay_payment_id, 100);
    const razorpaySignature = cleanStr(body?.razorpay_signature, 200);
    const internalOrderId = cleanStr(body?.internalOrderId, 60);
    const orderToken = typeof body?.orderToken === 'string' ? body.orderToken.trim() : '';

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature || !internalOrderId) {
      res.status(400).json({
        ok: false,
        verified: false,
        error: 'Missing required payment verification parameters.',
      });
      return;
    }

    let record = serverOrdersById.get(internalOrderId);
    if (!record && orderToken) {
      const recovered = verifyOrderToken(orderToken, cfg.keySecret);
      if (
        recovered &&
        recovered.order.id === internalOrderId &&
        recovered.razorpayOrderId === razorpayOrderId
      ) {
        record = recovered;
        serverOrdersById.set(internalOrderId, record);
        serverOrderIdByRzpOrderId.set(razorpayOrderId, internalOrderId);
      }
    }

    if (!record || record.razorpayOrderId !== razorpayOrderId) {
      res.status(400).json({
        ok: false,
        verified: false,
        error: 'Order reference mismatch. Payment could not be verified.',
      });
      return;
    }

    // Replay protection: prevent reusing a single payment ID across multiple orders
    const existingOrderForPayment = verifiedPaymentIds.get(razorpayPaymentId);
    if (existingOrderForPayment && existingOrderForPayment !== internalOrderId) {
      res.status(400).json({
        ok: false,
        verified: false,
        error: 'This payment reference has already been used for another order.',
      });
      return;
    }

    // Idempotent return if this exact order + payment was already verified
    if (record.order.paymentStatus === 'Paid' && record.razorpayPaymentId === razorpayPaymentId) {
      res.json({
        ok: true,
        verified: true,
        order: record.order,
        emailSent: false,
        whatsappSent: false,
      });
      return;
    }

    // 1. Cryptographic HMAC-SHA256 signature verification using server-only RAZORPAY_KEY_SECRET
    const expectedSignature = crypto
      .createHmac('sha256', cfg.keySecret)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest('hex');

    if (!timingSafeHexEqual(expectedSignature, razorpaySignature)) {
      record.order.paymentStatus = 'Failed';
      res.status(400).json({
        ok: false,
        verified: false,
        error: 'Cryptographic payment signature verification failed.',
      });
      return;
    }

    // 2. Live Razorpay Payments API audit: confirm exact amount, currency, order binding & capture
    const authHeader = Buffer.from(`${cfg.keyId}:${cfg.keySecret}`).toString('base64');
    try {
      const paymentLookupRes = await fetch(
        `https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpayPaymentId)}`,
        {
          method: 'GET',
          headers: { Authorization: `Basic ${authHeader}`, Accept: 'application/json' },
        }
      );

      if (!paymentLookupRes.ok) {
        res.status(502).json({
          ok: false,
          verified: false,
          error: 'Could not confirm payment status with Razorpay. Please retry verification.',
        });
        return;
      }

      const paymentData = (await paymentLookupRes.json()) as {
        id?: string;
        order_id?: string;
        amount?: number;
        currency?: string;
        status?: string;
      };

      if (
        paymentData.order_id !== razorpayOrderId ||
        paymentData.amount !== record.amountPaise ||
        String(paymentData.currency || '').toUpperCase() !== 'INR'
      ) {
        record.order.paymentStatus = 'Failed';
        res.status(400).json({
          ok: false,
          verified: false,
          error: 'Payment amount, currency, or order reference did not match the server order.',
        });
        return;
      }

      // If payment is authorized but not yet auto-captured, capture exact server amount immediately
      if (paymentData.status === 'authorized') {
        const captureRes = await fetch(
          `https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpayPaymentId)}/capture`,
          {
            method: 'POST',
            headers: {
              Authorization: `Basic ${authHeader}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              amount: record.amountPaise,
              currency: 'INR',
            }),
          }
        );

        if (!captureRes.ok) {
          res.status(502).json({
            ok: false,
            verified: false,
            error: 'Payment was authorized but capture confirmation is pending. Contact support with your Payment ID.',
          });
          return;
        }
      } else if (paymentData.status !== 'captured') {
        record.order.paymentStatus = paymentData.status === 'refunded' ? 'Refunded' : 'Failed';
        res.status(400).json({
          ok: false,
          verified: false,
          error: `Payment is not completed (status: ${paymentData.status || 'unknown'}).`,
        });
        return;
      }
    } catch (err) {
      console.error(
        '[GLORYA] Razorpay payment verification lookup error:',
        err instanceof Error ? err.message : 'Unknown error'
      );
      res.status(502).json({
        ok: false,
        verified: false,
        error: 'Temporary network issue confirming payment with Razorpay. Please retry.',
      });
      return;
    }

    // Verified & captured! Lock payment ID, mark Paid & Confirmed, and notify store owner once
    verifiedPaymentIds.set(razorpayPaymentId, internalOrderId);
    record.razorpayPaymentId = razorpayPaymentId;
    record.order.paymentStatus = 'Paid';
    record.order.fulfillmentStatus = 'Confirmed';
    record.order.razorpayOrderId = razorpayOrderId;
    record.order.razorpayPaymentId = razorpayPaymentId;
    record.order.transactionId = razorpayPaymentId;

    const notify = await notifyOwnerOnce(record.order);

    res.json({
      ok: true,
      verified: true,
      order: record.order,
      emailSent: notify.emailSent,
      whatsappSent: notify.whatsappSent,
    });
  });

  /* ==========================================================================
   * 5. ORDER STATUS RECONCILIATION (Rate-limited, non-PII status check)
   * ======================================================================== */
  app.get('/api/razorpay/order-status/:internalOrderId', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many requests.' });
      return;
    }

    const internalOrderId = cleanStr(req.params.internalOrderId, 60);
    const record = serverOrdersById.get(internalOrderId);
    if (!record) {
      res.status(404).json({ ok: false, error: 'Order not found.' });
      return;
    }
    res.json({
      ok: true,
      internalOrderId: record.order.id,
      paymentStatus: record.order.paymentStatus,
      fulfillmentStatus: record.order.fulfillmentStatus,
      razorpayOrderId: record.order.razorpayOrderId,
      razorpayPaymentId: record.order.razorpayPaymentId,
    });
  });

  /* ==========================================================================
   * 6. COD ORDER OWNER NOTIFICATION ROUTE (Blocks spoofed "Paid" online alerts)
   * ======================================================================== */
  app.post('/api/notify-order', async (req: Request, res: Response) => {
    if (!isAllowedStoreOrigin(req)) {
      res.status(403).json({ ok: false, error: 'Unauthorized request origin.' });
      return;
    }
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many requests. Please try again shortly.' });
      return;
    }

    const order = validateOrderBody(req.body);
    if (!order) {
      res.status(400).json({ ok: false, error: 'Invalid order payload.' });
      return;
    }

    // Online prepaid orders are notified strictly after server-side Razorpay verification
    if (order.paymentMethod !== 'COD') {
      res.status(403).json({
        ok: false,
        error: 'Online payment orders must be verified through /api/razorpay/verify-payment.',
      });
      return;
    }

    // Recompute COD totals from authoritative server catalog when product IDs match
    let authoritativeSubtotal = 0;
    const normalizedItems: OrderItemInput[] = [];
    for (const item of order.items) {
      const catalogCandle = item.candleId ? AUTHORITATIVE_CATALOG.get(item.candleId) : undefined;
      const unitPrice = catalogCandle ? catalogCandle.price : item.unitPrice;
      authoritativeSubtotal += unitPrice * item.quantity;
      normalizedItems.push({
        ...item,
        name: catalogCandle ? catalogCandle.name : item.name,
        collection: catalogCandle ? catalogCandle.collection : item.collection,
        unitPrice,
      });
    }

    const codShippingFee = authoritativeSubtotal >= 3000 ? 0 : 150;
    const authoritativeCodOrder: ValidatedOrderPayload = {
      ...order,
      items: normalizedItems,
      subtotal: authoritativeSubtotal,
      shippingFee: codShippingFee,
      grandTotal: authoritativeSubtotal + codShippingFee,
      paymentMethod: 'COD',
      paymentStatus: 'COD Pending',
      fulfillmentStatus: 'Pending',
    };

    const notify = await notifyOwnerOnce(authoritativeCodOrder);

    res.json({
      ok: true,
      deduplicated: Boolean(notify.deduplicated),
      emailSent: notify.emailSent,
      whatsappSent: notify.whatsappSent,
    });
  });

  return app;
}

async function startServer() {
  const app = createApiApp();

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'Not found' });
        return;
      }
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(503).send('Build output not found. Run npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GLORYA server running on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error('Failed to start GLORYA server:', err);
    process.exit(1);
  });
}
