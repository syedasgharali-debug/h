import { handleNotifyOrder } from './_core.mjs';

export default async function handler(req, res) {
  return handleNotifyOrder(req, res);
}
