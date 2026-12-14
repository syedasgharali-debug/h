import { createApiApp } from '../server';

// Preserve exact raw request bytes so HMAC-SHA256 Razorpay webhook verification succeeds on Vercel
export const config = {
  api: {
    bodyParser: false,
  },
};

const app = createApiApp();

export default app;
