import 'dotenv/config';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  handleForwardEmail,
  handleNotifyOrder,
  handleRazorpayCreateOrder,
  handleRazorpayOrderStatus,
  handleRazorpayReconcileOrder,
  handleRazorpayStatus,
  handleRazorpayVerifyPayment,
  handleRazorpayWebhook,
} from './api/_core.mjs';

dotenv.config({ path: '.env.local', override: false });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

export function createApiApp() {
  const app = express();
  app.set('trust proxy', 1);

  // 1. Raw-body Razorpay webhook route MUST be mounted before express.json()
  app.post(
    '/api/razorpay/webhook',
    express.raw({ type: 'application/json', limit: '256kb' }),
    (req: Request, res: Response) => {
      void handleRazorpayWebhook(req, res);
    }
  );

  // Standard JSON parser for all non-webhook API routes
  app.use(express.json({ limit: '50kb' }));

  // 2. Masked Razorpay gateway status
  app.all('/api/razorpay/status', (req: Request, res: Response) => {
    void handleRazorpayStatus(req, res);
  });

  // 3. Server-authoritative Razorpay order creation
  app.all('/api/razorpay/create-order', (req: Request, res: Response) => {
    void handleRazorpayCreateOrder(req, res);
  });

  // 4. Cryptographic HMAC-SHA256 signature + live capture verification
  app.all('/api/razorpay/verify-payment', (req: Request, res: Response) => {
    void handleRazorpayVerifyPayment(req, res);
  });

  // 4B. Server-side order payment reconciliation (recovers UPI/mobile callback drops)
  app.all('/api/razorpay/reconcile-order', (req: Request, res: Response) => {
    void handleRazorpayReconcileOrder(req, res);
  });

  // 5. Non-PII order status reconciliation
  app.all('/api/razorpay/order-status/:internalOrderId', (req: Request, res: Response) => {
    void handleRazorpayOrderStatus(req, res, req.params.internalOrderId);
  });

  // 6. COD order owner notification route
  app.all('/api/notify-order', (req: Request, res: Response) => {
    void handleNotifyOrder(req, res);
  });

  // 7. Same-origin email forwarding for contact queries, order updates & waitlist signups
  app.all('/api/forward-email', (req: Request, res: Response) => {
    void handleForwardEmail(req, res);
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
