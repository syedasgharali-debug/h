import { handleRazorpayStatus } from '../_core.mjs';

export default async function handler(req, res) {
  return handleRazorpayStatus(req, res);
}
