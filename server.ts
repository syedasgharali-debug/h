import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';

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

interface OrderItemInput {
  name: string;
  collection: string;
  unitPrice: number;
  quantity: number;
}

interface ValidatedOrderPayload {
  id: string;
  invoiceNumber: string;
  createdAt: string;
  paymentMethod: 'PhonePe' | 'COD';
  paymentStatus: string;
  transactionId?: string;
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

// Lightweight in-memory rate limit & order deduplication
const ipHitLog = new Map<string, number[]>();
const notifiedOrderIds = new Map<string, number>();

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const DEDUPE_TTL_MS = 30 * 60 * 1000;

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

function validateOrderBody(body: unknown): ValidatedOrderPayload | null {
  if (!body || typeof body !== 'object') return null;
  const raw = body as Record<string, unknown>;

  const id = cleanStr(raw.id, 40);
  const invoiceNumber = cleanStr(raw.invoiceNumber, 40);
  const createdAt = cleanStr(raw.createdAt, 60) || new Date().toISOString();
  const paymentMethod = raw.paymentMethod === 'PhonePe' ? 'PhonePe' : raw.paymentMethod === 'COD' ? 'COD' : null;
  const paymentStatus = cleanStr(raw.paymentStatus, 40);
  const transactionId = cleanStr(raw.transactionId, 80) || undefined;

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

  const shipRaw = raw.shipping as Record<string, unknown> | undefined;
  if (!shipRaw || typeof shipRaw !== 'object') return null;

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
    items.push({ name, collection, unitPrice, quantity });
  }

  return {
    id,
    invoiceNumber,
    createdAt,
    paymentMethod,
    paymentStatus: paymentStatus || (paymentMethod === 'PhonePe' ? 'Paid' : 'COD Pending'),
    transactionId,
    subtotal,
    shippingFee,
    grandTotal,
    shipping: { fullName, mobile, email, street, city, state, pinCode },
    items,
  };
}

function buildOrderPlainText(order: ValidatedOrderPayload): string {
  const itemLines = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name} × ${item.quantity} — ${formatINR(item.unitPrice * item.quantity)}`
    )
    .join('\n');

  const paymentLine =
    order.paymentMethod === 'PhonePe'
      ? `PhonePe UPI (${order.paymentStatus}${order.transactionId ? ` | Txn: ${order.transactionId}` : ''})`
      : `Cash on Delivery (${order.paymentStatus})`;

  return [
    `NEW GLORYA ORDER CONFIRMATION`,
    `Order ID: ${order.id}`,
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
    ``,
    `Subtotal: ${formatINR(order.subtotal)}`,
    `Shipping: ${order.shippingFee === 0 ? 'FREE' : formatINR(order.shippingFee)}`,
    `Grand Total (Incl. GST): ${formatINR(order.grandTotal)}`,
    `Payment: ${paymentLine}`,
  ].join('\n');
}

function buildOrderEmailHtml(order: ValidatedOrderPayload): string {
  const rowsHtml = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #171717;font-size:13px;color:#171717;">
          <strong>${escapeHtml(item.name)}</strong><br/>
          <span style="font-size:11px;color:#064E3B;">${escapeHtml(item.collection)}</span>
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
    order.paymentMethod === 'PhonePe'
      ? `PhonePe UPI (${order.paymentStatus}${order.transactionId ? ` · Txn ${order.transactionId}` : ''})`
      : `Cash on Delivery (${order.paymentStatus})`;

  return `<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#D8C3A5;font-family:Arial,Helvetica,sans-serif;color:#171717;">
  <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #171717;">
    <div style="background:#064E3B;color:#FFFFFF;padding:20px 24px;border-bottom:1px solid #171717;">
      <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#D8C3A5;">GLORYA CANDLE STUDIO</p>
      <h1 style="margin:6px 0 0;font-size:22px;font-weight:600;color:#FFFFFF;">New Order Received — ${escapeHtml(order.id)}</h1>
    </div>
    <div style="padding:24px;">
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;">
        A new order has been placed on the GLORYA storefront.
      </p>
      <div style="background:#D8C3A5;border:1px solid #171717;padding:14px 16px;margin-bottom:20px;font-size:13px;line-height:1.7;">
        <strong>Order ID:</strong> ${escapeHtml(order.id)}<br/>
        <strong>Invoice No:</strong> ${escapeHtml(order.invoiceNumber)}<br/>
        <strong>Payment:</strong> ${escapeHtml(paymentDisplay)}<br/>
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
  const subject = `GLORYA New Order ${order.id} — ${formatINR(order.grandTotal)} (${order.shipping.fullName})`;

  // Option A: SMTP (e.g., Gmail App Password for gloryacandle@gmail.com)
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

  // Option B: Resend API
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey && STORE_OWNER_EMAILS.length > 0) {
    const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'GLORYA Orders <onboarding@resend.dev>';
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
  // Option A: Meta WhatsApp Cloud API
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

  // Option B: Twilio WhatsApp API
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

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '50kb' }));

  app.post('/api/notify-order', async (req: Request, res: Response) => {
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

    const now = Date.now();
    for (const [key, ts] of notifiedOrderIds.entries()) {
      if (now - ts > DEDUPE_TTL_MS) notifiedOrderIds.delete(key);
    }
    if (notifiedOrderIds.has(order.id)) {
      res.json({
        ok: true,
        deduplicated: true,
        emailSent: false,
        whatsappSent: false,
      });
      return;
    }
    notifiedOrderIds.set(order.id, now);

    const plainText = buildOrderPlainText(order);
    const html = buildOrderEmailHtml(order);

    let emailResult: { sent: boolean; mode: 'smtp' | 'resend' | 'not_configured' } = {
      sent: false,
      mode: 'not_configured',
    };
    let whatsappResult: { sent: boolean; mode: 'meta' | 'twilio' | 'not_configured' } = {
      sent: false,
      mode: 'not_configured',
    };

    try {
      emailResult = await dispatchOwnerEmail(order, plainText, html);
    } catch (err) {
      console.error('[GLORYA] Order email dispatch failed:', err instanceof Error ? err.message : 'Unknown error');
    }

    try {
      whatsappResult = await dispatchOwnerWhatsApp(plainText);
    } catch (err) {
      console.error('[GLORYA] Order WhatsApp dispatch failed:', err instanceof Error ? err.message : 'Unknown error');
    }

    res.json({
      ok: true,
      emailSent: emailResult.sent,
      emailMode: emailResult.mode,
      whatsappSent: whatsappResult.sent,
      whatsappMode: whatsappResult.mode,
    });
  });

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

startServer().catch((err) => {
  console.error('Failed to start GLORYA server:', err);
  process.exit(1);
});
