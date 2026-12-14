import { handleRazorpayOrderStatus } from '../../_core.mjs';

export default async function handler(req, res) {
  const rawId = req.query?.internalOrderId;
  const internalOrderId = Array.isArray(rawId) ? rawId[0] : rawId || '';
  return handleRazorpayOrderStatus(req, res, internalOrderId);
}
