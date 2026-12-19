import crypto from 'crypto';

// Server-locked notification recipients (callers cannot override destination)
const LOCKED_NOTIFICATION_EMAILS = [
  'syedasgharkazmii@gmail.com',
  'gloryacandle@gmail.com',
];
const STORE_OWNER_EMAILS = Array.from(
  new Set([
    ...LOCKED_NOTIFICATION_EMAILS,
    ...(process.env.ORDER_NOTIFICATION_EMAIL || '')
      .split(',')
      .map((addr) => addr.trim().toLowerCase())
      .filter((addr) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr)),
  ])
);

const STORE_WHATSAPP_TO = (process.env.WHATSAPP_ORDER_TO || '917828892842').replace(/\D/g, '');

export const PRIMARY_STORE_DOMAIN = 'https://www.gloryacandles.com';
const ALLOWED_PRODUCTION_ORIGINS = new Set([
  'https://www.gloryacandles.com',
  'https://gloryacandles.com',
]);

// Server-authoritative product catalog (never trust client-sent prices)
const AUTHORITATIVE_CATALOG_ITEMS = [
  {
    id: 'glorya-01',
    name: 'Mini Bubble Candle Set of 4',
    collection: 'Festive Collection',
    price: 299,
    originalPrice: 429,
    netWeight: '130 g',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.59.19_cdbd1a15.jpeg',
  },
  {
    id: 'glorya-02',
    name: 'Ladoo Luxe Candle Set',
    collection: 'Festive Collection',
    price: 1199,
    originalPrice: undefined,
    netWeight: '95 g',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.45__1__3dab291a.jpeg',
  },
  {
    id: 'glorya-03',
    name: 'Sculpted Fluted Pillar Candle',
    collection: 'Sculptural Collection',
    price: 599,
    originalPrice: 856,
    netWeight: '208 g',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.29__1__dfa8e072.jpeg',
  },
  {
    id: 'glorya-04',
    name: 'Snowflake Floral Candle Set',
    collection: 'Premium Gift Collection',
    price: 299,
    originalPrice: 429,
    netWeight: '115 g',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.14_e1fafa37.jpeg',
  },
  {
    id: 'glorya-05',
    name: 'Winter Wonderland Candle',
    collection: 'Festive Collection',
    price: 399,
    originalPrice: 570,
    netWeight: '67 g',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.21.11_c2d1258b.jpeg',
  },
  {
    id: 'glorya-06',
    name: 'The Lotus Sanctuary Bowl Candle',
    collection: 'Sculptural Collection',
    price: 699,
    originalPrice: 999,
    netWeight: '450 g (15.8 oz)',
    image: '/assets/aistudio/Gemini_Generated_Image_uga0snuga0snuga0__2__aed7a052.jpeg',
  },
  {
    id: 'glorya-07',
    name: 'The Royal Mithai Platter Candle',
    collection: 'Festive Gift Collection',
    price: 499,
    originalPrice: 713,
    netWeight: '480 g (16.9 oz)',
    image: '/assets/aistudio/Gemini_Generated_Image_s5ra7ks5ra7ks5ra_67b236b5.jpeg',
  },
  {
    id: 'glorya-08',
    name: 'Ice Coffee Latte Candle',
    collection: 'Sculptural Collection',
    price: 699,
    originalPrice: 999,
    netWeight: '150 g (5.3 oz)',
    image: '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__3__6b215c83.jpeg',
  },
  {
    id: 'glorya-09',
    name: 'Ice Blueberry Milk Candle',
    collection: 'Sculptural Collection',
    price: 699,
    originalPrice: 999,
    netWeight: '150 g (5.3 oz)',
    image: '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__4__d33136dd.jpeg',
  },
  {
    id: 'glorya-10',
    name: 'Ice Matcha Latte Candle',
    collection: 'Sculptural Collection',
    price: 699,
    originalPrice: 999,
    netWeight: '150 g (5.3 oz)',
    image: '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__7__5ac7c8a1.jpeg',
  },
  {
    id: 'glorya-11',
    name: 'Golden Pine Christmas Tree Candle',
    collection: 'Festive Collection',
    price: 399,
    originalPrice: 570,
    netWeight: '165 g',
    image: '/assets/aistudio/Gemini_Generated_Image_fhfef3fhfef3fhfe__1__ef429235.jpeg',
  },
  {
    id: 'glorya-12',
    name: 'Rustic Coconut Shell Holiday Candle',
    collection: 'Festive Collection',
    price: 449,
    originalPrice: 641,
    netWeight: '180 g',
    image: '/assets/aistudio/Gemini_Generated_Image_nehd5pnehd5pnehd_1690c1fd.jpeg',
  },
  {
    id: 'glorya-13',
    name: 'Merry Christmas Carved Wood Bowl Candle',
    collection: 'Festive Gift Collection',
    price: 899,
    originalPrice: 1284,
    netWeight: '380 g',
    image: '/assets/aistudio/Gemini_Generated_Image_ohg1yaohg1yaohg1__1__d7caac5c.jpeg',
  },
  {
    id: 'glorya-14',
    name: 'Ivory Sculpted Santa Claus Candle',
    collection: 'Festive Collection',
    price: 349,
    originalPrice: 499,
    netWeight: '145 g',
    image: '/assets/aistudio/Gemini_Generated_Image_pwz4e1pwz4e1pwz4_b4a6a56c.jpeg',
  },
  {
    id: 'glorya-15',
    name: 'Spiced Orange & Cinnamon Wood Bowl Candle',
    collection: 'Woody & Amber',
    price: 699,
    originalPrice: 999,
    netWeight: '240 g',
    image: '/assets/aistudio/Gemini_Generated_Image_qef85iqef85iqef8_7cc5faa3.jpeg',
  },
  {
    id: 'glorya-16',
    name: 'Nordic Ivory Reindeer Candle',
    collection: 'Festive Collection',
    price: 349,
    originalPrice: 499,
    netWeight: '130 g',
    image: '/assets/aistudio/Gemini_Generated_Image_tw1bjutw1bjutw1b_2619d5bc.jpeg',
  },
  {
    id: 'glorya-17',
    name: 'Cozy Knit Christmas Stocking Candle',
    collection: 'Festive Collection',
    price: 399,
    originalPrice: 570,
    netWeight: '155 g',
    image: '/assets/aistudio/Gemini_Generated_Image_zcjnhwzcjnhwzcjn_c1d85491.jpeg',
  },
  {
    id: 'glorya-18',
    name: 'Crimson Holly Bubble Cube Candle',
    collection: 'Festive Collection',
    price: 299,
    originalPrice: 429,
    netWeight: '150 g',
    image: '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf_9c228157.jpeg',
  },
  {
    id: 'glorya-19',
    name: 'Emerald Poinsettia Bubble Cube Candle',
    collection: 'Festive Collection',
    price: 299,
    originalPrice: 429,
    netWeight: '150 g',
    image: '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__3__7119de46.jpeg',
  },
  {
    id: 'glorya-20',
    name: 'Ivory Frosted Berry Bubble Cube Candle',
    collection: 'Premium Gift Collection',
    price: 299,
    originalPrice: 429,
    netWeight: '150 g',
    image: '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__6__0e1f1649.jpeg',
  },
];

const AUTHORITATIVE_CATALOG = new Map(
  AUTHORITATIVE_CATALOG_ITEMS.map((item) => [item.id, item])
);

// In-memory rate limits, order cache & replay/idempotency tracking
const ipHitLog = new Map();
const notifiedOrderIds = new Map();
const serverOrdersById = new Map();
const serverOrderIdByRzpOrderId = new Map();
const verifiedPaymentIds = new Map();
const processedWebhookEvents = new Map();

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 40;
const DEDUPE_TTL_MS = 30 * 60 * 1000;
const WEBHOOK_EVENT_TTL_MS = 24 * 60 * 60 * 1000;
const ORDER_TOKEN_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

function getHeader(req, name) {
  if (typeof req.header === 'function') {
    return req.header(name) || '';
  }
  const val = req.headers?.[name.toLowerCase()];
  if (Array.isArray(val)) return val[0] || '';
  return typeof val === 'string' ? val : '';
}

function getClientIp(req) {
  const fwd = getHeader(req, 'x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

function applyAllowedCors(req, res) {
  const origin = getHeader(req, 'origin').trim();
  if (origin && isAllowedStoreOrigin(req)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Cache-Control');
    res.setHeader('Access-Control-Max-Age', '600');
  }
}

function handlePreflight(req, res) {
  if (req.method !== 'OPTIONS') return false;
  applyAllowedCors(req, res);
  res.statusCode = 204;
  res.end();
  return true;
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('CDN-Cache-Control', 'no-store');
  res.setHeader('Vercel-CDN-Cache-Control', 'no-store');
  res.setHeader('Pragma', 'no-cache');
  res.end(JSON.stringify(payload));
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipHitLog.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipHitLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHitLog.set(ip, timestamps);
  return false;
}

function isAllowedStoreOrigin(req) {
  const origin = getHeader(req, 'origin').trim();
  if (!origin) return true;
  if (ALLOWED_PRODUCTION_ORIGINS.has(origin)) return true;

  const requestHost = (getHeader(req, 'x-forwarded-host') || getHeader(req, 'host') || '')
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

function escapeHtml(raw) {
  return String(raw)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanStr(val, maxLen) {
  if (typeof val !== 'string') return '';
  return val.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

function formatINR(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function withTimeout(promise, timeoutMs, fallbackValue) {
  let timer;
  try {
    return await Promise.race([
      promise,
      new Promise((resolve) => {
        timer = setTimeout(() => resolve(fallbackValue), timeoutMs);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Cleans an environment variable value (trims whitespace and accidental wrapping quotes).
 */
function cleanEnvValue(raw) {
  if (typeof raw !== 'string') return '';
  return raw.trim().replace(/^["']|["']$/g, '').trim();
}

/**
 * Case-insensitive, whitespace/punctuation-tolerant environment variable reader.
 * Handles exact keys first, then normalized keys (e.g. lowercase or accidental spaces in key names).
 */
function readEnvNormalized(normalizedMap, ...names) {
  for (const name of names) {
    const exact = cleanEnvValue(process.env[name]);
    if (exact) return exact;
    const norm = name.trim().toUpperCase().replace(/[^A-Z0-9]+/g, '_');
    const found = normalizedMap.get(norm);
    if (found) return found;
  }
  return '';
}

const KEY_ID_ENV_NAMES = [
  'RAZORPAY_KEY_ID',
  'RAZORPAY_API_KEY',
  'RAZORPAY_LIVE_KEY_ID',
  'RAZORPAY_TEST_KEY_ID',
  'RAZORPAY_KEY',
  'RAZOR_KEY_ID',
  'RAZERPAY_KEY_ID',
  'RZP_KEY_ID',
  'RZP_LIVE_KEY_ID',
  'KEY_ID',
  'NEXT_PUBLIC_RAZORPAY_KEY_ID',
  'VITE_RAZORPAY_KEY_ID',
];

const KEY_SECRET_ENV_NAMES = [
  'RAZORPAY_KEY_SECRET',
  'RAZORPAY_API_SECRET',
  'RAZORPAY_LIVE_KEY_SECRET',
  'RAZORPAY_TEST_KEY_SECRET',
  'RAZORPAY_SECRET',
  'RAZORPAY_SECRET_KEY',
  'RAZOR_KEY_SECRET',
  'RAZERPAY_KEY_SECRET',
  'RZP_KEY_SECRET',
  'RZP_SECRET',
  'KEY_SECRET',
  'SECRET_KEY',
];

const WEBHOOK_SECRET_ENV_NAMES = [
  'RAZORPAY_WEBHOOK_SECRET',
  'RAZORPAY_WEBHOOK_KEY',
  'RAZORPAY_WEBHOOK',
  'RAZOR_WEBHOOK_SECRET',
  'RAZERPAY_WEBHOOK_SECRET',
  'RZP_WEBHOOK_SECRET',
  'WEBHOOK_SECRET',
  'WEBHOOK_KEY',
];

const KEY_ID_NAME_SET = new Set(KEY_ID_ENV_NAMES);
const KEY_SECRET_NAME_SET = new Set(KEY_SECRET_ENV_NAMES);
const WEBHOOK_SECRET_NAME_SET = new Set(WEBHOOK_SECRET_ENV_NAMES);
const ALL_RAZORPAY_VAR_NAMES = new Set([
  ...KEY_ID_ENV_NAMES,
  ...KEY_SECRET_ENV_NAMES,
  ...WEBHOOK_SECRET_ENV_NAMES,
]);

function normalizeEnvName(raw) {
  return cleanEnvValue(raw).toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_+|_+$/g, '');
}

/**
 * Strips accidental leading var-name prefixes if pasted like "RAZORPAY_KEY_ID=rzp_live_..."
 * and rejects placeholder values equal to the variable name itself.
 */
function sanitizeCredentialCandidate(raw, aliases) {
  let cleaned = cleanEnvValue(raw);
  if (!cleaned) return '';
  for (const alias of aliases) {
    const prefixRe = new RegExp(`^${alias}\\s*[:=\\s]+`, 'i');
    if (prefixRe.test(cleaned)) {
      cleaned = cleanEnvValue(cleaned.replace(prefixRe, ''));
    }
  }
  if (!cleaned || ALL_RAZORPAY_VAR_NAMES.has(normalizeEnvName(cleaned))) {
    return '';
  }
  return cleaned;
}

/**
 * Reads Razorpay credentials strictly from server-side process.env.
 * Never logs or exposes RAZORPAY_KEY_SECRET or RAZORPAY_WEBHOOK_SECRET.
 * Automatically handles trimmed quotes, normalized aliases, and accidentally swapped Key/Value
 * pairs in hosting dashboards (e.g., value placed in Key column and RAZORPAY_KEY_ID in Value column).
 * Checkout requires ONLY RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET (not webhook secret).
 */
export function getRazorpayServerConfig() {
  const normalizedEnv = new Map();
  const detectedRazorpayEnvVars = [];
  let swappedEnvDetected = false;

  for (const [rawKey, rawVal] of Object.entries(process.env)) {
    const cleanedKey = cleanEnvValue(rawKey);
    const cleanedVal = cleanEnvValue(rawVal);

    // Only report safe uppercase variable names (never echo raw credential-like strings)
    if (
      /^[A-Z][A-Z0-9_]{2,45}$/.test(cleanedKey) &&
      /RAZOR|RAZER|RZP/.test(cleanedKey) &&
      !cleanedKey.startsWith('RZP_LIVE_') &&
      !cleanedKey.startsWith('RZP_TEST_')
    ) {
      detectedRazorpayEnvVars.push(cleanedKey);
    }

    if (!cleanedVal) continue;
    const normKey = normalizeEnvName(cleanedKey);
    if (normKey && !normalizedEnv.has(normKey)) {
      normalizedEnv.set(normKey, cleanedVal);
    }
  }

  let keyId = sanitizeCredentialCandidate(
    readEnvNormalized(normalizedEnv, ...KEY_ID_ENV_NAMES),
    KEY_ID_ENV_NAMES
  );
  let keySecret = sanitizeCredentialCandidate(
    readEnvNormalized(normalizedEnv, ...KEY_SECRET_ENV_NAMES),
    KEY_SECRET_ENV_NAMES
  );
  let webhookSecret = sanitizeCredentialCandidate(
    readEnvNormalized(normalizedEnv, ...WEBHOOK_SECRET_ENV_NAMES),
    WEBHOOK_SECRET_ENV_NAMES
  );

  // Smart fallback across any RAZORPAY/RZP-named env vars if custom naming was used
  if (!keyId || !keySecret || !webhookSecret) {
    for (const [normKey, val] of normalizedEnv.entries()) {
      if (!/RAZOR|RAZER|RZP/.test(normKey)) continue;
      if (!keyId && (val.startsWith('rzp_live_') || val.startsWith('rzp_test_'))) {
        keyId = val;
      } else if (!webhookSecret && normKey.includes('WEBHOOK')) {
        webhookSecret = sanitizeCredentialCandidate(val, WEBHOOK_SECRET_ENV_NAMES);
      } else if (!keySecret && normKey.includes('SECR') && !normKey.includes('WEBHOOK')) {
        keySecret = sanitizeCredentialCandidate(val, KEY_SECRET_ENV_NAMES);
      }
    }
  }

  // Swapped Key/Value rescue: handles hosting dashboards where the credential was typed
  // into the Key column and the variable name (e.g. RAZORPAY_KEY_ID) into the Value column,
  // or where Key ID was placed in Key and Key Secret in Value on a single row.
  if (!keyId || !keySecret || !webhookSecret) {
    for (const [rawKey, rawVal] of Object.entries(process.env)) {
      const cleanedKey = cleanEnvValue(rawKey);
      const cleanedVal = cleanEnvValue(rawVal);
      if (!cleanedKey) continue;

      const normKey = normalizeEnvName(cleanedKey);
      const normVal = normalizeEnvName(cleanedVal);
      if (ALL_RAZORPAY_VAR_NAMES.has(normKey)) continue;

      const keyLooksLikeRzpId =
        cleanedKey.startsWith('rzp_live_') || cleanedKey.startsWith('rzp_test_');

      if (!keyId && (keyLooksLikeRzpId || KEY_ID_NAME_SET.has(normVal))) {
        keyId = cleanedKey;
        swappedEnvDetected = true;
        // If user entered Key ID in Key box and Key Secret directly in Value box on the same row
        if (
          keyLooksLikeRzpId &&
          !keySecret &&
          cleanedVal.length >= 16 &&
          /^[A-Za-z0-9_=-]+$/.test(cleanedVal) &&
          !ALL_RAZORPAY_VAR_NAMES.has(normVal) &&
          !/RAZOR|RAZER|RZP|KEY_ID|API_KEY|WEBHOOK/.test(normVal)
        ) {
          keySecret = cleanedVal;
        }
        continue;
      }

      if (!cleanedVal) continue;

      if (
        !webhookSecret &&
        (WEBHOOK_SECRET_NAME_SET.has(normVal) ||
          (normVal.includes('WEBHOOK') && normVal.length <= 40))
      ) {
        webhookSecret = cleanedKey;
        swappedEnvDetected = true;
      } else if (
        !keySecret &&
        !normVal.includes('WEBHOOK') &&
        (KEY_SECRET_NAME_SET.has(normVal) ||
          normVal.includes('KEY_SECRET') ||
          normVal.includes('SECRET_KEY') ||
          normVal.includes('API_SECRET') ||
          ((normVal.includes('RAZOR') || normVal.includes('RAZER') || normVal.includes('RZP')) &&
            normVal.includes('SECR')))
      ) {
        keySecret = cleanedKey;
        swappedEnvDetected = true;
      }
    }
  }

  const hasKeyId = Boolean(keyId);
  const hasKeySecret = Boolean(keySecret);
  const hasWebhookSecret = Boolean(webhookSecret);
  const configured = hasKeyId && hasKeySecret;

  const missingKeys = [];
  if (!hasKeyId) missingKeys.push('RAZORPAY_KEY_ID');
  if (!hasKeySecret) missingKeys.push('RAZORPAY_KEY_SECRET');
  if (!hasWebhookSecret) missingKeys.push('RAZORPAY_WEBHOOK_SECRET');

  const keyMode = keyId.startsWith('rzp_live_')
    ? 'live'
    : keyId.startsWith('rzp_test_')
    ? 'test'
    : 'unknown';

  const mode = !configured
    ? 'unconfigured'
    : keyMode === 'live'
    ? 'live'
    : 'test';

  let maskedKeyId = null;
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
    hasKeyId,
    hasKeySecret,
    hasWebhookSecret,
    keyMode,
    mode,
    maskedKeyId,
    webhookConfigured: hasWebhookSecret,
    missingKeys,
    swappedEnvDetected,
    vercelEnv: process.env.VERCEL_ENV || process.env.NODE_ENV || 'unknown',
    vercelUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || null,
    gitCommit: process.env.VERCEL_GIT_COMMIT_SHA ? process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7) : null,
    detectedRazorpayEnvVars,
  };
}

function timingSafeHexEqual(expectedHex, actualHex) {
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

async function readRawBody(req, maxBytes = 256 * 1024) {
  if (Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === 'string') return Buffer.from(req.body, 'utf8');

  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > maxBytes) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(buf);
  }
  if (chunks.length > 0) {
    return Buffer.concat(chunks);
  }
  if (req.body && typeof req.body === 'object') {
    return Buffer.from(JSON.stringify(req.body), 'utf8');
  }
  return Buffer.alloc(0);
}

async function readJsonBody(req, maxBytes = 64 * 1024) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body;
  }
  const raw = await readRawBody(req, maxBytes);
  if (raw.length === 0) return null;
  try {
    return JSON.parse(raw.toString('utf8'));
  } catch {
    return null;
  }
}

function validateShippingAddress(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const fullName = cleanStr(raw.fullName, 120);
  const mobile = cleanStr(raw.mobile, 20).replace(/\D/g, '').slice(-10);
  const email = cleanStr(raw.email, 160).toLowerCase();
  const street = cleanStr(raw.street, 240);
  const city = cleanStr(raw.city, 80);
  const state = cleanStr(raw.state, 80);
  const pinCode = cleanStr(raw.pinCode, 10).replace(/\D/g, '').slice(0, 6);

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

function validateCodOrderBody(body) {
  if (!body || typeof body !== 'object') return null;

  const id = cleanStr(body.id, 40);
  const invoiceNumber = cleanStr(body.invoiceNumber, 40);
  const createdAt = cleanStr(body.createdAt, 60) || new Date().toISOString();
  const paymentMethod =
    body.paymentMethod === 'Razorpay'
      ? 'Razorpay'
      : body.paymentMethod === 'COD'
      ? 'COD'
      : body.paymentMethod === 'PhonePe'
      ? 'PhonePe'
      : null;

  if (!id || !invoiceNumber || !paymentMethod) return null;

  const shipping = validateShippingAddress(body.shipping);
  if (!shipping) return null;

  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50) {
    return null;
  }

  const items = [];
  for (const item of body.items) {
    if (!item || typeof item !== 'object') return null;
    const name = cleanStr(item.name, 160);
    const collection = cleanStr(item.collection, 80);
    const unitPrice = Number(item.unitPrice);
    const quantity = Number(item.quantity);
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
    const rawImg = cleanStr(item.image, 260);
    const safeImage =
      rawImg.startsWith('/assets/') || rawImg.startsWith('/src/assets/') ? rawImg : undefined;
    items.push({
      candleId: cleanStr(item.candleId, 60) || undefined,
      name,
      collection,
      unitPrice,
      quantity,
      netWeight: cleanStr(item.netWeight, 40) || undefined,
      variant: cleanStr(item.variant, 80) || undefined,
      image: safeImage,
    });
  }

  return {
    id,
    invoiceNumber,
    createdAt,
    customerEmail: shipping.email,
    paymentMethod,
    paymentStatus: 'COD Pending',
    giftNote: cleanStr(body.giftNote, 240) || undefined,
    subtotal: Number(body.subtotal) || 0,
    shippingFee: Number(body.shippingFee) || 0,
    grandTotal: Number(body.grandTotal) || 0,
    shipping,
    items,
  };
}

function signOrderToken(record, keySecret) {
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

function verifyOrderToken(token, keySecret) {
  if (!token || typeof token !== 'string') return null;
  const dotIdx = token.lastIndexOf('.');
  if (dotIdx <= 0) return null;
  const payloadB64 = token.slice(0, dotIdx);
  const sigHex = token.slice(dotIdx + 1);
  if (!payloadB64 || !sigHex) return null;

  const expectedHex = crypto.createHmac('sha256', keySecret).update(payloadB64).digest('hex');
  if (!timingSafeHexEqual(expectedHex, sigHex)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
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

function resolveStoreImageUrl(imagePath) {
  if (typeof imagePath !== 'string') return '';
  const trimmed = imagePath.trim();
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('/src/assets/')) {
    return `${PRIMARY_STORE_DOMAIN}${encodeURI(trimmed)}`;
  }
  return '';
}

function buildOrderPlainText(order) {
  const itemLines = order.items
    .map((item, idx) => {
      const imgUrl = resolveStoreImageUrl(item.image);
      const base = `${idx + 1}. ${item.name}${item.variant ? ` (${item.variant})` : ''}${
        item.netWeight ? ` [${item.netWeight}]` : ''
      } × ${item.quantity} — ${formatINR(item.unitPrice * item.quantity)}`;
      return imgUrl ? `${base}\n   Image: ${imgUrl}` : base;
    })
    .join('\n');

  const paymentLine =
    order.paymentMethod === 'Razorpay'
      ? `Razorpay Online (${order.paymentStatus}${
          order.razorpayPaymentId ? ` | Payment ID: ${order.razorpayPaymentId}` : ''
        }${order.razorpayOrderId ? ` | Order ID: ${order.razorpayOrderId}` : ''})`
      : `Cash on Delivery (${order.paymentStatus})`;

  return [
    'NEW GLORYA ORDER CONFIRMATION',
    `Order ID: #${order.id}`,
    `Invoice No: ${order.invoiceNumber}`,
    `Placed At: ${order.createdAt}`,
    '',
    'Customer Details:',
    `Name: ${order.shipping.fullName}`,
    `Mobile: +91 ${order.shipping.mobile}`,
    `Email: ${order.shipping.email}`,
    `Delivery Address: ${order.shipping.street}, ${order.shipping.city}, ${order.shipping.state} - ${order.shipping.pinCode}`,
    '',
    'Items Ordered & Product Photos:',
    itemLines,
    order.giftNote ? `\nHoliday Gift Note: "${order.giftNote}"` : '',
    '',
    `Subtotal: ${formatINR(order.subtotal)}`,
    `Shipping: ${order.shippingFee === 0 ? 'FREE' : formatINR(order.shippingFee)}`,
    `Grand Total: ${formatINR(order.grandTotal)}`,
    `Payment: ${paymentLine}`,
  ]
    .filter((line) => line !== '')
    .join('\n');
}

function buildOrderEmailHtml(order) {
  const rowsHtml = order.items
    .map((item) => {
      const imgUrl = resolveStoreImageUrl(item.image);
      const safeImgUrl = imgUrl ? escapeHtml(imgUrl) : '';
      return `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #171717;width:72px;vertical-align:top;">
          ${
            safeImgUrl
              ? `<a href="${safeImgUrl}" target="_blank" rel="noopener noreferrer"><img src="${safeImgUrl}" alt="${escapeHtml(
                  item.name
                )}" width="64" height="80" style="display:block;width:64px;height:80px;object-fit:cover;border:1px solid #171717;" /></a>`
              : ''
          }
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #171717;font-size:13px;color:#171717;vertical-align:top;">
          <strong>${escapeHtml(item.name)}</strong><br/>
          <span style="font-size:11px;color:#064E3B;">${escapeHtml(item.collection)}${
            item.variant ? ` · ${escapeHtml(item.variant)}` : ''
          }${item.netWeight ? ` · ${escapeHtml(item.netWeight)}` : ''}</span>
          ${
            safeImgUrl
              ? `<br/><a href="${safeImgUrl}" target="_blank" rel="noopener noreferrer" style="font-size:11px;color:#064E3B;text-decoration:underline;">View Product Image</a>`
              : ''
          }
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #171717;font-size:13px;text-align:center;color:#171717;vertical-align:top;">
          ${item.quantity}
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #171717;font-size:13px;text-align:right;color:#171717;vertical-align:top;">
          ${escapeHtml(formatINR(item.unitPrice * item.quantity))}
        </td>
      </tr>`;
    })
    .join('');

  const paymentDisplay =
    order.paymentMethod === 'Razorpay'
      ? `Razorpay (${order.paymentStatus}${
          order.razorpayPaymentId ? ` · Payment ${order.razorpayPaymentId}` : ''
        })`
      : `Cash on Delivery (${order.paymentStatus})`;

  return `<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#D8C3A5;font-family:Arial,Helvetica,sans-serif;color:#171717;">
  <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #171717;">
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
        ${order.giftNote ? `<br/><strong>Holiday Gift Note:</strong> ${escapeHtml(order.giftNote)}` : ''}
      </div>
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #171717;margin-bottom:18px;">
        <thead>
          <tr style="background:#171717;color:#FFFFFF;">
            <th align="left" style="padding:10px 12px;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Photo</th>
            <th align="left" style="padding:10px 12px;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Creation</th>
            <th align="center" style="padding:10px 12px;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Qty</th>
            <th align="right" style="padding:10px 12px;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Amount</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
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
          <td style="padding-top:8px;border-top:1px solid #171717;font-size:15px;font-weight:700;">Grand Total</td>
          <td align="right" style="padding-top:8px;border-top:1px solid #171717;font-size:15px;font-weight:700;color:#064E3B;">${escapeHtml(formatINR(order.grandTotal))}</td>
        </tr>
      </table>
    </div>
  </div>
</body>
</html>`;
}

async function dispatchOwnerEmail(order, plainText, html) {
  const isOnlinePaid = order.paymentMethod === 'Razorpay';
  const subject = `GLORYA New Order #${order.id} — ${formatINR(order.grandTotal)} (${
    isOnlinePaid ? 'PAID ONLINE' : 'COD'
  }) — ${order.shipping.fullName}`;

  if (STORE_OWNER_EMAILS.length === 0) {
    return { sent: false };
  }

  // Optional Resend API (only if explicitly configured)
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || 'GLORYA Orders <onboarding@resend.dev>';
    const res = await fetchWithTimeout(
      'https://api.resend.com/emails',
      {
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
      },
      4500
    );
    if (!res.ok) throw new Error(`Resend HTTP ${res.status}`);
    return { sent: true };
  }

  // Zero-SMTP Direct Email Forwarding via FormSubmit to both syedasgharkazmii@gmail.com & gloryacandle@gmail.com
  const forwardPayload = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    _replyto: order.shipping.email,
    _url: `${PRIMARY_STORE_DOMAIN}/`,
    'Order ID': `#${order.id}`,
    'Invoice Number': order.invoiceNumber,
    'Order Date': order.createdAt,
    'Payment Mode & Status': isOnlinePaid
      ? `Razorpay Online (${order.paymentStatus})`
      : `Cash on Delivery (${order.paymentStatus})`,
    ...(order.razorpayPaymentId ? { 'Razorpay Payment ID': order.razorpayPaymentId } : {}),
    ...(order.razorpayOrderId ? { 'Razorpay Order ID': order.razorpayOrderId } : {}),
    'Customer Name': order.shipping.fullName,
    'Customer Mobile': `+91 ${order.shipping.mobile}`,
    'Customer Email': order.shipping.email,
    'Delivery Address': `${order.shipping.street}, ${order.shipping.city}, ${order.shipping.state} - ${order.shipping.pinCode}`,
    ...(order.giftNote ? { 'Holiday Gift Note': order.giftNote } : {}),
  };

  const photoSummary = [];
  order.items.forEach((item, idx) => {
    const n = idx + 1;
    const imgUrl = resolveStoreImageUrl(item.image);
    forwardPayload[`Item ${n}`] = `${item.name} (${item.collection})${
      item.variant ? ` | Fragrance: ${item.variant}` : ''
    }${item.netWeight ? ` | Weight: ${item.netWeight}` : ''} | Qty: ${item.quantity} × ${formatINR(
      item.unitPrice
    )} = ${formatINR(item.unitPrice * item.quantity)}`;
    if (imgUrl) {
      forwardPayload[`Item ${n} Image`] = imgUrl;
      photoSummary.push(`${n}. ${item.name}: ${imgUrl}`);
    }
  });
  if (photoSummary.length > 0) {
    forwardPayload['All Ordered Product Photos'] = photoSummary.join('\n');
  }
  forwardPayload['Subtotal'] = formatINR(order.subtotal);
  forwardPayload['Shipping'] = order.shippingFee === 0 ? 'FREE' : formatINR(order.shippingFee);
  forwardPayload['Grand Total'] = formatINR(order.grandTotal);

  const outcome = await sendFormSubmitToRecipients(STORE_OWNER_EMAILS, forwardPayload, 6500);
  return { sent: outcome.sent };
}

async function sendFormSubmitToRecipients(recipients, forwardPayload, timeoutMs = 6500) {
  const results = await Promise.all(
    recipients.map(async (recipient) => {
      try {
        const res = await fetchWithTimeout(
          `https://formsubmit.co/ajax/${recipient}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
              Origin: PRIMARY_STORE_DOMAIN,
              Referer: `${PRIMARY_STORE_DOMAIN}/`,
            },
            body: JSON.stringify(forwardPayload),
          },
          timeoutMs
        );
        const json = await res.json().catch(() => null);
        const msg = String(json?.message || '').toLowerCase();
        const sent =
          res.ok &&
          (json?.success === true || json?.success === 'true' || msg.includes('success'));
        const activationRequired = msg.includes('activat');
        return { recipient, sent: Boolean(sent), activationRequired };
      } catch {
        return { recipient, sent: false, activationRequired: false };
      }
    })
  );

  const deliveredTo = results.filter((r) => r.sent).map((r) => r.recipient);
  const activationPending = results.filter((r) => r.activationRequired).map((r) => r.recipient);
  return {
    sent: deliveredTo.length > 0,
    allSent: deliveredTo.length === recipients.length && recipients.length > 0,
    deliveredTo,
    activationRequired: activationPending.length > 0,
    activationPending,
  };
}

async function dispatchOwnerWhatsApp(plainText) {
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
    if (!res.ok) throw new Error(`Meta WhatsApp HTTP ${res.status}`);
    return { sent: true };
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
    if (!res.ok) throw new Error(`Twilio WhatsApp HTTP ${res.status}`);
    return { sent: true };
  }

  return { sent: false };
}

async function notifyOwnerOnce(order) {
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

  // Run email forwarding & WhatsApp in parallel with a 7s cap so checkout never stalls
  const [emailOutcome, waOutcome] = await Promise.all([
    withTimeout(
      dispatchOwnerEmail(order, plainText, html).catch((err) => {
        console.error('[GLORYA] Order email dispatch failed:', err instanceof Error ? err.message : 'Unknown');
        return { sent: false };
      }),
      7000,
      { sent: false }
    ),
    withTimeout(
      dispatchOwnerWhatsApp(plainText).catch((err) => {
        console.error('[GLORYA] Order WhatsApp dispatch failed:', err instanceof Error ? err.message : 'Unknown');
        return { sent: false };
      }),
      3500,
      { sent: false }
    ),
  ]);

  return {
    emailSent: Boolean(emailOutcome?.sent),
    whatsappSent: Boolean(waOutcome?.sent),
    deduplicated: false,
  };
}

/* ============================================================================
 * 1. GET /api/razorpay/status — Diagnostic status (zero secrets exposed)
 * ========================================================================== */
export async function handleRazorpayStatus(req, res) {
  if (handlePreflight(req, res)) return;
  applyAllowedCors(req, res);
  if (req.method !== 'GET') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }
  const cfg = getRazorpayServerConfig();
  return sendJson(res, 200, {
    ok: true,
    configured: cfg.configured,
    hasKeyId: cfg.hasKeyId,
    hasKeySecret: cfg.hasKeySecret,
    hasWebhookSecret: cfg.hasWebhookSecret,
    keyMode: cfg.keyMode,
    mode: cfg.mode,
    maskedKeyId: cfg.maskedKeyId,
    webhookConfigured: cfg.webhookConfigured,
    missingKeys: cfg.missingKeys,
    swappedEnvDetected: cfg.swappedEnvDetected,
    vercelEnv: cfg.vercelEnv,
    vercelUrl: cfg.vercelUrl,
    gitCommit: cfg.gitCommit,
    detectedRazorpayEnvVars: cfg.detectedRazorpayEnvVars,
  });
}

/* ============================================================================
 * 2. POST /api/razorpay/create-order — Authoritative server-side order creation
 * ========================================================================== */
export async function handleRazorpayCreateOrder(req, res) {
  if (handlePreflight(req, res)) return;
  applyAllowedCors(req, res);
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }
  if (!isAllowedStoreOrigin(req)) {
    return sendJson(res, 403, { ok: false, error: 'Unauthorized checkout origin.' });
  }
  if (isRateLimited(getClientIp(req))) {
    return sendJson(res, 429, { ok: false, error: 'Too many requests. Please try again shortly.' });
  }

  const cfg = getRazorpayServerConfig();
  if (!cfg.configured) {
    return sendJson(res, 503, {
      ok: false,
      code: 'RAZORPAY_NOT_CONFIGURED',
      missingKeys: cfg.missingKeys,
      error:
        'Online payment gateway is not configured on the server yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in hosting Environment Variables, or choose Cash on Delivery (COD).',
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 413, { ok: false, error: 'Request payload is too large.' });
  }

  if (!body || typeof body !== 'object') {
    return sendJson(res, 400, { ok: false, error: 'Invalid request body.' });
  }

  const shipping = validateShippingAddress(body.customer);
  if (!shipping) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Please complete all required Indian delivery address fields (valid 10-digit mobile & 6-digit PIN).',
    });
  }

  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50) {
    return sendJson(res, 400, { ok: false, error: 'Cart must contain at least one valid product.' });
  }

  const resolvedItems = [];
  let authoritativeSubtotal = 0;

  for (const row of body.items) {
    if (!row || typeof row !== 'object') {
      return sendJson(res, 400, { ok: false, error: 'Invalid item entry in cart.' });
    }
    const productId = cleanStr(row.productId, 60);
    const variant = cleanStr(row.variant, 80) || undefined;
    const quantity = Number(row.quantity);

    if (!productId || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return sendJson(res, 400, { ok: false, error: 'Invalid product ID or quantity.' });
    }

    const catalogCandle = AUTHORITATIVE_CATALOG.get(productId);
    if (!catalogCandle) {
      return sendJson(res, 400, {
        ok: false,
        error: `Product "${productId}" could not be verified against the server catalog.`,
      });
    }

    authoritativeSubtotal += catalogCandle.price * quantity;
    resolvedItems.push({
      candleId: catalogCandle.id,
      name: catalogCandle.name,
      collection: catalogCandle.collection,
      unitPrice: catalogCandle.price,
      originalUnitPrice: catalogCandle.originalPrice,
      quantity,
      netWeight: catalogCandle.netWeight,
      variant,
      image: catalogCandle.image,
    });
  }

  if (authoritativeSubtotal <= 0) {
    return sendJson(res, 400, { ok: false, error: 'Calculated order amount must be greater than zero.' });
  }

  const shippingFee = 0; // Complimentary shipping on prepaid Razorpay orders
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
    const rzpRes = await fetchWithTimeout(
      'https://api.razorpay.com/v1/orders',
      {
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
      },
      12000
    );

    const rzpData = await rzpRes.json().catch(() => ({}));
    if (!rzpRes.ok || !rzpData?.id) {
      console.error('[GLORYA] Razorpay order creation failed:', rzpRes.status);
      return sendJson(res, 502, {
        ok: false,
        error:
          rzpData?.error?.description ||
          'Unable to start Razorpay checkout right now. Please verify your live Razorpay API keys or try again.',
      });
    }

    const pendingOrder = {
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

    const pendingRecord = {
      order: pendingOrder,
      amountPaise,
      razorpayOrderId: rzpData.id,
      createdAtMs: Date.now(),
    };
    serverOrdersById.set(internalOrderId, pendingRecord);
    serverOrderIdByRzpOrderId.set(rzpData.id, internalOrderId);

    const orderToken = signOrderToken(pendingRecord, cfg.keySecret);

    return sendJson(res, 200, {
      ok: true,
      razorpayOrderId: rzpData.id,
      amount: amountPaise,
      currency: 'INR',
      keyId: cfg.keyId,
      internalOrderId,
      orderToken,
    });
  } catch (err) {
    console.error('[GLORYA] Razorpay network error:', err instanceof Error ? err.message : 'Unknown');
    return sendJson(res, 502, {
      ok: false,
      error: 'Unable to reach Razorpay servers right now. Please try again in a moment.',
    });
  }
}

/* ============================================================================
 * 3. POST /api/razorpay/verify-payment — HMAC-SHA256 + live capture audit
 * ========================================================================== */
export async function handleRazorpayVerifyPayment(req, res) {
  if (handlePreflight(req, res)) return;
  applyAllowedCors(req, res);
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, verified: false, error: 'Method not allowed.' });
  }
  if (!isAllowedStoreOrigin(req)) {
    return sendJson(res, 403, { ok: false, verified: false, error: 'Unauthorized verification origin.' });
  }
  if (isRateLimited(getClientIp(req))) {
    return sendJson(res, 429, { ok: false, verified: false, error: 'Too many requests. Please try again shortly.' });
  }

  const cfg = getRazorpayServerConfig();
  if (!cfg.configured) {
    return sendJson(res, 503, {
      ok: false,
      verified: false,
      error: 'Razorpay secret key is not configured on the server.',
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 413, { ok: false, verified: false, error: 'Request payload is too large.' });
  }

  const razorpayOrderId = cleanStr(body?.razorpay_order_id, 100);
  const razorpayPaymentId = cleanStr(body?.razorpay_payment_id, 100);
  const razorpaySignature = cleanStr(body?.razorpay_signature, 200);
  const internalOrderId = cleanStr(body?.internalOrderId, 60);
  const orderToken = typeof body?.orderToken === 'string' ? body.orderToken.trim() : '';

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature || !internalOrderId) {
    return sendJson(res, 400, {
      ok: false,
      verified: false,
      error: 'Missing required payment verification parameters.',
    });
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
    return sendJson(res, 400, {
      ok: false,
      verified: false,
      error: 'Order reference mismatch. Payment could not be verified.',
    });
  }

  const existingOrderForPayment = verifiedPaymentIds.get(razorpayPaymentId);
  if (existingOrderForPayment && existingOrderForPayment !== internalOrderId) {
    return sendJson(res, 400, {
      ok: false,
      verified: false,
      error: 'This payment reference has already been used for another order.',
    });
  }

  if (record.order.paymentStatus === 'Paid' && record.razorpayPaymentId === razorpayPaymentId) {
    return sendJson(res, 200, {
      ok: true,
      verified: true,
      order: record.order,
      emailSent: false,
      whatsappSent: false,
    });
  }

  // 1. Constant-time HMAC-SHA256 signature verification
  const expectedSignature = crypto
    .createHmac('sha256', cfg.keySecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  if (!timingSafeHexEqual(expectedSignature, razorpaySignature)) {
    record.order.paymentStatus = 'Failed';
    return sendJson(res, 400, {
      ok: false,
      verified: false,
      error: 'Cryptographic payment signature verification failed.',
    });
  }

  // 2. Live Razorpay Payments API audit (amount, currency, order binding & capture with retry for UPI settlement)
  const authHeader = Buffer.from(`${cfg.keyId}:${cfg.keySecret}`).toString('base64');
  const fetchPaymentDetails = async () => {
    const resLookup = await fetchWithTimeout(
      `https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpayPaymentId)}`,
      {
        method: 'GET',
        headers: { Authorization: `Basic ${authHeader}`, Accept: 'application/json' },
      },
      10000
    );
    if (!resLookup.ok) return { ok: false, status: resLookup.status, data: null };
    const data = await resLookup.json().catch(() => null);
    return { ok: Boolean(data), status: resLookup.status, data };
  };

  try {
    let lookup = await fetchPaymentDetails();
    // Retry briefly if Razorpay returns a transient 5xx or if UPI payment is still settling ('created')
    for (let attempt = 0; attempt < 2; attempt += 1) {
      if (lookup.ok && lookup.data?.status && lookup.data.status !== 'created') break;
      await sleep(1100);
      lookup = await fetchPaymentDetails();
    }

    if (!lookup.ok || !lookup.data) {
      return sendJson(res, 502, {
        ok: false,
        verified: false,
        retryable: true,
        error: 'Could not confirm payment status with Razorpay yet. Please tap Verify Again.',
      });
    }

    const paymentData = lookup.data;
    if (
      paymentData.order_id !== razorpayOrderId ||
      paymentData.amount !== record.amountPaise ||
      String(paymentData.currency || '').toUpperCase() !== 'INR'
    ) {
      record.order.paymentStatus = 'Failed';
      return sendJson(res, 400, {
        ok: false,
        verified: false,
        error: 'Payment amount, currency, or order reference did not match the server order.',
      });
    }

    if (paymentData.status === 'authorized') {
      const captureRes = await fetchWithTimeout(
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
        },
        10000
      );

      if (!captureRes.ok) {
        // Handle auto-capture race: Razorpay may have already captured between GET and POST /capture
        const recheck = await fetchPaymentDetails();
        if (!recheck.ok || recheck.data?.status !== 'captured') {
          return sendJson(res, 502, {
            ok: false,
            verified: false,
            retryable: true,
            error:
              'Payment was authorized and capture is finalizing. Please tap Check Payment Status in a few seconds.',
          });
        }
      }
    } else if (paymentData.status === 'created') {
      return sendJson(res, 202, {
        ok: false,
        verified: false,
        retryable: true,
        processing: true,
        error:
          'Your bank or UPI app is still confirming the payment. Please tap Check Payment Status in a few seconds.',
      });
    } else if (paymentData.status !== 'captured') {
      record.order.paymentStatus = paymentData.status === 'refunded' ? 'Refunded' : 'Failed';
      return sendJson(res, 400, {
        ok: false,
        verified: false,
        error: `Payment was not completed (status: ${paymentData.status || 'unknown'}).`,
      });
    }
  } catch (err) {
    console.error('[GLORYA] Payment verification lookup error:', err instanceof Error ? err.message : 'Unknown');
    return sendJson(res, 502, {
      ok: false,
      verified: false,
      retryable: true,
      error: 'Temporary network issue confirming payment with Razorpay. Please tap Verify Again.',
    });
  }

  verifiedPaymentIds.set(razorpayPaymentId, internalOrderId);
  record.razorpayPaymentId = razorpayPaymentId;
  record.order.paymentStatus = 'Paid';
  record.order.fulfillmentStatus = 'Confirmed';
  record.order.razorpayOrderId = razorpayOrderId;
  record.order.razorpayPaymentId = razorpayPaymentId;
  record.order.transactionId = razorpayPaymentId;

  const notify = await notifyOwnerOnce(record.order);

  return sendJson(res, 200, {
    ok: true,
    verified: true,
    order: record.order,
    emailSent: notify.emailSent,
    whatsappSent: notify.whatsappSent,
  });
}

/* ============================================================================
 * 3B. POST /api/razorpay/reconcile-order — Server-side order payment recovery
 * Checks Razorpay directly for captured/authorized payments if the checkout modal
 * closed early or a mobile UPI app switch interrupted the JS callback.
 * ========================================================================== */
export async function handleRazorpayReconcileOrder(req, res) {
  if (handlePreflight(req, res)) return;
  applyAllowedCors(req, res);
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, paid: false, error: 'Method not allowed.' });
  }
  if (!isAllowedStoreOrigin(req)) {
    return sendJson(res, 403, { ok: false, paid: false, error: 'Unauthorized origin.' });
  }
  if (isRateLimited(getClientIp(req))) {
    return sendJson(res, 429, { ok: false, paid: false, error: 'Too many requests. Please wait a moment.' });
  }

  const cfg = getRazorpayServerConfig();
  if (!cfg.configured) {
    return sendJson(res, 503, {
      ok: false,
      paid: false,
      error: 'Razorpay is not configured on the server.',
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 413, { ok: false, paid: false, error: 'Request payload is too large.' });
  }

  const internalOrderId = cleanStr(body?.internalOrderId, 60);
  const razorpayOrderId = cleanStr(body?.razorpayOrderId, 100);
  const orderToken = typeof body?.orderToken === 'string' ? body.orderToken.trim() : '';

  if (!internalOrderId || !razorpayOrderId || !orderToken) {
    return sendJson(res, 400, {
      ok: false,
      paid: false,
      error: 'Missing order verification token.',
    });
  }

  // Always verify the HMAC-signed orderToken before querying Razorpay or returning order details
  const verifiedTokenRecord = verifyOrderToken(orderToken, cfg.keySecret);
  if (
    !verifiedTokenRecord ||
    verifiedTokenRecord.order.id !== internalOrderId ||
    verifiedTokenRecord.razorpayOrderId !== razorpayOrderId
  ) {
    return sendJson(res, 400, {
      ok: false,
      paid: false,
      error: 'Order verification token is invalid or expired.',
    });
  }

  let record = serverOrdersById.get(internalOrderId);
  if (!record) {
    record = verifiedTokenRecord;
    serverOrdersById.set(internalOrderId, record);
    serverOrderIdByRzpOrderId.set(razorpayOrderId, internalOrderId);
  }

  if (record.order.paymentStatus === 'Paid' && record.order.razorpayPaymentId) {
    return sendJson(res, 200, {
      ok: true,
      paid: true,
      status: 'captured',
      order: record.order,
      emailSent: false,
      whatsappSent: false,
    });
  }

  const authHeader = Buffer.from(`${cfg.keyId}:${cfg.keySecret}`).toString('base64');
  try {
    const paymentsRes = await fetchWithTimeout(
      `https://api.razorpay.com/v1/orders/${encodeURIComponent(razorpayOrderId)}/payments`,
      {
        method: 'GET',
        headers: { Authorization: `Basic ${authHeader}`, Accept: 'application/json' },
      },
      10000
    );

    if (!paymentsRes.ok) {
      return sendJson(res, 200, { ok: true, paid: false, status: 'pending' });
    }

    const paymentsData = await paymentsRes.json().catch(() => null);
    const items = Array.isArray(paymentsData?.items) ? paymentsData.items : [];

    // Find captured payment first, then authorized, then processing ('created')
    const validMatch = (p) =>
      p &&
      p.order_id === razorpayOrderId &&
      Number(p.amount) === record.amountPaise &&
      String(p.currency || '').toUpperCase() === 'INR';

    let settledPayment = items.find((p) => validMatch(p) && p.status === 'captured');
    const authorizedPayment = !settledPayment
      ? items.find((p) => validMatch(p) && p.status === 'authorized')
      : null;

    if (!settledPayment && authorizedPayment?.id) {
      const capRes = await fetchWithTimeout(
        `https://api.razorpay.com/v1/payments/${encodeURIComponent(authorizedPayment.id)}/capture`,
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
        },
        10000
      );
      if (capRes.ok) {
        settledPayment = { ...authorizedPayment, status: 'captured' };
      } else {
        // Re-check in case auto-capture already completed
        const recheckRes = await fetchWithTimeout(
          `https://api.razorpay.com/v1/payments/${encodeURIComponent(authorizedPayment.id)}`,
          {
            method: 'GET',
            headers: { Authorization: `Basic ${authHeader}`, Accept: 'application/json' },
          },
          8000
        );
        const recheckData = await recheckRes.json().catch(() => null);
        if (recheckRes.ok && recheckData?.status === 'captured') {
          settledPayment = recheckData;
        }
      }
    }

    if (settledPayment?.id) {
      const existingOrderForPayment = verifiedPaymentIds.get(settledPayment.id);
      if (existingOrderForPayment && existingOrderForPayment !== internalOrderId) {
        return sendJson(res, 400, {
          ok: false,
          paid: false,
          error: 'Payment reference is already bound to another order.',
        });
      }

      verifiedPaymentIds.set(settledPayment.id, internalOrderId);
      record.razorpayPaymentId = settledPayment.id;
      record.order.paymentStatus = 'Paid';
      record.order.fulfillmentStatus = 'Confirmed';
      record.order.razorpayOrderId = razorpayOrderId;
      record.order.razorpayPaymentId = settledPayment.id;
      record.order.transactionId = settledPayment.id;

      const notify = await notifyOwnerOnce(record.order);

      return sendJson(res, 200, {
        ok: true,
        paid: true,
        status: 'captured',
        order: record.order,
        emailSent: notify.emailSent,
        whatsappSent: notify.whatsappSent,
      });
    }

    const processingPayment = items.find((p) => validMatch(p) && p.status === 'created');
    if (processingPayment) {
      return sendJson(res, 200, {
        ok: true,
        paid: false,
        status: 'processing',
      });
    }

    const failedPayment = items.find((p) => p && p.status === 'failed');
    return sendJson(res, 200, {
      ok: true,
      paid: false,
      status: failedPayment ? 'failed' : 'unpaid',
      failureReason: failedPayment?.error_description || failedPayment?.error_reason || undefined,
    });
  } catch (err) {
    console.error('[GLORYA] Reconcile order error:', err instanceof Error ? err.message : 'Unknown');
    return sendJson(res, 200, { ok: true, paid: false, status: 'pending' });
  }
}

/* ============================================================================
 * 4. POST /api/razorpay/webhook — Raw-body HMAC-SHA256 webhook verification
 * ========================================================================== */
export async function handleRazorpayWebhook(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }

  const cfg = getRazorpayServerConfig();
  if (!cfg.webhookSecret) {
    return sendJson(res, 503, {
      ok: false,
      error: 'RAZORPAY_WEBHOOK_SECRET is not configured on the server.',
    });
  }

  const receivedSignature = getHeader(req, 'x-razorpay-signature').trim();
  let rawBody;
  try {
    rawBody = await readRawBody(req, 256 * 1024);
  } catch {
    return sendJson(res, 413, { ok: false, error: 'Webhook payload too large.' });
  }

  if (!receivedSignature || rawBody.length === 0) {
    return sendJson(res, 400, { ok: false, error: 'Missing Razorpay webhook signature or payload.' });
  }

  const expectedSignature = crypto
    .createHmac('sha256', cfg.webhookSecret)
    .update(rawBody)
    .digest('hex');

  if (!timingSafeHexEqual(expectedSignature, receivedSignature)) {
    return sendJson(res, 400, { ok: false, error: 'Invalid Razorpay webhook signature.' });
  }

  let payload;
  try {
    payload = JSON.parse(rawBody.toString('utf8'));
  } catch {
    return sendJson(res, 400, { ok: false, error: 'Malformed JSON payload.' });
  }

  const eventType = cleanStr(payload?.event, 80);
  const paymentEntity = payload?.payload?.payment?.entity;
  const rzpPaymentId = cleanStr(paymentEntity?.id, 80);
  const rzpOrderId = cleanStr(paymentEntity?.order_id, 80);
  const paidAmountPaise = Number(paymentEntity?.amount);
  const webhookEventId =
    getHeader(req, 'x-razorpay-event-id').trim() || `${eventType}:${rzpPaymentId || rzpOrderId}`;

  const now = Date.now();
  for (const [key, ts] of processedWebhookEvents.entries()) {
    if (now - ts > WEBHOOK_EVENT_TTL_MS) processedWebhookEvents.delete(key);
  }
  if (webhookEventId && processedWebhookEvents.has(webhookEventId)) {
    return sendJson(res, 200, { ok: true, deduplicated: true });
  }
  if (webhookEventId) {
    processedWebhookEvents.set(webhookEventId, now);
  }

  const internalOrderId = rzpOrderId ? serverOrderIdByRzpOrderId.get(rzpOrderId) : undefined;
  const record = internalOrderId ? serverOrdersById.get(internalOrderId) : undefined;

  if ((eventType === 'payment.captured' || eventType === 'order.paid') && record) {
    const paidCurrency = cleanStr(paymentEntity?.currency, 10).toUpperCase();
    if (
      (Number.isFinite(paidAmountPaise) && paidAmountPaise !== record.amountPaise) ||
      (paidCurrency && paidCurrency !== 'INR')
    ) {
      return sendJson(res, 400, { ok: false, error: 'Captured amount or currency mismatch.' });
    }

    if (rzpPaymentId) {
      const existingOrderForPayment = verifiedPaymentIds.get(rzpPaymentId);
      if (existingOrderForPayment && existingOrderForPayment !== record.order.id) {
        return sendJson(res, 400, { ok: false, error: 'Payment ID already associated with another order.' });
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

  return sendJson(res, 200, { ok: true, received: eventType || 'acknowledged' });
}

/* ============================================================================
 * 5. GET /api/razorpay/order-status/:internalOrderId — Non-PII order check
 * ========================================================================== */
export async function handleRazorpayOrderStatus(req, res, internalOrderIdParam) {
  if (handlePreflight(req, res)) return;
  applyAllowedCors(req, res);
  if (req.method !== 'GET') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }
  if (isRateLimited(getClientIp(req))) {
    return sendJson(res, 429, { ok: false, error: 'Too many requests.' });
  }

  const internalOrderId = cleanStr(internalOrderIdParam, 60);
  const record = serverOrdersById.get(internalOrderId);
  if (!record) {
    return sendJson(res, 404, { ok: false, error: 'Order not found.' });
  }

  return sendJson(res, 200, {
    ok: true,
    internalOrderId: record.order.id,
    paymentStatus: record.order.paymentStatus,
    fulfillmentStatus: record.order.fulfillmentStatus,
    razorpayOrderId: record.order.razorpayOrderId,
    razorpayPaymentId: record.order.razorpayPaymentId,
  });
}

/* ============================================================================
 * 6. POST /api/notify-order — Strictly COD owner notification
 * ========================================================================== */
export async function handleNotifyOrder(req, res) {
  if (handlePreflight(req, res)) return;
  applyAllowedCors(req, res);
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }
  if (!isAllowedStoreOrigin(req)) {
    return sendJson(res, 403, { ok: false, error: 'Unauthorized request origin.' });
  }
  if (isRateLimited(getClientIp(req))) {
    return sendJson(res, 429, { ok: false, error: 'Too many requests. Please try again shortly.' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 413, { ok: false, error: 'Request payload is too large.' });
  }

  const order = validateCodOrderBody(body);
  if (!order) {
    return sendJson(res, 400, { ok: false, error: 'Invalid order payload.' });
  }

  if (order.paymentMethod !== 'COD') {
    return sendJson(res, 403, {
      ok: false,
      error: 'Online payment orders must be verified through /api/razorpay/verify-payment.',
    });
  }

  let authoritativeSubtotal = 0;
  const normalizedItems = [];
  for (const item of order.items) {
    const catalogCandle = item.candleId ? AUTHORITATIVE_CATALOG.get(item.candleId) : undefined;
    const unitPrice = catalogCandle ? catalogCandle.price : item.unitPrice;
    authoritativeSubtotal += unitPrice * item.quantity;
    normalizedItems.push({
      ...item,
      name: catalogCandle ? catalogCandle.name : item.name,
      collection: catalogCandle ? catalogCandle.collection : item.collection,
      unitPrice,
      netWeight: catalogCandle ? catalogCandle.netWeight : item.netWeight,
      image: catalogCandle ? catalogCandle.image : item.image,
    });
  }

  const codShippingFee = authoritativeSubtotal >= 3000 ? 0 : 150;
  const authoritativeCodOrder = {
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

  return sendJson(res, 200, {
    ok: true,
    deduplicated: Boolean(notify.deduplicated),
    emailSent: notify.emailSent,
    whatsappSent: notify.whatsappSent,
  });
}

/* ============================================================================
 * 7. POST /api/forward-email — Same-origin server-side forwarding for orders,
 *    queries, order updates, and waitlist signups locked strictly to
 *    syedasgharkazmii@gmail.com and gloryacandle@gmail.com
 * ========================================================================== */
export async function handleForwardEmail(req, res) {
  if (handlePreflight(req, res)) return;
  applyAllowedCors(req, res);
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, sent: false, error: 'Method not allowed.' });
  }
  if (!isAllowedStoreOrigin(req)) {
    return sendJson(res, 403, { ok: false, sent: false, error: 'Unauthorized request origin.' });
  }
  if (isRateLimited(getClientIp(req))) {
    return sendJson(res, 429, { ok: false, sent: false, error: 'Too many requests. Please wait a moment.' });
  }

  let body;
  try {
    body = await readJsonBody(req, 64 * 1024);
  } catch {
    return sendJson(res, 413, { ok: false, sent: false, error: 'Request payload is too large.' });
  }

  if (!body || typeof body !== 'object') {
    return sendJson(res, 400, { ok: false, sent: false, error: 'Invalid request body.' });
  }

  const subject = cleanStr(body.subject, 180) || 'GLORYA Storefront Notification';
  const replyToRaw = cleanStr(body.replyTo, 160).toLowerCase();
  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyToRaw) ? replyToRaw : undefined;

  const rawFields = body.fields && typeof body.fields === 'object' ? body.fields : null;
  if (!rawFields) {
    return sendJson(res, 400, { ok: false, sent: false, error: 'Missing notification fields.' });
  }

  const sanitizedFields = {};
  let fieldCount = 0;
  for (const [k, v] of Object.entries(rawFields)) {
    if (fieldCount >= 40) break;
    const cleanKey = cleanStr(k, 80);
    if (!cleanKey || cleanKey.startsWith('_')) continue;
    const cleanVal = typeof v === 'string' ? v.trim().slice(0, 1500) : String(v ?? '').trim().slice(0, 500);
    if (!cleanVal) continue;
    sanitizedFields[cleanKey] = cleanVal;
    fieldCount += 1;
  }

  if (fieldCount === 0) {
    return sendJson(res, 400, { ok: false, sent: false, error: 'No valid fields provided.' });
  }

  const recipients = STORE_OWNER_EMAILS.length > 0 ? STORE_OWNER_EMAILS : LOCKED_NOTIFICATION_EMAILS;
  const forwardPayload = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    _url: `${PRIMARY_STORE_DOMAIN}/`,
    ...(replyTo ? { _replyto: replyTo } : {}),
    ...sanitizedFields,
  };

  try {
    const outcome = await sendFormSubmitToRecipients(recipients, forwardPayload, 8000);
    return sendJson(res, 200, {
      ok: true,
      sent: outcome.sent,
      allSent: outcome.allSent,
      activationRequired: outcome.activationRequired,
    });
  } catch (err) {
    console.error('[GLORYA] Forward email error:', err instanceof Error ? err.message : 'Unknown');
    return sendJson(res, 502, {
      ok: false,
      sent: false,
      error: 'Unable to forward notification right now.',
    });
  }
}
