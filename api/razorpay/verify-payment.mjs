import { handleRazorpayVerifyPayment } from '../_core.mjs';

export default async function handler(req, res) {
  return handleRazorpayVerifyPayment(req, res);
}
