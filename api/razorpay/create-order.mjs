import { handleRazorpayCreateOrder } from '../_core.mjs';

export default async function handler(req, res) {
  return handleRazorpayCreateOrder(req, res);
}
