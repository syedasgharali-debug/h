import { handleRazorpayReconcileOrder } from '../_core.mjs';

export default async function handler(req, res) {
  return handleRazorpayReconcileOrder(req, res);
}
