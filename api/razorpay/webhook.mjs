import { handleRazorpayWebhook } from '../_core.mjs';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  return handleRazorpayWebhook(req, res);
}
